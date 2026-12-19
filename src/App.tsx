import { useEffect, useState } from "react";
import { HashRouter, Route, Routes, useLocation, Link } from "react-router-dom";
import { ShopProvider } from "./lib/store";
import { ScrollTrigger, scrollToTop, useSmoothScroll } from "./lib/motion";
import { Wordmark } from "./components/ui";
import Header from "./components/Header";
import Footer from "./components/Footer";
import { BagDrawer, QuickView, Toast } from "./components/Bag";
import Home from "./pages/Home";
import Collection from "./pages/Collection";
import ProductPage from "./pages/Product";
import About from "./pages/About";
import Lookbook from "./pages/Lookbook";
import Vibe from "./pages/Vibe";
import Contact from "./pages/Contact";
import Info from "./pages/Info";
import Account from "./pages/Account";
import Wishlist from "./pages/Wishlist";
import Checkout from "./pages/Checkout";

const TITLES: [string, string][] = [
  ["/", "THEO Equestrian — The Art of Riding. The Style of THEO."],
  ["/about", "About | THEO Equestrian"],
  ["/lookbook", "Lookbook | THEO Equestrian"],
  ["/theo-vibe", "THEO Vibe | THEO Equestrian"],
  ["/contact", "Contact | THEO Equestrian"],
  ["/account", "Account | THEO Equestrian"],
  ["/wishlist", "Wishlist | THEO Equestrian"],
  ["/checkout", "Checkout | THEO Equestrian"],
  ["/collections/", "Collections | THEO Equestrian"],
  ["/products/", "THEO Equestrian"],
];

function RouteManager() {
  const { pathname } = useLocation();

  useEffect(() => {
    const t = TITLES.find(([p]) =>
      p.endsWith("/") ? pathname.startsWith(p) : pathname === p
    );
    document.title = t
      ? t[1]
      : pathname.startsWith("/collections/")
        ? "Collection | THEO Equestrian"
        : "THEO Equestrian";

    scrollToTop();
    const id = window.setTimeout(() => ScrollTrigger.refresh(), 240);
    return () => window.clearTimeout(id);
  }, [pathname]);

  return null;
}

function NotFound() {
  return (
    <div className="mx-auto max-w-[820px] px-6 py-32 text-center">
      <p className="eyebrow text-taupe">404 — Off the track</p>
      <h1 className="display mt-5 text-[clamp(2.4rem,7vw,5rem)] text-ink">
        This page has left the arena.
      </h1>
      <p className="mx-auto mt-5 max-w-[46ch] text-[15.5px] leading-relaxed text-taupe">
        The link may be old, or the page may have moved. Everything else is
        still exactly where it should be.
      </p>
      <div className="mt-9 flex flex-wrap justify-center gap-3">
        <Link
          to="/"
          className="eyebrow bg-forest px-7 py-4 text-oat transition-colors hover:bg-ink"
        >
          Back home
        </Link>
        <Link
          to="/collections/breeches"
          className="eyebrow border border-forest px-7 py-4 text-forest transition-colors hover:bg-forest hover:text-oat"
        >
          Shop breeches
        </Link>
      </div>
    </div>
  );
}

/** Elegant first-load transition: the wordmark settles, the page arrives. */
function Loader() {
  const [gone, setGone] = useState(false);
  const [fade, setFade] = useState(false);
  const reduce =
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  useEffect(() => {
    if (reduce) {
      setGone(true);
      return;
    }
    const a = setTimeout(() => setFade(true), 750);
    const b = setTimeout(() => setGone(true), 1450);
    return () => {
      clearTimeout(a);
      clearTimeout(b);
    };
  }, [reduce]);

  if (gone) return null;
  return (
    <div
      className={`fixed inset-0 z-[95] flex items-center justify-center bg-oat transition-opacity duration-700 ease-[cubic-bezier(.22,1,.36,1)] ${
        fade ? "pointer-events-none opacity-0" : "opacity-100"
      }`}
      aria-hidden="true"
    >
      <div className="flex flex-col items-center gap-5">
        <Wordmark className="w-[190px] text-forest" />
        <span className="h-px w-24 origin-left bg-line" />
        <span className="eyebrow text-taupe">The art of riding</span>
      </div>
    </div>
  );
}

function Shell() {
  const { pathname } = useLocation();
  const isHome = pathname === "/";

  return (
    <div className="grain flex min-h-screen flex-col bg-oat">
      <Header />
      <main key={pathname} className="flex-1 animate-[fadeIn_.6s_ease]">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/collections/:id" element={<Collection />} />
          <Route path="/products/:handle" element={<ProductPage />} />
          <Route path="/about" element={<About />} />
          <Route path="/lookbook" element={<Lookbook />} />
          <Route path="/theo-vibe" element={<Vibe />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/account" element={<Account />} />
          <Route path="/wishlist" element={<Wishlist />} />
          <Route path="/checkout" element={<Checkout />} />
          <Route path="/shipping" element={<Info slug="shipping" />} />
          <Route path="/returns" element={<Info slug="returns" />} />
          <Route path="/guarantee" element={<Info slug="guarantee" />} />
          <Route path="/faqs" element={<Info slug="faqs" />} />
          <Route path="/retailers" element={<Info slug="retailers" />} />
          <Route path="/gift-cards" element={<Info slug="gift-cards" />} />
          <Route path="/privacy" element={<Info slug="privacy" />} />
          <Route path="/terms" element={<Info slug="terms" />} />
          <Route path="/ip" element={<Info slug="ip" />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer hideNewsletter={isHome} />
      <Loader />
      <BagDrawer />
      <QuickView />
      <Toast />
    </div>
  );
}

export default function App() {
  useSmoothScroll();
  return (
    <HashRouter>
      <ShopProvider>
        <RouteManager />
        <Shell />
      </ShopProvider>
    </HashRouter>
  );
}
