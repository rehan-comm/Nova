import { useContext, useEffect, useId, useRef, useState } from "react";
import { Eye, Heart, ShoppingBag, Star, X } from "lucide-react";
import { CartContext } from "../context/CartContext";
import { categoryLabel, formatPrice } from "../data/catalog";
import ProductImage from "./ProductImage";

function ProductDetails({ product, onClose, children }) {
  const dialogRef = useRef(null);
  const titleId = useId();

  useEffect(() => {
    dialogRef.current.showModal();
  }, []);

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={titleId}
      onClose={onClose}
      onClick={event => {
        if (event.target === event.currentTarget) dialogRef.current.close();
      }}
      className="m-auto max-h-[90dvh] w-[min(90vw,640px)] overflow-y-auto rounded-2xl bg-white text-[#191919] shadow-xl backdrop:bg-black/60"
    >
      <div className="relative p-5 sm:p-8">
        <button type="button" onClick={() => dialogRef.current.close()} aria-label="Close quick view" className="absolute right-4 top-4 rounded-full bg-[#eeece4] p-2 cursor-pointer">
          <X size={20} />
        </button>
        <ProductImage product={product} className="mx-auto h-44 max-w-[80%] object-contain sm:h-56" />
        <p className="mt-5 text-sm text-gray-600">{categoryLabel(product.category)}</p>
        <h2 id={titleId} className="mt-1 text-2xl font-black">{product.title}</h2>
        <div className="my-3 flex flex-wrap items-center gap-4">
          <strong className="text-xl">{formatPrice(product.price)}</strong>
          {Number.isFinite(product.rating?.rate) && (
            <span className="flex items-center gap-1 text-sm">
              <Star size={16} className="fill-yellow-400 text-yellow-500" />
              {product.rating.rate} / 5
              {Number.isInteger(product.rating.count) && ` (${product.rating.count} reviews)`}
            </span>
          )}
        </div>
        {product.description && <p className="mb-5 text-sm leading-relaxed text-gray-700">{product.description}</p>}
        {children}
      </div>
    </dialog>
  );
}

export default function ProductCard({ product }) {
  const { cart, wishlist, addToCart, addToWishlist } = useContext(CartContext);
  const [showDetails, setShowDetails] = useState(false);
  const saved = wishlist.some(item => String(item.id) === String(product.id));
  const quantity = cart.find(item => String(item.id) === String(product.id))?.quantity ?? 0;
  const wishlistLabel = saved ? "Remove from wishlist" : "Add to wishlist";

  const bagButton = (
    <button
      type="button"
      onClick={() => addToCart(product)}
      className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#191919] px-3 py-3 text-sm font-semibold text-white transition hover:bg-[#CEFF38] hover:text-black cursor-pointer"
    >
      <ShoppingBag size={18} /> Add to bag
      {quantity > 0 && <span className="rounded-full bg-white/20 px-2" aria-label={`${quantity} in bag`}>{quantity}</span>}
    </button>
  );

  return (
    <article className="group flex min-w-0 flex-col overflow-hidden rounded-xl border-2 border-transparent bg-white transition hover:border-[#CEFF38]">
      <div className="relative bg-white">
        <ProductImage product={product} className="h-60 w-full object-contain p-6" />
        <button
          type="button"
          aria-label={`${wishlistLabel}: ${product.title}`}
          aria-pressed={saved}
          onClick={() => addToWishlist(product)}
          className="absolute right-3 top-3 rounded-full bg-white p-2 shadow-sm transition hover:bg-[#CEFF38] cursor-pointer"
        >
          <Heart size={20} className={saved ? "fill-red-500 text-red-500" : ""} />
        </button>
        <button
          type="button"
          onClick={() => setShowDetails(true)}
          className="absolute bottom-3 left-1/2 flex -translate-x-1/2 items-center gap-2 whitespace-nowrap rounded-full border border-gray-200 bg-white px-4 py-2 text-xs font-semibold transition-opacity md:opacity-0 md:group-hover:opacity-100 md:group-focus-within:opacity-100 cursor-pointer"
        >
          <Eye size={16} /> Quick View
        </button>
      </div>
      <div className="flex flex-1 flex-col p-4">
        <p className="mb-2 text-xs text-gray-600">{categoryLabel(product.category)}</p>
        <h3 className="mb-3 font-semibold leading-snug">
          <button type="button" onClick={() => setShowDetails(true)} className="text-left hover:underline cursor-pointer">{product.title}</button>
        </h3>
        <div className="mb-4 mt-auto flex items-center justify-between gap-2">
          <strong className="text-xl">{formatPrice(product.price)}</strong>
          {Number.isFinite(product.rating?.rate) && (
            <span className="flex items-center gap-1 text-sm" aria-label={`${product.rating.rate} out of 5 stars`}>
              <Star size={16} className="fill-yellow-400 text-yellow-500" /> {product.rating.rate}
            </span>
          )}
        </div>
        {bagButton}
      </div>
      {showDetails && (
        <ProductDetails product={product} onClose={() => setShowDetails(false)}>
          {bagButton}
        </ProductDetails>
      )}
    </article>
  );
}
