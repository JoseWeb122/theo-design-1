import { useEffect, useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { SlidersHorizontal, X } from "lucide-react";
import {
  PRODUCTS,
  getCollection,
  type CollectionId,
} from "../lib/data";
import { Reveal, MaskLines, Parallax, PlateReveal } from "../lib/motion";
import ProductCard from "../components/ProductCard";
import { ArrowLink, Img } from "../components/ui";
import { cn } from "../utils/cn";

const PRICE_BANDS: { id: string; label: string; test: (n: number) => boolean }[] = [
  { id: "u50", label: "Under $50", test: (n) => n < 50 },
  { id: "50-100", label: "$50 – $100", test: (n) => n >= 50 && n < 100 },
  { id: "100-200", label: "$100 – $200", test: (n) => n >= 100 && n < 200 },
  { id: "200+", label: "$200 & above", test: (n) => n >= 200 },
];

const PAGE = 6;

function Check({
  on,
  label,
  count,
  onClick,
}: {
  on: boolean;
  label: string;
  count?: number;
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      aria-pressed={on}
      className="group flex w-full items-center justify-between gap-3 py-2 text-left"
    >
      <span className="flex items-center gap-3">
        <span
          className={cn(
            "flex h-3.5 w-3.5 items-center justify-center border transition-colors",
            on ? "border-forest bg-forest" : "border-taupe/70 group-hover:border-forest"
          )}
        >
          {on && (
            <svg width="9" height="9" viewBox="0 0 10 10" aria-hidden="true">
              <path
                d="M1 5.2 3.8 8 9 1.8"
                stroke="#F3F0E7"
                strokeWidth="1.8"
                fill="none"
              />
            </svg>
          )}
        </span>
        <span
          className={cn(
            "text-[13.5px] transition-colors",
            on ? "text-forest" : "text-ink/80 group-hover:text-forest"
          )}
        >
          {label}
        </span>
      </span>
      {count !== undefined && (
        <span className="eyebrow tabular text-taupe">{count}</span>
      )}
    </button>
  );
}

export default function Collection() {
  const { id = "" } = useParams();
  const meta = getCollection(id);
  const [cats, setCats] = useState<string[]>([]);
  const [colors, setColors] = useState<string[]>([]);
  const [bands, setBands] = useState<string[]>([]);
  const [sizes, setSizes] = useState<string[]>([]);
  const [sort, setSort] = useState("featured");
  const [visible, setVisible] = useState(PAGE);
  const [openFilters, setOpenFilters] = useState(false);

  const all = useMemo(
    () => PRODUCTS.filter((p) => p.collection === (id as CollectionId)),
    [id]
  );

  // reset the toolbar whenever the collection changes
  useEffect(() => {
    setCats([]);
    setColors([]);
    setBands([]);
    setSizes([]);
    setSort("featured");
    setVisible(PAGE);
    setOpenFilters(false);
  }, [id]);

  const toggle = (
    v: string,
    list: string[],
    set: (l: string[]) => void
  ) => set(list.includes(v) ? list.filter((x) => x !== v) : [...list, v]);

  const filtered = useMemo(() => {
    let out = all.filter((p) => {
      if (cats.length && !cats.includes(p.category)) return false;
      if (colors.length && !p.colors.some((c) => colors.includes(c.name)))
        return false;
      if (bands.length) {
        const band = PRICE_BANDS.find((b) => bands.includes(b.id));
        if (band && !band.test(p.price)) return false;
      }
      if (sizes.length && !(p.sizes ?? []).some((s) => sizes.includes(s)))
        return false;
      return true;
    });
    out = [...out];
    if (sort === "price-asc") out.sort((a, b) => a.price - b.price);
    if (sort === "price-desc") out.sort((a, b) => b.price - a.price);
    if (sort === "az") out.sort((a, b) => a.title.localeCompare(b.title));
    return out;
  }, [all, cats, colors, bands, sizes, sort]);

  const activeCount = cats.length + colors.length + bands.length + sizes.length;

  if (!meta) {
    return (
      <div className="mx-auto max-w-[900px] px-6 py-32 text-center">
        <p className="eyebrow text-taupe">404 — Collection</p>
        <h1 className="display mt-4 text-[46px] text-ink">
          That collection doesn’t exist.
        </h1>
        <Link
          to="/collections/breeches"
          className="eyebrow mt-8 inline-block border border-forest px-7 py-4 text-forest hover:bg-forest hover:text-oat"
        >
          Shop breeches
        </Link>
      </div>
    );
  }

  const hasSizes = all.some((p) => p.sizes?.length);
  const colorOptions = Array.from(
    new Set(all.flatMap((p) => p.colors.map((c) => c.name)))
  );
  const catOptions = Array.from(new Set(all.map((p) => p.category)));

  const filterPanel = (
    <div className="space-y-7">
      <div>
        <p className="eyebrow border-b border-line pb-2.5 text-forest">Category</p>
        <div className="mt-1">
          {catOptions.map((c) => (
            <Check
              key={c}
              label={c}
              on={cats.includes(c)}
              count={all.filter((p) => p.category === c).length}
              onClick={() => toggle(c, cats, setCats)}
            />
          ))}
        </div>
      </div>

      <div>
        <p className="eyebrow border-b border-line pb-2.5 text-forest">Colour</p>
        <div className="mt-1">
          {colorOptions.map((c) => {
            const hex =
              all.find((p) => p.colors.some((x => x.name === c)))?.colors.find(
                (x) => x.name === c
              )?.hex ?? "#B8AA96";
            return (
              <button
                key={c}
                onClick={() => toggle(c, colors, setColors)}
                aria-pressed={colors.includes(c)}
                className="flex w-full items-center gap-3 py-2 text-left"
              >
                <span
                  className="h-3.5 w-3.5 rounded-full border border-ink/20"
                  style={{ backgroundColor: hex }}
                />
                <span
                  className={cn(
                    "text-[13.5px]",
                    colors.includes(c) ? "text-forest" : "text-ink/80"
                  )}
                >
                  {c}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <div>
        <p className="eyebrow border-b border-line pb-2.5 text-forest">Price</p>
        <div className="mt-1">
          {PRICE_BANDS.map((b) => (
            <Check
              key={b.id}
              label={b.label}
              on={bands.includes(b.id)}
              onClick={() => toggle(b.id, bands, setBands)}
            />
          ))}
        </div>
      </div>

      {hasSizes && (
        <div>
          <p className="eyebrow border-b border-line pb-2.5 text-forest">Size</p>
          <div className="mt-3 flex flex-wrap gap-2">
            {Array.from(
              new Set(all.flatMap((p) => p.sizes ?? []))
            ).map((s) => (
              <button
                key={s}
                onClick={() => toggle(s, sizes, setSizes)}
                aria-pressed={sizes.includes(s)}
                className={cn(
                  "min-w-[44px] border px-3 py-1.5 text-[13px] transition-colors",
                  sizes.includes(s)
                    ? "border-forest bg-forest text-oat"
                    : "border-line text-ink hover:border-forest"
                )}
              >
                {s}
              </button>
            ))}
          </div>
          <p className="mt-3 text-[11.5px] leading-snug text-taupe">
            Placeholder sizing — imported from Shopify at launch.
          </p>
        </div>
      )}

      {activeCount > 0 && (
        <button
          onClick={() => {
            setCats([]);
            setColors([]);
            setBands([]);
            setSizes([]);
          }}
          className="eyebrow border-b border-forest pb-1 text-forest"
        >
          Clear all filters
        </button>
      )}
    </div>
  );

  return (
    <>
      {/* editorial banner */}
      <section className="relative h-[56vh] min-h-[380px] overflow-hidden bg-ink">
        <div className="absolute inset-0">
          <Parallax amount={5}>
            <Img
              src={meta.plate}
              fallback={meta.fallback}
              alt={meta.name}
              loading="eager"
              className="h-full w-full object-cover object-center"
            />
          </Parallax>
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-[#292C27]/85 via-[#292C27]/25 to-[#292C27]/10" />
        <div className="relative z-10 mx-auto flex h-full max-w-[1600px] flex-col justify-end px-5 pb-10 sm:px-8">
          <span className="eyebrow flex items-center gap-3 text-oat/80">
            <span className="tabular">Plate {meta.folio}</span>
            <span className="h-px w-10 bg-oat/40" />
            <span>Collection</span>
          </span>
          <MaskLines
            lines={[meta.name.toUpperCase()]}
            delay={0.15}
            className="display mt-4 text-oat text-[clamp(2.8rem,9vw,7rem)]"
          />
        </div>
      </section>

      <div className="mx-auto max-w-[1600px] px-5 sm:px-8">
        {/* intro */}
        <div className="grid grid-cols-12 gap-6 border-b border-line py-12 lg:gap-10">
          <div className="col-span-12 lg:col-span-4">
            <p className="eyebrow text-taupe">
              {filtered.length} {filtered.length === 1 ? "piece" : "pieces"}
            </p>
            <h1 className="display mt-3 text-[clamp(1.7rem,3vw,2.6rem)] text-ink">
              {meta.name}
            </h1>
          </div>
          <div className="col-span-12 lg:col-span-7 lg:col-start-6">
            <p className="max-w-[62ch] text-[15.5px] leading-[1.85] text-ink/80">
              {meta.intro}
            </p>
          </div>
        </div>

        {/* toolbar */}
        <div className="sticky top-[64px] z-30 -mx-5 flex items-center justify-between gap-4 border-b border-line bg-oat/95 px-5 py-3.5 backdrop-blur sm:-mx-8 sm:px-8 md:top-[80px]">
          <button
            onClick={() => setOpenFilters(true)}
            className="eyebrow flex items-center gap-2 border border-line px-4 py-2.5 text-ink lg:hidden"
          >
            <SlidersHorizontal size={13} strokeWidth={1.5} />
            Filters {activeCount > 0 && `(${activeCount})`}
          </button>
          <p className="eyebrow hidden text-taupe lg:block">
            Showing {Math.min(visible, filtered.length)} of {filtered.length}
          </p>
          <label className="flex items-center gap-3">
            <span className="eyebrow hidden text-taupe sm:block">Sort</span>
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value)}
              className="eyebrow cursor-pointer border border-line bg-transparent px-3 py-2.5 text-ink outline-none"
            >
              <option value="featured">Featured</option>
              <option value="price-asc">Price, low to high</option>
              <option value="price-desc">Price, high to low</option>
              <option value="az">Alphabetically, A–Z</option>
            </select>
          </label>
        </div>

        {/* grid + filters */}
        <div className="grid grid-cols-12 gap-8 py-10">
          <aside className="hidden lg:col-span-3 lg:block">
            <div className="sticky top-[132px]">{filterPanel}</div>
          </aside>

          <div className="col-span-12 lg:col-span-9">
            {filtered.length === 0 ? (
              <div className="border border-line bg-ivory px-6 py-24 text-center">
                <p className="font-display text-[30px] leading-tight text-ink">
                  Nothing matches — yet.
                </p>
                <p className="mx-auto mt-3 max-w-[44ch] text-[14.5px] text-taupe">
                  Try removing a filter or two. Every piece in this collection is
                  still here, waiting.
                </p>
                <button
                  onClick={() => {
                    setCats([]);
                    setColors([]);
                    setBands([]);
                    setSizes([]);
                  }}
                  className="eyebrow mt-7 border border-forest px-6 py-3.5 text-forest hover:bg-forest hover:text-oat"
                >
                  Reset filters
                </button>
              </div>
            ) : (
              <>
                <div className="grid grid-cols-2 gap-x-4 gap-y-12 md:grid-cols-3 md:gap-x-6">
                  {filtered.slice(0, visible).map((p, i) => (
                    <Reveal key={p.id} delay={(i % 3) * 0.07} y={30}>
                      <ProductCard p={p} />
                    </Reveal>
                  ))}
                </div>

                {visible < filtered.length && (
                  <div className="mt-14 flex flex-col items-center gap-4 border-t border-line pt-9">
                    <p className="eyebrow tabular text-taupe">
                      {visible} / {filtered.length}
                    </p>
                    <button
                      onClick={() => setVisible((v) => v + PAGE)}
                      className="eyebrow border border-forest px-8 py-4 text-forest transition-colors duration-500 hover:bg-forest hover:text-oat"
                    >
                      Load more pieces
                    </button>
                  </div>
                )}
              </>
            )}
          </div>
        </div>

        {/* cross links */}
        <div className="flex flex-wrap items-center justify-between gap-5 border-t border-line py-10">
          <p className="font-display text-[26px] leading-tight text-ink">
            Complete the outfit.
          </p>
          <div className="flex flex-wrap gap-3">
            {["breeches", "belts", "shirts", "accessories"]
              .filter((c) => c !== id)
              .map((c) => (
                <Link
                  key={c}
                  to={`/collections/${c}`}
                  className="eyebrow border border-line px-5 py-3 capitalize text-ink transition-colors duration-500 hover:border-forest hover:bg-forest hover:text-oat"
                >
                  {c}
                </Link>
              ))}
          </div>
        </div>
      </div>

      {/* mobile filter sheet */}
      <div
        className={cn(
          "fixed inset-0 z-[76] lg:hidden",
          openFilters ? "" : "pointer-events-none"
        )}
        aria-hidden={!openFilters}
      >
        <div
          onClick={() => setOpenFilters(false)}
          className={cn(
            "absolute inset-0 bg-ink/45 transition-opacity duration-500",
            openFilters ? "opacity-100" : "opacity-0"
          )}
        />
        <div
          className={cn(
            "absolute inset-y-0 left-0 w-[88%] max-w-[380px] overflow-y-auto bg-oat transition-transform duration-[600ms] ease-[cubic-bezier(.22,1,.36,1)]",
            openFilters ? "translate-x-0" : "-translate-x-full"
          )}
        >
          <div className="sticky top-0 flex items-center justify-between border-b border-line bg-oat px-5 py-4">
            <span className="eyebrow text-forest">Filters</span>
            <button onClick={() => setOpenFilters(false)} aria-label="Close filters">
              <X size={20} strokeWidth={1.3} />
            </button>
          </div>
          <div className="px-5 py-6">{filterPanel}</div>
          <div className="sticky bottom-0 border-t border-line bg-oat px-5 py-4">
            <button
              onClick={() => setOpenFilters(false)}
              className="eyebrow w-full bg-forest py-4 text-oat"
            >
              Show {filtered.length} pieces
            </button>
          </div>
        </div>
      </div>

      <PlateReveal className="mx-auto max-w-[1600px] px-5 pb-16 sm:px-8">
        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-line pt-8">
          <p className="max-w-[52ch] text-[14.5px] leading-relaxed text-taupe">
            Product data on this page is a front-end demonstration. Live
            inventory, pricing and variants connect directly from Shopify.
          </p>
          <ArrowLink to="/about">Meet THEO</ArrowLink>
        </div>
      </PlateReveal>
    </>
  );
}
