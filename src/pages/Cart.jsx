import { useContext, useState } from "react";
import { Link, useSearchParams } from "react-router";
import { ArrowLeft, ArrowRight, Check, Minus, Plus, ShoppingBag, Trash2 } from "lucide-react";
import ProductImage from "../components/ProductImage";
import { CartContext } from "../context/CartContext";
import { cartTotals } from "../context/cartState";
import { categoryLabel, formatPrice } from "../data/catalog";

const pageClass = "min-h-[65vh] bg-[#f5f3ed] text-[#191919] px-[5%] py-10 md:py-12";
const actionClass = "inline-flex items-center justify-center gap-3 rounded-xl bg-[#CEFF38] px-6 py-4 font-bold text-black hover:bg-[#191919] hover:text-white transition cursor-pointer";

function BackLink({ to = "/shop", children = "Continue Shopping" }) {
  return <Link to={to} className="inline-flex items-center gap-2 text-sm hover:underline"><ArrowLeft size={18} />{children}</Link>;
}

function Totals({ totals }) {
  return (
    <dl className="space-y-4">
      <div className="flex justify-between gap-4"><dt>Subtotal</dt><dd>{formatPrice(totals.subtotal / 100)}</dd></div>
      <div className="flex justify-between gap-4"><dt>Shipping</dt><dd>{formatPrice(totals.shipping / 100)}</dd></div>
      <div className="flex justify-between gap-4 border-t border-gray-200 pt-5 text-xl font-black">
        <dt>Total</dt><dd>{formatPrice(totals.total / 100)}</dd>
      </div>
    </dl>
  );
}

function CartItems({ items, editable = false }) {
  const { changeQuantity, removeFromCart } = useContext(CartContext);
  return (
    <ul className="min-w-0">
      {items.map(item => (
        <li key={item.id} className="flex items-start gap-4 border-b border-gray-300 py-5 sm:items-center">
          <ProductImage product={item} className="h-20 w-20 shrink-0 rounded-lg bg-white object-contain p-1 sm:h-24 sm:w-24" />
          <div className="flex min-w-0 flex-1 flex-wrap items-center justify-between gap-3">
            <div className="min-w-0 flex-1 basis-48">
              <span className="text-xs text-gray-600">{categoryLabel(item.category)}</span>
              <h2 className="mt-1 font-bold break-words">{item.title}</h2>
              <p className="mt-1 text-sm text-gray-600">{formatPrice(item.price)} each</p>
              {editable && (
                <button type="button" onClick={() => removeFromCart(item.id)} aria-label={`Remove ${item.title} from bag`} className="mt-2 inline-flex items-center gap-1 text-xs text-red-700 hover:underline cursor-pointer">
                  <Trash2 size={14} />Remove
                </button>
              )}
            </div>
            <div className="flex items-center justify-between gap-3">
              {editable ? (
                <div className="flex items-center rounded-lg border border-gray-300">
                  <button type="button" aria-label={`Decrease quantity of ${item.title}`} disabled={item.quantity <= 1} onClick={() => changeQuantity(item.id, -1)} className="rounded-l-lg p-2.5 enabled:hover:bg-[#CEFF38] enabled:cursor-pointer disabled:opacity-30"><Minus size={16} /></button>
                  <span className="px-2 font-semibold">{item.quantity}</span>
                  <button type="button" aria-label={`Increase quantity of ${item.title}`} onClick={() => changeQuantity(item.id, 1)} className="rounded-r-lg p-2.5 hover:bg-[#CEFF38] cursor-pointer"><Plus size={16} /></button>
                </div>
              ) : <span className="text-sm">Qty {item.quantity}</span>}
              <strong className="text-right sm:min-w-20">{formatPrice(Math.round(item.price * 100) * item.quantity / 100)}</strong>
            </div>
          </div>
        </li>
      ))}
    </ul>
  );
}

function EmptyBag({ receipt = false }) {
  return (
    <main className={pageClass}>
      <BackLink />
      <div className="mx-auto flex max-w-md flex-col items-center py-16 text-center">
        <div className="mb-6 rounded-full bg-[#CEFF38] p-5"><ShoppingBag size={36} /></div>
        <h1 className="text-4xl font-black tracking-tight">{receipt ? "No order receipt yet." : "Your bag is empty."}</h1>
        <p className="my-4 text-gray-600">{receipt ? "Complete a demo checkout to see your receipt here in this tab." : "Explore the collection and add something you like."}</p>
        <Link to={receipt ? "/cart" : "/shop"} className={actionClass}>{receipt ? "View your bag" : "Explore products"}<ArrowRight size={18} /></Link>
      </div>
    </main>
  );
}

export default function Cart() {
  const { cart, cartCount, clearCart, lastOrder, placeOrder } = useContext(CartContext);
  const [params, setParams] = useSearchParams();
  const [message, setMessage] = useState("");
  const step = params.get("step");
  const review = step === "checkout";

  if (step === "confirmation") {
    if (!lastOrder) return <EmptyBag receipt />;
    return (
      <main className={pageClass}>
        <BackLink />
        <div className="mx-auto my-8 max-w-2xl rounded-2xl border border-gray-200 bg-white p-6 sm:p-10">
          <div className="mb-4 inline-flex rounded-full bg-[#CEFF38] p-3"><Check size={24} /></div>
          <h1 className="text-3xl font-black tracking-tight sm:text-5xl">Demo order confirmed.</h1>
          <p className="mt-3 text-gray-600">Order {lastOrder.reference}. This demo order has no payment or delivery.</p>
          <CartItems items={lastOrder.items} />
          <div className="mt-6"><Totals totals={cartTotals(lastOrder.items, lastOrder.shipping)} /></div>
          <Link to="/shop" className={`${actionClass} mt-8`}>Continue Shopping<ArrowRight size={18} /></Link>
        </div>
      </main>
    );
  }

  if (!cart.length) return <EmptyBag />;

  function confirmOrder() {
    if (!placeOrder(cart)) {
      setMessage("Your bag has changed. Check the updated items and confirm again.");
      return;
    }
    setMessage("");
    setParams({ step: "confirmation" }, { replace: true });
  }

  return (
    <main className={pageClass}>
      <div className="mb-8 flex items-center justify-between gap-4">
        {review ? <BackLink to="/cart">Back to bag</BackLink> : <BackLink />}
        {!review && <button type="button" onClick={clearCart} className="inline-flex items-center gap-2 text-sm text-red-700 hover:underline cursor-pointer"><Trash2 size={17} />Clear Bag</button>}
      </div>
      <div className="mb-6 flex flex-wrap items-center gap-4">
        <ShoppingBag size={32} />
        <h1 className="text-4xl font-black tracking-tighter sm:text-5xl">{review ? "Review your order." : "Your Shopping Bag."}</h1>
        <span className="rounded-full bg-[#CEFF38] px-4 py-2 text-sm font-semibold">{cartCount} {cartCount === 1 ? "item" : "items"}</span>
      </div>
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(300px,380px)]">
        <CartItems items={cart} editable={!review} />
        <aside className="h-fit rounded-2xl border border-gray-200 bg-white p-6 sm:p-7">
          <h2 className="mb-6 text-2xl font-black tracking-tight">Order Summary</h2>
          <Totals totals={cartTotals(cart)} />
          {review ? (
            <>
              <p className="mt-6 text-sm text-gray-600">This is a demo checkout. No payment will be taken and no items will ship.</p>
              {message && <p role="alert" className="mt-3 text-sm text-red-700">{message}</p>}
              <button type="button" onClick={confirmOrder} className={`${actionClass} mt-4 w-full`}>Place demo order<ArrowRight size={20} /></button>
            </>
          ) : (
            <Link to="/cart?step=checkout" className={`${actionClass} mt-6 w-full`}>Proceed to Checkout<ArrowRight size={20} /></Link>
          )}
        </aside>
      </div>
    </main>
  );
}
