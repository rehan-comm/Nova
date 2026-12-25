import { createBrowserRouter, Link, Outlet, ScrollRestoration, useMatches } from "react-router";
import { RouterProvider } from "react-router/dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import CartProvider from "./context/CartProvider";
import { categories } from "./data/catalog";
import { useCatalog } from "./data/useCatalog";
import Home from "./pages/Home";
import Shop from "./pages/Shop";
import About from "./pages/About";
import Cart from "./pages/Cart";
import Wishlist from "./pages/Wishlist";

const collections = [{ path: "/shop", label: "Shop", value: "" }, ...categories];

function PageNotFound() {
  return (
    <main className="mx-auto max-w-3xl px-6 py-24 text-center">
      <h1 className="text-4xl font-black">Page not found</h1>
      <p className="my-5">We couldn't find a page at this address.</p>
      <Link className="inline-block rounded-full bg-[#191919] px-6 py-3 font-semibold text-white" to="/shop">
        Browse the shop
      </Link>
    </main>
  );
}

function StoreLayout() {
  const products = useCatalog();
  const page = useMatches().at(-1);
  return (
    <CartProvider>
      <title>{page.handle.title}</title>
      <a className="skip-link" href="#store-content">Skip to content</a>
      <Navbar />
      <div id="store-content" tabIndex={-1}>
        <Outlet context={products} />
      </div>
      <Footer />
      <ScrollRestoration />
    </CartProvider>
  );
}

const router = createBrowserRouter([{
  Component: StoreLayout,
  children: [
    { index: true, Component: Home, handle: { title: "NOVA. | Everyday shopping" } },
    ...collections.map(({ path, label, value }) => ({
      path,
      element: <Shop category={value} />,
      handle: { title: label + " | NOVA." },
    })),
    { path: "/about", Component: About, handle: { title: "About | NOVA." } },
    { path: "/cart", Component: Cart, handle: { title: "Shopping bag | NOVA." } },
    { path: "/wishlist", Component: Wishlist, handle: { title: "Wishlist | NOVA." } },
    { path: "*", Component: PageNotFound, handle: { title: "Page not found | NOVA." } },
  ],
}]);

export default function App() {
  return <RouterProvider router={router} />;
}
