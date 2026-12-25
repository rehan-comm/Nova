import { useState } from "react";
import { ArrowRight, ChevronLeft, ChevronRight, Heart, Search, ShoppingBag } from "lucide-react";
import { Link, useOutletContext } from "react-router";
import ProductCard from "../components/ProductCard";
import { categories } from "../data/catalog";

const slides = [
  {
    title: ["Good things.", "Better living."],
    description: "Discover technology, clothing and jewellery for your everyday life.",
    image: "/categories/about.jpg",
    to: "/shop",
    action: "Shop the collection",
  },
  {
    title: ["Power up", "your setup."],
    description: "Explore electronics for your desk and beyond.",
    image: categories[0].image,
    to: categories[0].path,
    action: "Shop electronics",
  },
  {
    title: ["Make it", "personal."],
    description: "Find a piece of jewellery to finish your look.",
    image: categories[1].image,
    to: categories[1].path,
    action: "Shop jewellery",
  },
  {
    title: ["Layers for", "every day."],
    description: "Explore women's clothing and find your next wardrobe staple.",
    image: categories[3].image,
    to: categories[3].path,
    action: "Shop women's clothing",
  },
];

const shortcuts = [
  { title: "Explore the shop", description: "Browse all products and categories", icon: Search, to: "/shop" },
  { title: "Save your favorites", description: "Keep your picks in one place", icon: Heart, to: "/wishlist" },
  { title: "Review your bag", description: "Check quantities and order totals", icon: ShoppingBag, to: "/cart" },
];

function CollectionHero() {
  const [index, setIndex] = useState(0);
  const slide = slides[index];

  function changeSlide(direction) {
    setIndex((current) => (current + slides.length + direction) % slides.length);
  }

  return (
    <section aria-label="Featured collections" aria-roledescription="carousel" className="relative isolate flex min-h-[430px] items-center overflow-hidden bg-[#191919] md:min-h-[480px]">
      <img src={slide.image} alt="" className="absolute inset-y-0 right-0 -z-20 h-full w-full object-cover object-center opacity-85 md:w-3/5 md:object-contain" />
      <div className="absolute inset-0 -z-10 bg-linear-to-r from-[#191919] via-[#191919]/80 to-black/20" />
      <div className="w-full px-[8%] pt-12 pb-6 text-white md:px-[9%]">
        <div aria-live="polite" aria-atomic="true">
          <h1 className="mb-5 text-5xl leading-[0.97] font-black tracking-tighter sm:text-6xl md:text-7xl">
            {slide.title[0]}<br />{slide.title[1]}
          </h1>
          <p className="mb-7 max-w-md text-sm text-gray-200 md:text-lg">{slide.description}</p>
          <Link to={slide.to} className="inline-flex items-center gap-4 rounded-full bg-[#CEFF38] px-7 py-3 font-semibold text-black transition hover:bg-white">
            {slide.action}<ArrowRight size={20} aria-hidden="true" />
          </Link>
        </div>
        <div className="mt-9 flex items-center gap-1">
          {slides.map((item, slideIndex) => (
            <button key={item.to} type="button" onClick={() => setIndex(slideIndex)} aria-label={`Show slide ${slideIndex + 1}, ${item.action}`} aria-pressed={slideIndex === index} className="group grid h-8 w-8 cursor-pointer place-items-center rounded-full">
              <span className="h-3 w-3 rounded-full bg-white/45 group-hover:bg-white/80 group-aria-pressed:bg-[#CEFF38]" />
            </button>
          ))}
        </div>
      </div>
      <div className="absolute right-[6%] bottom-5 flex gap-2 text-white md:contents">
        <button type="button" aria-label="Previous collection" onClick={() => changeSlide(-1)} className="grid h-10 w-10 cursor-pointer place-items-center rounded-full bg-white/15 hover:bg-white/30 md:absolute md:top-1/2 md:left-[2%] md:-translate-y-1/2">
          <ChevronLeft size={23} aria-hidden="true" />
        </button>
        <button type="button" aria-label="Next collection" onClick={() => changeSlide(1)} className="grid h-10 w-10 cursor-pointer place-items-center rounded-full bg-white/15 hover:bg-white/30 md:absolute md:top-1/2 md:right-[2%] md:-translate-y-1/2">
          <ChevronRight size={23} aria-hidden="true" />
        </button>
      </div>
    </section>
  );
}

export default function Home() {
  const products = useOutletContext();
  return (
    <main className="min-h-screen bg-[#f5f3ed] text-[#191919]">
      <CollectionHero />
      <nav aria-label="Shopping shortcuts" className="grid gap-2 bg-[#eeece4] px-[4%] py-4 md:grid-cols-3">
        {shortcuts.map(({ title, description, icon: Icon, to }) => (
          <Link key={to} to={to} className="flex items-center gap-4 rounded px-3 py-2 hover:bg-white/60 md:justify-center md:border-r md:border-gray-300 md:last:border-r-0">
            <Icon size={27} aria-hidden="true" />
            <div>
              <span className="font-bold">{title}</span>
              <p className="text-xs text-gray-600">{description}</p>
            </div>
          </Link>
        ))}
      </nav>
      <section className="px-[4%] py-8">
        <div className="mb-5 flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-3xl font-black tracking-tight">Explore categories</h2>
          <Link to="/shop" className="flex items-center gap-2 py-2 text-sm hover:underline">
            View all categories <ArrowRight size={18} aria-hidden="true" />
          </Link>
        </div>
        <div className="grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-4">
          {categories.map((category) => (
            <Link key={category.path} to={category.path} className="group relative h-44 overflow-hidden rounded-xl bg-[#c6c5b9] sm:h-52">
              <img src={category.image} alt="" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
              <div className="absolute inset-0 bg-linear-to-t from-black/85 via-black/10 to-transparent" />
              <div className="absolute inset-x-3 bottom-3 flex items-end justify-between gap-1 sm:inset-x-4 sm:bottom-4">
                <h3 className="text-base leading-tight font-bold text-white sm:text-2xl">{category.label}</h3>
                <span className="shrink-0 rounded-full bg-[#f5f3ed] p-1.5 transition group-hover:bg-[#CEFF38] sm:p-2">
                  <ArrowRight size={16} aria-hidden="true" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>
      <section className="px-[4%] pb-12">
        <h2 className="mb-4 text-3xl font-black tracking-tight">Trending now</h2>
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {products.slice(0, 4).map((item) => <ProductCard key={item.id} product={item} />)}
        </div>
      </section>
    </main>
  );
}
