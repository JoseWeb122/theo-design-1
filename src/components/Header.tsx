import { useEffect, useMemo, useRef, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { Heart, Menu, Search, ShoppingBag, User, X } from "lucide-react";
import { ANNOUNCEMENTS, COLLECTIONS, PRODUCTS } from "../lib/data";
import { useShop } from "../lib/store";
import { Img, Wordmark } from "./ui";
import { cn } from "../utils/cn";

const NAV = [
  { label: "Breeches", to: "/collections/breeches" },
  { label: "Belts", to: "/collections/belts" },
  { label: "Shirts", to: "/collections/shirts" },
  { label: "Accessories", to: "/collections/accessories" },
];

function useLock(open: boolean) {
  useEffect(() => {
    if (!open) return;
    const lenis = (window as unknown as { __lenis?: { stop: () => void; start: () => void } })
      .__lenis;
    lenis?.stop();
    document.body.style.overflow = "hidden";
    return () => {
      lenis?.start();
      document.body.style.overflow = "";
    };
  }, [open]);
}

/* ------------------------------------------------------------------ */
/* announcement bar                                                    */
/* ------------------------------------------------------------------ */
function Announcement() {
  const [i, setI] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setI((n) => (n + 1) % ANNOUNCEMENTS.length), 5200);
    return () => clearInterval(t);
  }, []);
  return (
    <div className="relative z-50 bg-forest text-oat">
      <div className="mx-auto flex h-9 max-w-[1600px] items-center justify-center overflow-hidden px-4">
        <span
          key={i}
          className="eyebrow animate-[fadeIn_.6s_ease] text-center text-[9.5px] tracking-[0.24em] text-oat/90 sm:text-[10.5px]"
        >
          {ANNOUNCEMENTS[i]}
        </span>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* mega menu                                                           */
/* ------------------------------------------------------------------ */
function MegaMenu({ open, onClose }: { open: boolean; onClose: () => void }) {
  return (
    <div
      onMouseLeave={onClose}
      className={cn(
        "absolute inset-x-0 top-full hidden border-t border-line bg-ivory transition-[opacity,transform] duration-500 ease-[cubic-bezier(.22,1,.36,1)] lg:block",
        open
          ? "pointer-events-auto translate-y-0 opacity-100"
          : "pointer-events-none -translate-y-2 opacity-0"
      )}
    >
      <div className="mx-auto grid max-w-[1600px] grid-cols-12 gap-8 px-8 py-10">
        <div className="col-span-9 grid grid-cols-4 gap-6">
          {COLLECTIONS.map((c) => (
            <Link
              key={c.id}
              to={c.path}
              onClick={onClose}
              className="group block"
            >
              <div className="relative aspect-[4/5] overflow-hidden bg-oat">
                <Img
                  src={c.plate}
                  fallback={c.fallback}
                  alt={c.name}
                  className="h-full w-full object-cover transition-transform duration-[1.2s] ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-[1.06]"
                />
                <div className="absolute inset-0 bg-forest/0 transition-colors duration-500 group-hover:bg-forest/10" />
              </div>
              <p className="mt-3 font-display text-[19px] leading-none text-ink group-hover:text-forest">
                {c.name}
              </p>
              <p className="mt-1.5 text-[12.5px] leading-snug text-taupe">
                {c.blurb}
              </p>
            </Link>
          ))}
        </div>
        <div className="col-span-3 border-l border-line pl-8">
          <p className="eyebrow text-taupe">Discover</p>
          <ul className="mt-4 space-y-3">
            {[
              ["The Lookbook", "/lookbook"],
              ["About THEO", "/about"],
              ["THEO Vibe", "/theo-vibe"],
              ["Retailers", "/retailers"],
              ["Sizing", "/faqs"],
            ].map(([label, to]) => (
              <li key={label}>
                <Link
                  to={to}
                  onClick={onClose}
                  className="font-display text-[22px] leading-none text-ink transition-colors hover:text-forest"
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>
          <p className="mt-8 border-t border-line pt-5 text-[13px] leading-relaxed text-taupe">
            Free shipping on every order. 14-day satisfaction guarantee.
          </p>
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* search overlay                                                      */
/* ------------------------------------------------------------------ */
function SearchOverlay() {
  const { searchOpen, setSearchOpen } = useShop();
  const [q, setQ] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);
  useLock(searchOpen);

  useEffect(() => {
    if (searchOpen) {
      setQ("");
      setTimeout(() => inputRef.current?.focus(), 120);
    }
  }, [searchOpen]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setSearchOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [setSearchOpen]);

  const results = useMemo(() => {
    const term = q.trim().toLowerCase();
    if (!term) return [];
    return PRODUCTS.filter((p) =>
      [p.title, p.collection, p.category, ...p.colors.map((c) => c.name)]
        .join(" ")
        .toLowerCase()
        .includes(term)
    ).slice(0, 8);
  }, [q]);

  const suggestions = ["Compression breech", "Belt", "Filigree", "Cap", "Sand"];

  return (
    <div
      className={cn(
        "fixed inset-0 z-[70] transition-opacity duration-500",
        searchOpen ? "opacity-100" : "pointer-events-none opacity-0"
      )}
      aria-hidden={!searchOpen}
    >
      <div
        className="absolute inset-0 bg-ink/40"
        onClick={() => setSearchOpen(false)}
      />
      <div
        className={cn(
          "absolute inset-x-0 top-0 bg-ivory transition-transform duration-700 ease-[cubic-bezier(.22,1,.36,1)]",
          searchOpen ? "translate-y-0" : "-translate-y-full"
        )}
      >
        <div className="mx-auto max-w-[1400px] px-5 py-7 sm:px-8">
          <div className="flex items-center justify-between">
            <span className="eyebrow text-taupe">Search THEO</span>
            <button
              onClick={() => setSearchOpen(false)}
              className="eyebrow flex items-center gap-2 text-forest"
              aria-label="Close search"
            >
              Close <X size={15} strokeWidth={1.4} />
            </button>
          </div>

          <div className="mt-5 flex items-center gap-4 border-b border-ink/25 pb-3">
            <Search size={20} strokeWidth={1.2} className="text-forest" />
            <input
              ref={inputRef}
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Search products, collections, colours…"
              className="w-full bg-transparent font-display text-[26px] leading-tight text-ink outline-none placeholder:text-taupe/70 sm:text-[34px]"
            />
          </div>

          {!q && (
            <div className="mt-5 flex flex-wrap items-center gap-2">
              <span className="eyebrow mr-2 text-taupe">Try</span>
              {suggestions.map((s) => (
                <button
                  key={s}
                  onClick={() => setQ(s)}
                  className="border border-line px-3 py-1.5 text-[12px] text-ink transition-colors hover:border-forest hover:text-forest"
                >
                  {s}
                </button>
              ))}
            </div>
          )}

          {q && results.length === 0 && (
            <div className="py-14 text-center">
              <p className="font-display text-[26px] text-ink">
                Nothing here — yet.
              </p>
              <p className="mx-auto mt-3 max-w-md text-[14px] text-taupe">
                We couldn’t find anything for “{q}”. Try a colour, a collection,
                or a style name like “Pro-Form”.
              </p>
              <button
                onClick={() => setQ("")}
                className="eyebrow mt-6 border-b border-forest pb-1 text-forest"
              >
                Clear search
              </button>
            </div>
          )}

          {results.length > 0 && (
            <div className="mt-7 grid grid-cols-2 gap-5 pb-4 sm:grid-cols-4">
              {results.map((p) => (
                <Link
                  key={p.id}
                  to={`/products/${p.handle}`}
                  onClick={() => setSearchOpen(false)}
                  className="group"
                >
                  <div
                    className="relative isolate aspect-[3/4] overflow-hidden"
                    style={{
                      backgroundColor:
                        p.treatment === "plate" ? p.colors[0].hex : "#FAF9F5",
                    }}
                  >
                    <Img
                      src={p.image}
                      fallback={p.fallback}
                      alt={p.title}
                      className={cn(
                        "h-full w-full object-cover transition-transform duration-700 group-hover:scale-105",
                        p.treatment === "plate" &&
                          "mix-blend-multiply grayscale brightness-150"
                      )}
                    />
                  </div>
                  <p className="mt-2 font-display text-[15px] leading-tight text-ink group-hover:text-forest">
                    {p.title}
                  </p>
                  <p className="eyebrow tabular mt-1 text-taupe">${p.price}</p>
                </Link>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* mobile menu                                                         */
/* ------------------------------------------------------------------ */
function MobileMenu({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [sub, setSub] = useState(false);
  useLock(open);
  return (
    <div
      className={cn(
        "fixed inset-0 z-[65] bg-oat transition-opacity duration-500 lg:hidden",
        open ? "opacity-100" : "pointer-events-none opacity-0"
      )}
      aria-hidden={!open}
    >
      <div className="flex h-16 items-center justify-between border-b border-line px-5">
        <Wordmark className="w-[124px]" />
        <button onClick={onClose} aria-label="Close menu" className="p-2">
          <X size={22} strokeWidth={1.2} />
        </button>
      </div>

      <nav className="h-[calc(100%-64px)] overflow-y-auto px-5 pb-16 pt-8">
        <ul className="space-y-1">
          <li>
            <button
              onClick={() => setSub((s) => !s)}
              className="flex w-full items-center justify-between border-b border-line py-4 text-left font-display text-[30px] leading-none text-ink"
            >
              Shop
              <span className="eyebrow text-taupe">{sub ? "Close" : "Open"}</span>
            </button>
            <ul
              className={cn(
                "grid transition-all duration-500 ease-[cubic-bezier(.22,1,.36,1)]",
                sub ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
              )}
            >
              <div className="overflow-hidden">
                {COLLECTIONS.map((c) => (
                  <li key={c.id}>
                    <Link
                      to={c.path}
                      onClick={onClose}
                      className="flex items-center gap-4 border-b border-line py-3"
                    >
                      <span className="h-12 w-12 shrink-0 overflow-hidden bg-ivory">
                        <Img
                          src={c.plate}
                          fallback={c.fallback}
                          alt=""
                          className="h-full w-full object-cover"
                        />
                      </span>
                      <span className="font-display text-[21px] text-ink">
                        {c.name}
                      </span>
                    </Link>
                  </li>
                ))}
              </div>
            </ul>
          </li>
          {NAV.map((n) => (
            <li key={n.to}>
              <Link
                to={n.to}
                onClick={onClose}
                className="block border-b border-line py-4 font-display text-[30px] leading-none text-ink"
              >
                {n.label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="mt-8 grid grid-cols-2 gap-y-3">
          {[
            ["About THEO", "/about"],
            ["Lookbook", "/lookbook"],
            ["THEO Vibe", "/theo-vibe"],
            ["Contact", "/contact"],
            ["Account", "/account"],
            ["Wishlist", "/wishlist"],
          ].map(([l, to]) => (
            <Link
              key={l}
              to={to}
              onClick={onClose}
              className="eyebrow text-ink"
            >
              {l}
            </Link>
          ))}
        </div>

        <div className="mt-10 border-t border-line pt-6 text-[13px] leading-relaxed text-taupe">
          <a href="mailto:info@theoequestrian.com" className="block">
            info@theoequestrian.com
          </a>
          <a href="tel:4702229453" className="block">
            470-222-9453
          </a>
        </div>
      </nav>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* header                                                              */
/* ------------------------------------------------------------------ */
export default function Header() {
  const { pathname } = useLocation();
  const { count, setBagOpen, setSearchOpen, wishlist } = useShop();
  const [scrolled, setScrolled] = useState(false);
  const [mega, setMega] = useState(false);
  const [mobile, setMobile] = useState(false);
  const isHome = pathname === "/";

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMega(false);
    setMobile(false);
  }, [pathname]);

  const transparent = isHome && !scrolled && !mobile;

  return (
    <>
      <Announcement />
      <header
          onMouseLeave={() => setMega(false)}
          className={cn(
            "sticky top-0 z-50 transition-[background-color,border-color,box-shadow] duration-500",
            transparent
              ? "border-b border-oat/20 bg-transparent"
              : "border-b border-line bg-oat/95 backdrop-blur-md"
          )}
        >
          <div className="mx-auto grid h-16 max-w-[1600px] grid-cols-[1fr_auto_1fr] items-center px-4 sm:px-6 md:h-20 lg:px-8">
            {/* left */}
            <nav className="flex items-center gap-7 justify-self-start">
              <button
                onClick={() => setMobile(true)}
                aria-label="Open menu"
                className={cn("lg:hidden", transparent ? "text-oat" : "text-ink")}
              >
                <Menu size={22} strokeWidth={1.2} />
              </button>
              <button
                onMouseEnter={() => setMega(true)}
                onClick={() => setMega((m) => !m)}
                className={cn(
                  "eyebrow hidden lg:inline-block",
                  transparent ? "text-oat" : "text-ink hover:text-forest"
                )}
                aria-expanded={mega}
              >
                Shop
              </button>
              {NAV.map((n) => (
                <NavLink
                  key={n.to}
                  to={n.to}
                  onMouseEnter={() => setMega(false)}
                  className={({ isActive }) =>
                    cn(
                      "eyebrow hidden lg:inline-block transition-colors",
                      transparent
                        ? "text-oat/90 hover:text-oat"
                        : isActive
                          ? "text-forest"
                          : "text-ink hover:text-forest"
                    )
                  }
                >
                  {n.label}
                </NavLink>
              ))}
            </nav>

            {/* center */}
            <Link
              to="/"
              aria-label="THEO Equestrian home"
              className={cn(
                "justify-self-center transition-colors duration-500",
                transparent ? "text-oat" : "text-forest"
              )}
            >
              <Wordmark className="w-[128px] md:w-[156px]" />
            </Link>

            {/* right */}
            <div
              className={cn(
                "flex items-center gap-4 justify-self-end sm:gap-5",
                transparent ? "text-oat" : "text-ink"
              )}
            >
              <button
                onClick={() => setSearchOpen(true)}
                aria-label="Search"
                className="transition-opacity hover:opacity-60"
              >
                <Search size={19} strokeWidth={1.3} />
              </button>
              <Link
                to="/account"
                aria-label="Account"
                className="hidden transition-opacity hover:opacity-60 sm:block"
              >
                <User size={19} strokeWidth={1.3} />
              </Link>
              <Link
                to="/wishlist"
                aria-label="Wishlist"
                className="relative hidden transition-opacity hover:opacity-60 sm:block"
              >
                <Heart size={19} strokeWidth={1.3} />
                {wishlist.length > 0 && (
                  <span className="absolute -right-2 -top-1.5 flex h-3.5 w-3.5 items-center justify-center rounded-full bg-forest text-[8px] font-medium text-oat">
                    {wishlist.length}
                  </span>
                )}
              </Link>
              <button
                onClick={() => setBagOpen(true)}
                aria-label={`Shopping bag, ${count} items`}
                className="relative transition-opacity hover:opacity-60"
              >
                <ShoppingBag size={19} strokeWidth={1.3} />
                <span
                  className={cn(
                    "absolute -right-2 -top-1.5 flex h-3.5 min-w-3.5 items-center justify-center rounded-full px-1 text-[8px] font-medium tabular",
                    count > 0
                      ? "bg-forest text-oat"
                      : transparent
                        ? "bg-oat/30 text-oat"
                        : "bg-line text-taupe"
                  )}
                >
                  {count}
                </span>
              </button>
            </div>
          </div>

        <MegaMenu open={mega} onClose={() => setMega(false)} />
      </header>

      <MobileMenu open={mobile} onClose={() => setMobile(false)} />
      <SearchOverlay />
    </>
  );
}
