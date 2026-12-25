import { ArrowRight, ChevronDown, Search } from "lucide-react";
import { Link, useOutletContext, useSearchParams } from "react-router";
import ProductCard from "../components/ProductCard";
import { categories, selectProducts } from "../data/catalog";

const collections = [{ value: "", label: "All Products", path: "/shop" }, ...categories];
const sortOptions = [
  ["featured", "Featured"],
  ["price-asc", "Price: Low to High"],
  ["price-desc", "Price: High to Low"],
  ["rating", "Highest Rated"],
  ["newest", "Newest Products"],
];

export default function Shop({ category = "" }) {
  const products = useOutletContext();
  const [params, setParams] = useSearchParams();
  const collection = collections.find(item => item.value === category);
  const query = params.get("q") || "";
  const sort = sortOptions.find(([value]) => value === params.get("sort"))?.[0] || "featured";
  const visible = selectProducts(products, category, query, sort);

  function changeParam(key, value) {
    const next = new URLSearchParams(params);
    if (value) next.set(key, value);
    else next.delete(key);
    setParams(next, { replace: key === "q", preventScrollReset: true, flushSync: key === "q" });
  }

  return (
    <main className="min-h-screen bg-[#f5f3ed] text-[#191919]">
      <section className="bg-[#191919] px-[5%] py-12 text-white sm:py-16">
        <nav aria-label="Breadcrumb" className="mb-5 flex items-center gap-3 text-sm text-gray-300">
          <Link to="/" className="hover:underline">Home</Link>
          <ArrowRight size={15} />
          {category ? (
            <>
              <Link to="/shop" className="hover:underline">Shop</Link>
              <ArrowRight size={15} />
              <span aria-current="page" className="text-[#CEFF38]">{collection.label}</span>
            </>
          ) : <span aria-current="page" className="text-[#CEFF38]">Shop</span>}
        </nav>
        <h1 className="text-5xl font-black tracking-tighter md:text-7xl">
          {category ? collection.label : <>Explore our<span className="text-[#CEFF38]"> collection.</span></>}
        </h1>
        {!category && <p className="mt-4 max-w-xl text-gray-300">Discover products designed to make your everyday life better.</p>}
      </section>

      <section aria-label="Product catalog" className="px-[4%] py-10">
        <nav aria-label="Filter by category" className="mb-7 flex flex-wrap gap-2">
          {collections.map(item => (
            <Link
              key={item.path}
              to={{ pathname: item.path, search: params.toString() }}
              aria-current={item.value === category ? "page" : undefined}
              className={`rounded-full border px-4 py-2 text-sm font-semibold transition ${item.value === category ? "border-[#191919] bg-[#191919] text-white" : "border-gray-300 bg-white hover:bg-[#CEFF38]"}`}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="text-3xl font-black tracking-tight">{category ? "Products" : "All Products"}</h2>
            <p role="status" className="mt-1 text-sm text-gray-600">{visible.length} {visible.length === 1 ? "product" : "products"}</p>
          </div>
          <div className="flex max-w-full flex-wrap items-center gap-3">
            <label className="flex max-w-full items-center gap-3 rounded-lg border border-gray-300 bg-white px-4 py-3 focus-within:outline-2">
              <Search size={19} />
              <span className="sr-only">Search this collection</span>
              <input type="search" value={query} onChange={event => changeParam("q", event.target.value)} placeholder="Search products..." className="w-40 max-w-full bg-transparent text-sm outline-none" />
            </label>
            <label className="relative">
              <span className="sr-only">Sort products</span>
              <select
                value={sort}
                onChange={event => changeParam("sort", event.target.value === "featured" ? "" : event.target.value)}
                className="cursor-pointer appearance-none rounded-lg border border-gray-300 bg-white py-3 pl-4 pr-10 text-sm"
              >
                {sortOptions.map(([value, label]) => <option key={value} value={value}>{value === "featured" ? "Sort by: " : ""}{label}</option>)}
              </select>
              <ChevronDown size={17} className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2" />
            </label>
          </div>
        </div>

        {visible.length > 0 ? (
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4">
            {visible.map(item => <ProductCard key={item.id} product={item} />)}
          </div>
        ) : (
          <div className="rounded-xl bg-white px-5 py-12 text-center">
            <h3 className="mb-3 text-xl font-bold">No products found</h3>
            {query && <button type="button" onClick={() => changeParam("q", "")} className="mr-4 cursor-pointer font-semibold underline">Clear search</button>}
            <Link to="/shop" className="font-semibold underline">Browse all products</Link>
          </div>
        )}
      </section>
    </main>
  );
}
