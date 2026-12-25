import { useSyncExternalStore } from "react";
import { CartContext } from "./CartContext";
import {
  addProduct, adjustQuantity, cartTotals, createStorageState,
  restoreProducts, restoreReceipt, toggleProduct,
} from "./cartState";

const cartStore = createStorageState("cart", value => restoreProducts(value, true));
const wishlistStore = createStorageState("wishlist", restoreProducts);
const receiptStore = createStorageState("nova.lastOrder", restoreReceipt, "sessionStorage");

function useStoredValue(store) {
  return useSyncExternalStore(store.subscribe, store.read, store.read);
}

function addToCart(product) {
  cartStore.update(cart => addProduct(cart, product));
}

function addToWishlist(product) {
  wishlistStore.update(wishlist => toggleProduct(wishlist, product));
}

function changeQuantity(id, delta) {
  cartStore.update(cart => adjustQuantity(cart, id, delta));
}

function removeFromCart(id) {
  cartStore.update(cart => cart.filter(item => String(item.id) !== String(id)));
}

function clearCart() {
  cartStore.update(() => []);
}

function placeOrder(reviewedCart) {
  const items = cartStore.read();
  if (!items.length || items !== reviewedCart) return false;
  const reference = globalThis.crypto?.randomUUID?.() ?? Date.now().toString(36);
  receiptStore.update(() => ({
    reference: `NOVA-${reference.slice(-8).toUpperCase()}`,
    items,
    shipping: cartTotals(items).shipping,
  }));
  clearCart();
  return true;
}

export default function CartProvider({ children }) {
  const cart = useStoredValue(cartStore);
  const wishlist = useStoredValue(wishlistStore);
  const lastOrder = useStoredValue(receiptStore);
  const cartCount = cart.reduce((count, item) => count + item.quantity, 0);

  return (
    <CartContext.Provider value={{
      cart, cartCount, wishlist, lastOrder, addToCart, addToWishlist,
      changeQuantity, removeFromCart, clearCart, placeOrder,
    }}>
      {children}
    </CartContext.Provider>
  );
}
