import { useState } from "react";
import { ArrowRight, Mail, Sparkles } from "lucide-react";
import { Link } from "react-router";

const preferenceKey = "nova.newsletterEmail";
const copyrightYear = new Date().getFullYear();

const sections = [
  {
    title: "Shop",
    links: [
      ["All products", "/shop"],
      ["Tech & gadgets", "/electronics"],
      ["Men's clothing", "/menclothes"],
      ["Women's clothing", "/womenclothes"],
      ["Jewellery", "/jewelery"],
    ],
  },
  {
    title: "Collections",
    links: [
      ["Highest rated", "/shop?sort=rating"],
      ["Newest products", "/shop?sort=newest"],
      ["Lowest prices", "/shop?sort=price-asc"],
    ],
  },
  {
    title: "Shopping help",
    links: [
      ["Your wishlist", "/wishlist"],
      ["Your bag", "/cart"],
      ["Latest order receipt", "/cart?step=confirmation"],
      ["Shopping FAQs", "/about#shopping-help"],
    ],
  },
  {
    title: "About NOVA",
    links: [
      ["Our story", "/about#story"],
      ["Our mission", "/about#mission"],
      ["Our values", "/about#values"],
    ],
  },
];

function Newsletter() {
  const [savedEmail, setSavedEmail] = useState(() => {
    try {
      return localStorage.getItem(preferenceKey) ?? "";
    } catch {
      return "";
    }
  });
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  function savePreference(event) {
    event.preventDefault();
    const address = email.trim();
    try {
      localStorage.setItem(preferenceKey, address);
      setSavedEmail(address);
      setEmail("");
      setMessage("Your preference has been saved on this device.");
    } catch {
      setMessage("This browser could not save your preference. Check browser storage and try again.");
    }
  }

  function removePreference() {
    try {
      localStorage.removeItem(preferenceKey);
      setSavedEmail("");
      setMessage("Your saved email preference was removed.");
    } catch {
      setMessage("This browser could not remove your preference. Check browser storage and try again.");
    }
  }

  return (
    <section id="newsletter" aria-labelledby="newsletter-title" className="flex flex-col gap-5 rounded-2xl bg-[#191919] px-5 py-6 text-white sm:px-8 lg:flex-row lg:items-center lg:justify-between">
      <div className="flex shrink-0 items-center gap-4">
        <Sparkles size={32} aria-hidden="true" className="text-[#CEFF38]" />
        <h2 id="newsletter-title" className="text-3xl font-black tracking-tight sm:text-4xl">Join NOVA.</h2>
      </div>
      <p className="max-w-xs text-sm text-gray-300">Save your newsletter preference on this device. Email delivery is unavailable in the demo.</p>
      <div className="min-w-0 lg:w-[27rem]">
        {savedEmail ? (
          <div className="flex flex-wrap items-center justify-between gap-3">
            <span className="break-all text-sm">Saved email: {savedEmail}</span>
            <button type="button" onClick={removePreference} className="cursor-pointer rounded-full border border-gray-400 px-4 py-2 text-sm font-semibold hover:bg-white hover:text-black">
              Remove preference
            </button>
          </div>
        ) : (
          <form onSubmit={savePreference} className="flex flex-wrap items-center gap-2">
            <label className="flex min-w-40 flex-1 items-center gap-2 rounded-full bg-white px-4 text-black focus-within:ring-2 focus-within:ring-[#CEFF38]">
              <Mail size={18} aria-hidden="true" className="shrink-0" />
              <span className="sr-only">Newsletter email address</span>
              <input
                required
                type="email"
                autoComplete="email"
                placeholder="Enter your email address"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                className="w-full min-w-0 bg-transparent py-3 text-sm outline-none"
              />
            </label>
            <button type="submit" className="flex cursor-pointer items-center gap-2 rounded-full bg-[#CEFF38] px-5 py-3 text-sm font-bold text-black hover:bg-white">
              Sign up <ArrowRight size={18} aria-hidden="true" />
            </button>
          </form>
        )}
        <p role="status" className="mt-2 text-sm text-gray-300 empty:hidden">{message}</p>
      </div>
    </section>
  );
}

export default function Footer() {
  return (
    <footer className="bg-[#f5f3ed] px-[4%] pt-6 pb-5 text-[#191919]">
      <Newsletter />
      <nav aria-label="Footer navigation" className="grid grid-cols-2 gap-x-4 gap-y-7 px-2 py-8 sm:grid-cols-3 lg:grid-cols-[1.4fr_1fr_1fr_1fr_1fr] lg:gap-8">
        <div className="col-span-2 border-gray-300 sm:col-span-1 lg:border-r">
          <Link to="/" aria-label="NOVA home" className="text-4xl font-black tracking-tighter">NOVA.</Link>
          <p className="mt-3 max-w-52 text-sm text-gray-600">Technology, style and jewellery in one place.</p>
        </div>
        {sections.map((section) => (
          <div key={section.title}>
            <h2 className="mb-3 font-bold">{section.title}</h2>
            <ul className="flex flex-col gap-2 text-sm text-gray-600">
              {section.links.map(([label, to]) => (
                <li key={to}><Link to={to} className="hover:text-black hover:underline">{label}</Link></li>
              ))}
            </ul>
          </div>
        ))}
      </nav>
      <div className="flex flex-wrap items-center justify-between gap-4 border-t border-gray-300 pt-4 text-xs text-gray-600">
        <p>© {copyrightYear} NOVA. All rights reserved.</p>
        <div className="flex flex-wrap gap-4">
          <Link to="/about#privacy" className="hover:underline">Privacy</Link>
          <Link to="/about#demo-orders" className="hover:underline">Demo orders</Link>
          <a href="#newsletter" className="hover:underline">Newsletter preference</a>
        </div>
      </div>
    </footer>
  );
}
