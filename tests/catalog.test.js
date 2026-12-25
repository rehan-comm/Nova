import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import {
  bundledProducts, categories, formatPrice, normalizeCatalog, productImageSource, selectProducts,
} from "../src/data/catalog.js";
import snapshot from "../src/data/products.json" with { type: "json" };

const products = [
  { id: 2, title: "Pocket Camera", category: "electronics", price: 135, rating: { rate: 4.7, count: 5 } },
  { id: 3, title: "Pocket Tee", category: "men's clothing", price: 20.5, rating: { rate: 4.1, count: 62 } },
  { id: 1, title: "Camera Strap", category: "electronics", price: 9.25 },
];

test("collection searches combine the chosen category and case-insensitive query", () => {
  assert.deepEqual(selectProducts(products, "electronics", " POCKET ", "featured"), [products[0]]);
  assert.deepEqual(selectProducts(products, "electronics", "missing", "featured"), []);
  assert.deepEqual(selectProducts(products, "", "electronics", "featured"), [products[0], products[2]]);
});

test("all sort modes respect numeric prices, star ratings and catalog order", () => {
  const sortedIds = sort => selectProducts(products, "", "", sort).map(item => item.id);
  assert.deepEqual(sortedIds("price-asc"), [1, 3, 2]);
  assert.deepEqual(sortedIds("price-desc"), [2, 3, 1]);
  assert.deepEqual(sortedIds("rating"), [2, 3, 1]);
  assert.deepEqual(sortedIds("newest"), [3, 2, 1]);
  assert.deepEqual(sortedIds("featured"), [2, 3, 1]);
  assert.equal(formatPrice(20.5), "$20.50");
});

test("the bundled catalog has a readable local product photo for every entry and covers every collection", () => {
  for (const category of categories) assert.ok(bundledProducts.some(item => item.category === category.value));
  for (const item of bundledProducts) {
    assert.match(item.image, /^\/(?!\/)/);
    const bytes = readFileSync(new URL("../public" + item.image, import.meta.url));
    assert.ok(bytes.length > 0, item.title);
  }
});

test("live catalog refresh and saved items resolve known products to their offline images", () => {
  assert.deepEqual(normalizeCatalog(snapshot), bundledProducts);
  const item = snapshot[0];
  const saved = { ...item, image: item.image.replace(/\.png$/, ".jpg") };
  assert.equal(productImageSource(saved), item.localImage);
  assert.equal(productImageSource({ ...item, id: 1000, image: "/new.png" }), "/new.png");
});

test("unusable responses and duplicate records do not produce broken product cards", () => {
  assert.deepEqual(normalizeCatalog({ message: "temporarily unavailable" }), []);
  const input = [null, {}, snapshot[0], snapshot[0], { ...snapshot[1], price: -2 }];
  assert.deepEqual(normalizeCatalog(input), [bundledProducts[0]]);
});
