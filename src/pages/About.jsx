import { ArrowRight, Heart, PackageCheck, Search, ShoppingBag, Sparkles } from "lucide-react";
import { Link } from "react-router";

const values = [
  { icon: PackageCheck, title: "Everyday products", description: "Browse technology, clothing and jewellery in the same shop." },
  { icon: Search, title: "Simple discovery", description: "Search the collection and compare products by price or rating." },
  { icon: Heart, title: "Saved favorites", description: "Use the heart on a product to keep it in your wishlist." },
  { icon: ShoppingBag, title: "A clear total", description: "Review quantities, prices and shipping before checkout." },
];

export default function About() {
  return (
    <main className="min-h-screen bg-[#f5f3ed] pb-16 text-[#191919]">
      <section className="bg-[#191919] px-[6%] py-16 text-white md:py-24">
        <div className="mb-6 flex items-center gap-2 text-[#CEFF38]">
          <Sparkles size={20} aria-hidden="true" />
          <span className="font-medium">About NOVA.</span>
        </div>
        <h1 className="text-5xl leading-none font-black tracking-tighter md:text-8xl">
          More than just<br /><span className="text-[#CEFF38]">a store.</span>
        </h1>
        <p className="mt-7 max-w-xl text-lg leading-relaxed text-gray-400">
          We bring together technology, fashion and everyday essentials to create a better shopping experience.
        </p>
      </section>

      <section id="story" className="grid items-center gap-8 px-[6%] py-14 md:grid-cols-2 md:gap-12 md:py-20">
        <img src="/categories/about.jpg" alt="Clothing racks and displays inside a store" className="h-72 w-full rounded-2xl object-cover md:h-[450px]" />
        <div>
          <span className="text-sm font-semibold tracking-widest uppercase">Our story</span>
          <h2 className="mt-4 mb-6 text-4xl font-black tracking-tight md:text-5xl">
            Good products.<br />Better experiences.
          </h2>
          <p className="mb-5 leading-relaxed text-gray-600">
            NOVA was created with a simple idea. Shopping should be easy, enjoyable and accessible to everyone.
            From modern gadgets to everyday fashion, we bring everything together in one place.
          </p>
          <p className="mb-8 leading-relaxed text-gray-600">
            Our goal is to help you discover products that complement your lifestyle through a clean and effortless shopping experience.
          </p>
          <Link to="/shop" className="inline-flex items-center gap-3 rounded-full bg-[#CEFF38] px-7 py-3 font-bold transition hover:bg-[#191919] hover:text-white">
            Explore collection <ArrowRight size={20} aria-hidden="true" />
          </Link>
        </div>
      </section>

      <section id="mission" className="mx-[6%] grid items-center gap-8 rounded-2xl bg-[#CEFF38] px-8 py-12 md:grid-cols-2 md:px-16 md:py-16">
        <h2 className="text-5xl font-black tracking-tighter md:text-6xl">Our mission.</h2>
        <p className="text-lg leading-relaxed">
          To make everyday shopping simpler by bringing quality, style and convenience together in one modern online destination.
        </p>
      </section>

      <section id="values" className="px-[6%] py-14 md:py-20">
        <h2 className="mb-9 text-center text-4xl font-black tracking-tight md:text-5xl">Why choose NOVA?</h2>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {values.map(({ title, description, icon: Icon }) => (
            <div key={title} className="rounded-xl border border-gray-200 bg-white p-7">
              <div className="mb-6 grid h-14 w-14 place-items-center rounded-xl bg-[#CEFF38]">
                <Icon size={27} aria-hidden="true" />
              </div>
              <h3 className="mb-3 text-xl font-bold">{title}</h3>
              <p className="text-sm leading-relaxed text-gray-600">{description}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="shopping-help" className="mx-[6%] mb-12 max-w-3xl">
        <h2 className="mb-6 text-3xl font-black tracking-tight">Shopping FAQs</h2>
        <div id="demo-orders" className="border-t border-gray-300 py-5">
          <h3 className="mb-1 font-semibold">How does demo checkout work?</h3>
          <p className="text-sm leading-relaxed text-gray-600">
            Review your bag, check the demo shipping charge and place a demo order. Each order creates a receipt in this tab.
            No payment is taken and no products are shipped.
          </p>
          <Link to="/cart?step=confirmation" className="mt-2 inline-block text-sm underline">View your latest receipt</Link>
        </div>
        <div id="privacy" className="border-t border-gray-300 py-5">
          <h3 className="mb-1 font-semibold">What is saved on my device?</h3>
          <p className="text-sm leading-relaxed text-gray-600">
            Your bag, wishlist and any newsletter preference are stored in this browser.
            You can remove items in your bag or wishlist, and remove your saved email in the newsletter section.
            Clearing this site's browser storage also removes these saved details.
          </p>
        </div>
      </section>

      <section className="mx-[6%] rounded-2xl bg-[#191919] px-8 py-16 text-center text-white">
        <h2 className="text-4xl font-black tracking-tighter md:text-6xl">
          Find your next<br /><span className="text-[#CEFF38]">favorite thing.</span>
        </h2>
        <p className="mt-5 mb-8 text-gray-400">Explore our collection and discover something new.</p>
        <Link to="/shop" className="inline-flex items-center gap-3 rounded-full bg-[#CEFF38] px-8 py-3 font-bold text-black transition hover:bg-white">
          Start shopping <ArrowRight size={20} aria-hidden="true" />
        </Link>
      </section>
    </main>
  );
}
