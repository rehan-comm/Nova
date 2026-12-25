function normalizeProduct(value) {
  if (!value || typeof value.title !== "string" || !value.title.trim()) return null;
  const id = typeof value.id === "string" ? value.id.trim() : value.id;
  if (!Number.isSafeInteger(id) && !(typeof id === "string" && id)) return null;
  if (typeof value.price !== "number" && !(typeof value.price === "string" && value.price.trim())) return null;
  const price = Number(value.price);
  if (!Number.isSafeInteger(Math.round(price * 100)) || price < 0) return null;
  return {
    ...value,
    id,
    price,
    image: typeof value.image === "string" ? value.image : "",
    category: typeof value.category === "string" ? value.category : "",
    description: typeof value.description === "string" ? value.description : "",
    rating: Number.isFinite(value.rating?.rate)
      ? { rate: value.rating.rate, count: Number.isSafeInteger(value.rating.count) ? value.rating.count : 0 }
      : null,
  };
}

export function restoreProducts(value, withQuantities = false) {
  const products = new Map();
  for (const entry of Array.isArray(value) ? value : []) {
    const product = normalizeProduct(entry);
    if (!product) continue;
    const key = String(product.id);
    if (withQuantities) {
      const quantity = Number(entry.quantity ?? 1);
      if (!Number.isSafeInteger(quantity) || quantity < 1) continue;
      const combined = (products.get(key)?.quantity ?? 0) + quantity;
      if (!Number.isSafeInteger(combined)) continue;
      product.quantity = combined;
    }
    products.set(key, product);
  }
  return [...products.values()];
}

export function addProduct(cart, product) {
  const saved = normalizeProduct(product);
  if (!saved) return cart;
  const existing = cart.find(item => String(item.id) === String(saved.id));
  if (!existing) return [...cart, { ...saved, quantity: 1 }];
  return adjustQuantity(cart, existing.id, 1);
}

export function adjustQuantity(cart, id, delta) {
  return cart.map(item => {
    if (String(item.id) !== String(id)) return item;
    const quantity = item.quantity + delta;
    return Number.isSafeInteger(quantity) && quantity > 0 ? { ...item, quantity } : item;
  });
}

export function toggleProduct(wishlist, product) {
  const saved = normalizeProduct(product);
  if (!saved) return wishlist;
  const existing = wishlist.filter(item => String(item.id) !== String(saved.id));
  return existing.length === wishlist.length ? [...wishlist, saved] : existing;
}

export function cartTotals(cart, shippingCents = 1000) {
  const subtotal = cart.reduce((sum, item) => sum + Math.round(item.price * 100) * item.quantity, 0);
  const shipping = cart.length ? shippingCents : 0;
  return { subtotal, shipping, total: subtotal + shipping };
}

export function restoreReceipt(value) {
  if (typeof value?.reference !== "string" || !Number.isSafeInteger(value.shipping) || value.shipping < 0) return null;
  const items = restoreProducts(value.items, true);
  return items.length ? { reference: value.reference, items, shipping: value.shipping } : null;
}

// Keep a stable snapshot for React and refresh it when another tab changes storage.
export function createStorageState(key, restore, area = "localStorage") {
  let snapshot = restore(null);
  let serialized;
  let memoryOnly = false;
  const listeners = new Set();

  function read() {
    if (memoryOnly) return snapshot;
    try {
      const raw = window[area].getItem(key);
      if (raw !== serialized) {
        serialized = raw;
        try {
          snapshot = restore(JSON.parse(raw));
        } catch {
          snapshot = restore(null);
        }
      }
    } catch {
      // Browser storage may be unavailable in private or embedded sessions.
    }
    return snapshot;
  }

  function update(transform) {
    const current = read();
    const next = transform(current);
    if (next === current) return;
    snapshot = next;
    try {
      const raw = JSON.stringify(next);
      window[area].setItem(key, raw);
      serialized = raw;
      memoryOnly = false;
    } catch {
      memoryOnly = true;
    }
    listeners.forEach(listener => listener());
  }

  function subscribe(listener) {
    function sync(event) {
      if (event.key === key || event.key === null) listener();
    }
    listeners.add(listener);
    window.addEventListener("storage", sync);
    return () => {
      listeners.delete(listener);
      window.removeEventListener("storage", sync);
    };
  }

  return { read, update, subscribe };
}
