import { categories, productImageSource } from "../data/catalog";

export default function ProductImage({ product, ...props }) {
  const fallback = categories.find(category => category.value === product.category)?.image || "/categories/about.jpg";
  function useFallback(event) {
    const image = event.currentTarget;
    if (image.getAttribute("src") !== fallback) image.src = fallback;
  }

  return <img loading="lazy" {...props} alt={product.title} src={productImageSource(product) || fallback} onError={useFallback} />;
}
