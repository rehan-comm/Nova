import { useContext } from "react";
import { Link } from "react-router";
import { ArrowLeft, Heart } from "lucide-react";
import ProductCard from "../components/ProductCard";
import { CartContext } from "../context/CartContext";

export default function Wishlist() {
  const { wishlist } = useContext(CartContext);

  return (
    <main className="min-h-[65vh] bg-[#f5f3ed] px-[5%] py-10 text-[#191919] sm:py-12">
      <Link to="/shop" className="mb-8 inline-flex items-center gap-2 text-sm hover:underline"><ArrowLeft size={19} />Continue Shopping</Link>
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-4xl font-black tracking-tighter sm:text-5xl">Your Wishlist.</h1>
          <p className="mt-3 text-gray-600">Keep all your favorite products in one place.</p>
        </div>
        <span className="rounded-full bg-[#CEFF38] px-5 py-2 font-semibold">
          {wishlist.length} saved {wishlist.length === 1 ? "product" : "products"}
        </span>
      </div>
      {wishlist.length ? (
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {wishlist.map(product => <ProductCard key={product.id} product={product} />)}
        </div>
      ) : (
        <div className="flex flex-col items-center py-16 text-center">
          <div className="mb-6 rounded-full bg-[#CEFF38] p-6"><Heart size={38} /></div>
          <h2 className="mb-3 text-3xl font-black">Your wishlist is empty.</h2>
          <p className="mb-6 text-gray-600">Use the heart on a product to save it here.</p>
          <Link to="/shop" className="rounded-full bg-[#191919] px-7 py-3 text-white hover:bg-[#CEFF38] hover:text-black">Explore Products</Link>
        </div>
      )}
    </main>
  );
}
