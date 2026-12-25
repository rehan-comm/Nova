import assert from "node:assert/strict";
import test from "node:test";
import {
  addProduct, adjustQuantity, cartTotals, createStorageState,
  restoreProducts, restoreReceipt, toggleProduct,
} from "../src/context/cartState.js";

const shirt = { id: 3, title: "Shirt", price: 12.45 };
const bag = { id: 7, title: "Bag", price: 4.3 };

test("legacy duplicate rows merge and broken records do not prevent loading the bag", () => {
  const restored = restoreProducts([
    { ...shirt, quantity: 2 }, { ...shirt, quantity: "3" }, bag,
    null, { ...bag, quantity: -2 }, { ...bag, price: "unknown" },
  ], true);
  assert.deepEqual(restored.map(({ id, quantity }) => ({ id, quantity })), [
    { id: 3, quantity: 5 }, { id: 7, quantity: 1 },
  ]);
  assert.deepEqual(restoreProducts({ unexpected: true }), []);
});

test("repeated additions and quantity changes use one bag line with a minimum of one", () => {
  const once = addProduct([], shirt);
  const twice = addProduct(once, shirt);
  assert.equal(twice.length, 1);
  assert.equal(twice[0].quantity, 2);
  assert.equal(once[0].quantity, 1);
  assert.equal(adjustQuantity(twice, 3, -1)[0].quantity, 1);
  assert.equal(adjustQuantity(once, 3, -1)[0].quantity, 1);
});

test("totals use cents and only charge shipping on nonempty orders", () => {
  const items = restoreProducts([{ ...shirt, quantity: 2 }, bag], true);
  assert.deepEqual(cartTotals(items), { subtotal: 2920, shipping: 1000, total: 3920 });
  assert.deepEqual(cartTotals([]), { subtotal: 0, shipping: 0, total: 0 });
});

test("saving a product a second time removes it", () => {
  const saved = toggleProduct(toggleProduct([], shirt), bag);
  assert.deepEqual(toggleProduct(saved, shirt).map(item => item.id), [7]);
  assert.equal(restoreProducts([shirt, shirt]).length, 1);
});

test("receipts restore with the shipping charge used during checkout", () => {
  const receipt = restoreReceipt({ reference: "NOVA-1234", items: [shirt], shipping: 500 });
  assert.equal(cartTotals(receipt.items, receipt.shipping).total, 1745);
  assert.equal(restoreReceipt({ reference: "NOVA-1234", items: [], shipping: 0 }), null);
});

test("storage survives malformed JSON, reloads external changes and supports memory-only sessions", t => {
  const records = new Map([["cart", "{"]]);
  const storage = {
    getItem: key => records.get(key) ?? null,
    setItem: (key, value) => records.set(key, value),
  };
  const originalWindow = globalThis.window;
  globalThis.window = { localStorage: storage };
  t.after(() => {
    if (originalWindow === undefined) delete globalThis.window;
    else globalThis.window = originalWindow;
  });
  const store = createStorageState("cart", value => restoreProducts(value, true));
  assert.deepEqual(store.read(), []);
  store.update(cart => addProduct(cart, shirt));
  assert.equal(JSON.parse(records.get("cart"))[0].quantity, 1);
  records.set("cart", JSON.stringify([{ ...bag, quantity: 2 }]));
  assert.equal(store.read()[0].id, bag.id);
  storage.setItem = () => { throw new Error("Storage unavailable"); };
  store.update(cart => addProduct(cart, bag));
  assert.equal(store.read()[0].quantity, 3);
});
