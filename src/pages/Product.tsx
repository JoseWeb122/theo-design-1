import { useEffect, useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { Check, ChevronDown, Heart, Minus, Plus, ShoppingBag } from "lucide-react";
import { PRODUCTS, byHandle, getCollection } from "../lib/data";
import { money, useShop } from "../lib/store";
import { MaskLines, PlateReveal, Reveal } from "../lib/motion";
import ProductCard from "../components/ProductCard";
import { Img } from "../components/ui";
import { cn } from "../utils/cn";

function Accordion({
  title,
  children,
  defaultOpen = false,
}: {
  title: string;
  children: React.ReactNode;
  defaultOpen?: boolean;
}) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div className="border-t border-line">
      <button
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        className="flex w-full items-center justify-between gap-4 py-4 text-left"
      >
        <span className="eyebrow text-ink">{title}</span>
        <ChevronDown
          size={15}
          strokeWidth={1.4}
          className={cn(
            "text-taupe transition-transform duration-500",
            open && "rotate-180"
          )}
        />
      </button>
      <div
        className={cn(
          "grid transition-all duration-500 ease-[cubic-bezier(.22,1,.36,1)]",
          open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
        )}
      >
        <div className="overflow-hidden">
          <div className="pb-5 text-[14.5px] leading-[1.8] text-ink/75">
            {children}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function ProductPage() {
  const { handle = "" } = useParams();
  const p = byHandle(handle);
  const { addToBag, toggleWish, isWished, markViewed, recent } = useShop();

  const [colorIdx, setColorIdx] = useState(0);
  const [size, setSize] = useState<string | undefined>(undefined);
  const [qty, setQty] = useState(1);
  const [active, setActive] = useState(0);
  const [zoom, setZoom] = useState<{ x: number; y: number } | null>(null);
  const [added, setAdded] = useState(false);

  useEffect(() => {
    setColorIdx(0);
    setSize(undefined);
    setQty(1);
    setActive(0);
    setAdded(false);
    if (handle) markViewed(handle);
    window.scrollTo({ top: 0, behavior: "auto" });
  }, [handle]);

  const gallery = useMemo(() => {
    if (!p) return [] as { src: string; fallback: string; alt: string }[];
    const list = [{ src: p.image, fallback: p.fallback, alt: p.title }];
    if (p.hoverImage)
      list.push({ src: p.hoverImage, fallback: p.fallback, alt: `${p.title} — detail` });
    if (p.fallback !== p.image && p.fallback !== p.hoverImage)
      list.push({ src: p.fallback, fallback: p.fallback, alt: `${p.title} — atelier plate` });
    if (list.length === 1)
      list.push({ src: p.image, fallback: p.fallback, alt: `${p.title} — detail` });
    return list;
  }, [p]);

  const related = useMemo(() => {
    if (!p) return [];
    const same = PRODUCTS.filter(
      (x) => x.collection === p.collection && x.id !== p.id
    );
    const others = PRODUCTS.filter(
      (x) => x.collection !== p.collection && x.id !== p.id
    );
    return [...same, ...others].slice(0, 4);
  }, [p]);

  const viewed = useMemo(
    () =>
      recent
        .filter((h) => h !== handle)
        .map((h) => byHandle(h))
        .filter(Boolean)
        .slice(0, 4) as NonNullable<ReturnType<typeof byHandle>>[],
    [recent, handle]
  );

  if (!p) {
    return (
      <div className="mx-auto max-w-[820px] px-6 py-32 text-center">
        <p className="eyebrow text-taupe">404 — Product</p>
        <h1 className="display mt-4 text-[46px] text-ink">
          We can’t find that piece.
        </h1>
        <p className="mt-4 text-[15px] text-taupe">
          It may have sold out or moved to a new address.
        </p>
        <Link
          to="/collections/breeches"
          className="eyebrow mt-8 inline-block border border-forest px-7 py-4 text-forest hover:bg-forest hover:text-oat"
        >
          Back to the collection
        </Link>
      </div>
    );
  }

  const collection = getCollection(p.collection);
  const needsSize = !!p.sizes?.length;
  const wished = isWished(p.id);
  const plate = p.treatment === "plate";
  // guards against stale state on the render immediately after a route change
  const shot = gallery[Math.min(active, gallery.length - 1)] ?? gallery[0];
  const cw = p.colors[colorIdx] ?? p.colors[0];

  return (
    <>
      <div className="mx-auto max-w-[1600px] px-5 sm:px-8">
        {/* breadcrumb */}
        <nav className="flex flex-wrap items-center gap-2 py-5 text-[12px] text-taupe">
          <Link to="/" className="hover:text-forest">
            Home
          </Link>
          <span>/</span>
          <Link to={`/collections/${p.collection}`} className="hover:text-forest">
            {collection?.name}
          </Link>
          <span>/</span>
          <span className="text-ink/70">{p.title}</span>
        </nav>

        <div className="grid grid-cols-12 gap-8 lg:gap-12">
          {/* ---------------- gallery ---------------- */}
          <div className="col-span-12 lg:col-span-7">
            <PlateReveal
              className="relative isolate aspect-[4/5] overflow-hidden bg-ivory sm:aspect-[5/6] lg:aspect-[4/4.4]"
              style={{ backgroundColor: plate ? cw.hex : undefined }}
            >
              <div
                className="absolute inset-0 cursor-zoom-in overflow-hidden"
                onMouseMove={(e) => {
                  const r = e.currentTarget.getBoundingClientRect();
                  setZoom({
                    x: ((e.clientX - r.left) / r.width) * 100,
                    y: ((e.clientY - r.top) / r.height) * 100,
                  });
                }}
                onMouseLeave={() => setZoom(null)}
              >
                <Img
                  src={shot.src}
                  fallback={shot.fallback}
                  alt={shot.alt}
                  loading="eager"
                  className={cn(
                    "h-full w-full object-cover transition-transform duration-[600ms] ease-[cubic-bezier(.22,1,.36,1)]",
                    plate && "mix-blend-multiply grayscale brightness-150"
                  )}
                  style={
                    zoom
                      ? {
                          transform: `scale(1.85)`,
                          transformOrigin: `${zoom.x}% ${zoom.y}%`,
                          transitionDuration: "180ms",
                        }
                      : undefined
                  }
                />
              </div>
              <span className="eyebrow pointer-events-none absolute left-0 top-0 bg-oat/90 px-3 py-2 text-forest">
                {plate ? `Colourway — ${p.colors[0].name}` : "THEO Equestrian"}
              </span>
            </PlateReveal>

            <div className="mt-3 flex gap-3">
              {gallery.map((g, i) => (
                <button
                  key={i}
                  onClick={() => setActive(i)}
                  aria-label={`View image ${i + 1}`}
                  className={cn(
                    "relative isolate h-20 w-16 overflow-hidden border transition-colors sm:h-24 sm:w-20",
                    i === active ? "border-forest" : "border-transparent hover:border-line"
                  )}
                  style={{
                    backgroundColor: plate ? p.colors[0].hex : "#FAF9F5",
                  }}
                >
                  <Img
                    src={g.src}
                    fallback={g.fallback}
                    alt=""
                    className={cn(
                      "h-full w-full object-cover",
                      plate && "mix-blend-multiply grayscale brightness-150"
                    )}
                  />
                </button>
              ))}
              <p className="eyebrow hidden self-end pb-1 text-taupe sm:block">
                Hover to zoom
              </p>
            </div>
          </div>

          {/* ---------------- purchase panel ---------------- */}
          <div className="col-span-12 lg:col-span-5">
            <div className="lg:sticky lg:top-[110px]">
              <p className="eyebrow text-taupe">{p.category}</p>
              <MaskLines
                lines={[p.title]}
                className="display mt-3 text-[clamp(1.7rem,3vw,2.7rem)] text-ink"
                lineClassName="block"
              />
              <div className="mt-4 flex items-center gap-4">
                <span className="font-display tabular text-[30px] leading-none text-forest">
                  {money(p.price)}
                </span>
                <span className="eyebrow border border-line px-2.5 py-1 text-taupe">
                  Tax included
                </span>
              </div>

              <p className="mt-5 max-w-[54ch] text-[15px] leading-[1.85] text-ink/80">
                {p.description}
              </p>

              {/* colour */}
              <div className="mt-7">
                <div className="flex items-baseline justify-between">
                  <span className="eyebrow text-taupe">Colour</span>
                  <span className="eyebrow text-ink">{cw.name}</span>
                </div>
                <div className="mt-3 flex flex-wrap gap-2.5">
                  {p.colors.map((c, i) => (
                    <button
                      key={c.name}
                      onClick={() => setColorIdx(i)}
                      aria-label={c.name}
                      aria-pressed={i === colorIdx}
                      className={cn(
                        "h-9 w-9 rounded-full border-2 p-[3px] transition-all",
                        i === colorIdx ? "border-forest" : "border-line hover:border-taupe"
                      )}
                    >
                      <span
                        className="block h-full w-full rounded-full"
                        style={{
                          backgroundColor: c.hex,
                          boxShadow: "inset 0 0 0 1px rgba(41,44,39,.18)",
                        }}
                      />
                    </button>
                  ))}
                </div>
              </div>

              {/* size */}
              {needsSize && (
                <div className="mt-6">
                  <div className="flex items-baseline justify-between">
                    <span className="eyebrow text-taupe">Size</span>
                    <Link to="/faqs" className="eyebrow text-forest ul-link">
                      Size guide
                    </Link>
                  </div>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {p.sizes!.map((s) => (
                      <button
                        key={s}
                        onClick={() => setSize(s)}
                        className={cn(
                          "min-w-[54px] border px-3 py-3 text-[14px] transition-colors",
                          size === s
                            ? "border-forest bg-forest text-oat"
                            : "border-line text-ink hover:border-forest"
                        )}
                      >
                        {s}
                      </button>
                    ))}
                  </div>
                  {p.sizesArePlaceholder && (
                    <p className="mt-2.5 text-[11.5px] leading-snug text-taupe">
                      Placeholder sizing — sizes import from Shopify at launch.
                    </p>
                  )}
                </div>
              )}

              {/* qty + add */}
              <div className="mt-7 flex gap-3">
                <div className="flex items-center border border-line">
                  <button
                    onClick={() => setQty((q) => Math.max(1, q - 1))}
                    aria-label="Decrease quantity"
                    className="px-4 py-4 text-ink hover:text-forest"
                  >
                    <Minus size={13} strokeWidth={1.6} />
                  </button>
                  <span className="tabular w-8 text-center text-[14px]">{qty}</span>
                  <button
                    onClick={() => setQty((q) => Math.min(9, q + 1))}
                    aria-label="Increase quantity"
                    className="px-4 py-4 text-ink hover:text-forest"
                  >
                    <Plus size={13} strokeWidth={1.6} />
                  </button>
                </div>

                <button
                  onClick={() => {
                    addToBag(p, cw.name, needsSize ? size : undefined, qty);
                    setAdded(true);
                    setTimeout(() => setAdded(false), 2200);
                  }}
                  disabled={needsSize && !size}
                  className={cn(
                    "eyebrow flex flex-1 items-center justify-center gap-2.5 border transition-colors duration-500",
                    added
                      ? "border-forest bg-leaf text-oat"
                      : "border-forest bg-forest text-oat hover:bg-ink hover:border-ink",
                    needsSize && !size && "opacity-45"
                  )}
                >
                  {added ? (
                    <>
                      <Check size={14} strokeWidth={2} /> Added to bag
                    </>
                  ) : (
                    <>
                      <ShoppingBag size={14} strokeWidth={1.5} />
                      {needsSize && !size ? "Select a size" : "Add to bag"}
                    </>
                  )}
                </button>

                <button
                  onClick={() => toggleWish(p.id)}
                  aria-label="Toggle wishlist"
                  aria-pressed={wished}
                  className={cn(
                    "flex w-[54px] items-center justify-center border transition-colors",
                    wished
                      ? "border-forest bg-forest text-oat"
                      : "border-line text-ink hover:border-forest"
                  )}
                >
                  <Heart
                    size={17}
                    strokeWidth={1.4}
                    fill={wished ? "currentColor" : "none"}
                  />
                </button>
              </div>

              <p className="eyebrow mt-4 flex items-center gap-2.5 text-leaf">
                <span className="h-1.5 w-1.5 rounded-full bg-leaf" />
                In stock — ships within 2 business days
              </p>

              {/* details */}
              <div className="mt-8">
                <Accordion title="Details & features" defaultOpen>
                  <ul className="space-y-2">
                    {p.features.map((f) => (
                      <li key={f} className="flex gap-3">
                        <span className="mt-2 h-1 w-1 shrink-0 bg-forest" />
                        {f}
                      </li>
                    ))}
                  </ul>
                </Accordion>
                <Accordion title="Shipping">
                  Complimentary shipping on all orders. Orders are prepared and
                  dispatched from Alpharetta, Georgia. Seasonal pop-up collection
                  is available in Wellington, Florida from December through
                  April 1.
                </Accordion>
                <Accordion title="Returns & satisfaction guarantee">
                  At THEO Equestrian, your happiness is our priority. If you’re
                  not completely satisfied with your purchase, we’ll refund
                  you — no questions asked — within 14 days of receiving your
                  product. All returns must be unworn, unwashed, in original
                  packaging and returned with a copy of the receipt.
                </Accordion>
              </div>
            </div>
          </div>
        </div>

        {/* ---------------- related ---------------- */}
        <section className="mt-24 border-t border-line pt-10">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h2 className="display text-[clamp(1.7rem,3.2vw,2.8rem)] text-ink">
              You may also like
            </h2>
            <Link
              to={`/collections/${p.collection}`}
              className="eyebrow text-forest ul-link"
            >
              View all {collection?.name.toLowerCase()}
            </Link>
          </div>
          <div className="mt-8 grid grid-cols-2 gap-x-4 gap-y-12 md:grid-cols-4 md:gap-x-6">
            {related.map((r, i) => (
              <Reveal key={r.id} delay={i * 0.06} y={26}>
                <ProductCard p={r} />
              </Reveal>
            ))}
          </div>
        </section>

        {/* ---------------- recently viewed ---------------- */}
        {viewed.length > 0 && (
          <section className="mt-20 border-t border-line pt-10 pb-16">
            <div className="flex items-center gap-4">
              <ShoppingBag size={15} strokeWidth={1.4} className="text-taupe" />
              <h2 className="eyebrow text-taupe">Recently viewed</h2>
            </div>
            <div className="mt-7 grid grid-cols-2 gap-x-4 gap-y-8 md:grid-cols-4 md:gap-x-6">
              {viewed.map((v) => (
                <Link key={v.id} to={`/products/${v.handle}`} className="group">
                  <div
                    className="relative isolate aspect-[4/5] overflow-hidden"
                    style={{
                      backgroundColor:
                        v.treatment === "plate" ? v.colors[0].hex : "#FAF9F5",
                    }}
                  >
                    <Img
                      src={v.image}
                      fallback={v.fallback}
                      alt={v.title}
                      className={cn(
                        "h-full w-full object-cover transition-transform duration-700 group-hover:scale-105",
                        v.treatment === "plate" &&
                          "mix-blend-multiply grayscale brightness-150"
                      )}
                    />
                  </div>
                  <p className="mt-2.5 font-display text-[16px] leading-tight text-ink group-hover:text-forest">
                    {v.title}
                  </p>
                  <p className="eyebrow tabular mt-1 text-taupe">{money(v.price)}</p>
                </Link>
              ))}
            </div>
          </section>
        )}
      </div>
    </>
  );
}
