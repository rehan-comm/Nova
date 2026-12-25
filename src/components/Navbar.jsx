import { useContext, useRef, useState } from "react";
import { Heart, Menu, Search, ShoppingBag, X } from "lucide-react";
import { Link, useLocation, useNavigate, useSearchParams } from "react-router";
import { CartContext } from "../context/CartContext";
import { categories } from "../data/catalog";

const categoryPaths = categories.map(category => category.path);
const pages = [
  { label: "Home", to: "/" },
  { label: "Shop", to: "/shop" },
  { label: "About", to: "/about" },
];

function PageLinks({ pathname, onNavigate }) {
  return pages.map(({ label, to }) => {
    const isCurrent = pathname === to;
    const isCategory = to === "/shop" && categoryPaths.includes(pathname);
    return (
      <Link
        key={to}
        to={to}
        onClick={onNavigate}
        aria-current={isCurrent ? "page" : isCategory ? "location" : undefined}
        className="rounded px-2 py-2 hover:text-lime-700 aria-[current]:text-lime-700"
      >
        {label}
      </Link>
    );
  });
}

function ProductSearch({ pathname }) {
  const [draft, setDraft] = useState("");
  const [params, setParams] = useSearchParams();
  const navigate = useNavigate();
  const inShop = pathname === "/shop";
  const query = inShop ? params.get("q") ?? "" : draft;

  function searchParams(value) {
    const next = inShop ? new URLSearchParams(params) : new URLSearchParams();
    if (value) next.set("q", value);
    else next.delete("q");
    return next;
  }

  function handleSubmit(event) {
    event.preventDefault();
    const search = searchParams(query.trim()).toString();
    navigate({ pathname: "/shop", search }, { replace: inShop });
  }

  return (
    <form
      role="search"
      aria-label="Search all products"
      onSubmit={handleSubmit}
      className="order-last flex w-full items-center gap-2 rounded-full bg-[#eae8e1] px-4 focus-within:ring-2 focus-within:ring-lime-700 md:order-none md:w-auto"
    >
      <button type="submit" aria-label="Search products" className="cursor-pointer py-3">
        <Search size={19} aria-hidden="true" />
      </button>
      <input
        type="search"
        name="q"
        value={query}
        onChange={(event) => inShop
          ? setParams(searchParams(event.target.value), { replace: true, preventScrollReset: true, flushSync: true })
          : setDraft(event.target.value)}
        aria-label="Search all products"
        placeholder="Search products..."
        className="min-w-0 flex-1 bg-transparent py-3 text-sm outline-none md:w-36 lg:w-52"
      />
    </form>
  );
}

function MobileMenu({ pathname }) {
  const [open, setOpen] = useState(false);
  const toggle = useRef(null);

  return (
    <div
      className="relative md:hidden"
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
      }}
      onKeyDown={(event) => {
        if (event.key === "Escape" && open) {
          setOpen(false);
          toggle.current?.focus();
        }
      }}
    >
      <button
        ref={toggle}
        type="button"
        aria-label={open ? "Close navigation" : "Open navigation"}
        aria-expanded={open}
        aria-controls="mobile-menu"
        onClick={() => setOpen(!open)}
        className="flex min-h-11 min-w-11 items-center justify-center rounded-full hover:bg-[#eae8e1]"
      >
        {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
      </button>
      <div
        id="mobile-menu"
        hidden={!open}
        className="absolute top-full right-0 z-40 mt-1 w-40 rounded-xl border border-gray-200 bg-white p-2 shadow-lg"
      >
        <div className="flex flex-col text-sm font-semibold">
          <PageLinks pathname={pathname} onNavigate={() => setOpen(false)} />
        </div>
      </div>
    </div>
  );
}

export default function Navbar() {
  const { cartCount } = useContext(CartContext);
  const { pathname } = useLocation();

  return (
    <header className="bg-[#f5f3ed] text-[#191919]">
      <nav aria-label="Main navigation" className="flex flex-wrap items-center gap-x-2 gap-y-2 px-[4%] py-3 md:flex-nowrap md:gap-4 lg:gap-6">
        <Link to="/" aria-label="NOVA home" className="mr-auto text-4xl font-black tracking-tighter">NOVA.</Link>
        <div className="mr-auto hidden items-center gap-2 text-sm font-semibold md:flex lg:gap-6">
          <PageLinks pathname={pathname} />
        </div>
        <ProductSearch key={`search:${pathname}`} pathname={pathname} />
        <Link to="/wishlist" aria-label="Wishlist" className="flex min-h-11 min-w-11 items-center justify-center rounded-full hover:text-lime-700">
          <Heart size={25} aria-hidden="true" />
        </Link>
        <Link
          to="/cart"
          aria-label={`Shopping bag, ${cartCount} ${cartCount === 1 ? "item" : "items"}`}
          className="relative flex min-h-11 min-w-11 items-center justify-center rounded-full hover:text-lime-700"
        >
          <ShoppingBag size={25} aria-hidden="true" />
          <span aria-hidden="true" className="absolute top-0 right-0 flex h-5 min-w-5 items-center justify-center rounded-full bg-[#CEFF38] px-1 text-xs font-bold text-black">
            {cartCount}
          </span>
        </Link>
        <MobileMenu key={`menu:${pathname}`} pathname={pathname} />
      </nav>
    </header>
  );
}
