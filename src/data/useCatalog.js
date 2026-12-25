import { useEffect, useState } from "react";
import { bundledProducts, normalizeCatalog } from "./catalog";

export function useCatalog() {
  const [products, setProducts] = useState(bundledProducts);

  useEffect(() => {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 8000);

    async function refresh() {
      try {
        const response = await fetch("https://fakestoreapi.com/products", { signal: controller.signal });
        if (!response.ok) return;
        const updated = normalizeCatalog(await response.json());
        if (updated.length && !controller.signal.aborted) setProducts(updated);
      } catch {
        // Keep the bundled catalog available when the live feed is unavailable.
      } finally {
        clearTimeout(timeout);
      }
    }
    refresh();
    return () => {
      controller.abort();
      clearTimeout(timeout);
    };
  }, []);

  return products;
}
