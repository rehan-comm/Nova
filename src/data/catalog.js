import snapshot from "./products.json" with { type: "json" };

export const categories = [
  { value: "electronics", label: "Electronics", path: "/electronics", image: "/categories/electronics.png" },
  { value: "jewelery", label: "Jewellery", path: "/jewelery", image: "/categories/jewels.jpg" },
  { value: "men's clothing", label: "Men's Clothing", path: "/menclothes", image: "/categories/mens_clothes.png" },
  { value: "women's clothing", label: "Women's Clothing", path: "/womenclothes", image: "/categories/women_clothes.png" },
];

const currency = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" });
const productById = new Map(snapshot.map(item => [String(item.id), item]));

export const formatPrice = value => currency.format(value);
export const categoryLabel = value => categories.find(category => category.value === value)?.label || value;

export function productImageSource(product) {
  const known = productById.get(String(product.id));
  if (known && (product.image === known.image || (
    product.title?.trim() === known.title && product.image?.startsWith("https://fakestoreapi.com/img/")
  ))) {
    return known.localImage;
  }
  return product.image;
}

export const bundledProducts = snapshot.map(({ localImage, ...product }) => ({ ...product, image: localImage }));

export function normalizeCatalog(data) {
  if (!Array.isArray(data)) return [];
  const ids = new Set();
  return data.flatMap(item => {
    if (!item || !Number.isSafeInteger(item.id) || ids.has(item.id) ||
        typeof item.title !== "string" || !item.title.trim() ||
        !Number.isFinite(item.price) || item.price < 0 ||
        typeof item.category !== "string") return [];

    ids.add(item.id);
    const product = {
      id: item.id,
      title: item.title.trim(),
      price: item.price,
      category: item.category,
      description: typeof item.description === "string" ? item.description : "",
      image: typeof item.image === "string" ? item.image : "",
      rating: Number.isFinite(item.rating?.rate)
        ? { rate: item.rating.rate, count: Number.isInteger(item.rating.count) ? item.rating.count : 0 }
        : null,
    };
    return [{ ...product, image: productImageSource(product) }];
  });
}

export function selectProducts(products, category, query, sort) {
  const search = query.trim().toLowerCase();
  const visible = products.filter(item => {
    if (category && item.category !== category) return false;
    return [item.title, item.category, categoryLabel(item.category)].some(
      text => text?.toLowerCase().includes(search)
    );
  });
  switch (sort) {
    case "price-asc": return visible.sort((first, second) => first.price - second.price);
    case "price-desc": return visible.sort((first, second) => second.price - first.price);
    case "rating": return visible.sort((first, second) => (second.rating?.rate ?? -1) - (first.rating?.rate ?? -1));
    // The feed assigns increasing product IDs and supplies no release dates.
    case "newest": return visible.sort((first, second) => second.id - first.id);
    default: return visible;
  }
}
