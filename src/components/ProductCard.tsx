import { Link } from "react-router-dom";
import { Eye, Heart, Plus } from "lucide-react";
import type { Product } from "../lib/data";
import { money, useShop } from "../lib/store";
import { Img } from "./ui";
import { cn } from "../utils/cn";

export default function ProductCard({
  p,
  offset = false,
  index = 0,
  className,
}: {
  p: Product;
  offset?: boolean;
  index?: number;
  className?: string;
}) {
  const { addToBag, toggleWish, isWished, setQuickView } = useShop();
  const color = p.colors[0];
  const plate = p.treatment === "plate";
  const needsSize = !!p.sizes && p.sizes.length > 0;
  const wished = isWished(p.id);

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (needsSize) setQuickView(p);
    else addToBag(p, color.name, undefined, 1);
  };

  return (
    <article
      className={cn("group relative", offset && "lg:mt-14", className)}
      style={{ animationDelay: `${index * 40}ms` }}
    >
      <Link to={`/products/${p.handle}`} className="block">
        <div
          className="relative isolate aspect-[3/4] overflow-hidden"
          style={{ backgroundColor: plate ? color.hex : "#FAF9F5" }}
        >
          <Img
            src={p.image}
            fallback={p.fallback}
            alt={p.title}
            className={cn(
              "absolute inset-0 h-full w-full object-cover transition-transform duration-[1.2s] ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-[1.05]",
              plate && "mix-blend-multiply grayscale brightness-150"
            )}
          />
          {p.hoverImage && (
            <Img
              src={p.hoverImage}
              fallback={p.fallback}
              alt=""
              className={cn(
                "absolute inset-0 h-full w-full object-cover opacity-0 transition-opacity duration-[900ms] ease-[cubic-bezier(.22,1,.36,1)] group-hover:opacity-100",
                plate && "mix-blend-multiply grayscale brightness-150"
              )}
            />
          )}

          {p.badge && (
            <span className="eyebrow absolute left-0 top-0 bg-forest px-3 py-1.5 text-[9px] text-oat">
              {p.badge}
            </span>
          )}

          <button
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              toggleWish(p.id);
            }}
            aria-label={wished ? "Remove from wishlist" : "Add to wishlist"}
            aria-pressed={wished}
            className="absolute right-2.5 top-2.5 flex h-9 w-9 items-center justify-center bg-oat/85 text-ink transition-colors hover:bg-forest hover:text-oat"
          >
            <Heart
              size={15}
              strokeWidth={1.4}
              fill={wished ? "currentColor" : "none"}
            />
          </button>

          <div className="absolute inset-x-0 bottom-0 translate-y-0 transition-transform duration-500 ease-[cubic-bezier(.22,1,.36,1)] lg:translate-y-full lg:group-hover:translate-y-0">
            <div className="flex bg-oat/92 backdrop-blur-[3px]">
              <button
                onClick={handleQuickAdd}
                className="eyebrow flex flex-1 items-center justify-center gap-2 border-r border-line py-3.5 text-forest transition-colors hover:bg-forest hover:text-oat"
              >
                <Plus size={12} strokeWidth={1.6} />
                {needsSize ? "Select options" : "Quick add"}
              </button>
              <button
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  setQuickView(p);
                }}
                className="eyebrow flex flex-1 items-center justify-center gap-2 py-3.5 text-forest transition-colors hover:bg-forest hover:text-oat"
              >
                <Eye size={12} strokeWidth={1.6} />
                Quick view
              </button>
            </div>
          </div>
        </div>
      </Link>

      <div className="mt-3.5 flex items-start justify-between gap-4">
        <div className="min-w-0">
          <Link to={`/products/${p.handle}`}>
            <h3 className="font-display text-[17px] leading-[1.25] text-ink transition-colors hover:text-forest md:text-[18px]">
              {p.title}
            </h3>
          </Link>
          <div className="mt-2 flex items-center gap-2">
            {p.colors.slice(0, 5).map((c) => (
              <span
                key={c.name}
                title={c.name}
                className="h-2.5 w-2.5 rounded-full border border-ink/15"
                style={{ backgroundColor: c.hex }}
              />
            ))}
            <span className="eyebrow ml-1 truncate text-[9px] text-taupe">
              {color.name}
            </span>
          </div>
        </div>
        <p className="eyebrow tabular shrink-0 pt-1 text-ink">{money(p.price)}</p>
      </div>
    </article>
  );
}
