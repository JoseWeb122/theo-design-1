import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Check, Heart, Minus, Plus, ShoppingBag, X } from "lucide-react";
import { money, useShop } from "../lib/store";
import { Btn, Img } from "./ui";
import { cn } from "../utils/cn";

/* ------------------------------------------------------------------ */
/* slide-out bag                                                       */
/* ------------------------------------------------------------------ */
export function BagDrawer() {
  const {
    cart,
    bagOpen,
    setBagOpen,
    removeLine,
    setQty,
    subtotal,
    count,
    clearCart,
  } = useShop();
  const navigate = useNavigate();

  useEffect(() => {
    if (!bagOpen) return;
    const lenis = (window as unknown as { __lenis?: { stop: () => void; start: () => void } })
      .__lenis;
    lenis?.stop();
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setBagOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      lenis?.start();
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [bagOpen, setBagOpen]);

  return (
    <div
      className={cn(
        "fixed inset-0 z-[75]",
        bagOpen ? "" : "pointer-events-none"
      )}
      aria-hidden={!bagOpen}
    >
      <div
        onClick={() => setBagOpen(false)}
        className={cn(
          "absolute inset-0 bg-ink/45 transition-opacity duration-500",
          bagOpen ? "opacity-100" : "opacity-0"
        )}
      />
      <aside
        className={cn(
          "absolute right-0 top-0 flex h-full w-full max-w-[440px] flex-col bg-ivory transition-transform duration-[650ms] ease-[cubic-bezier(.22,1,.36,1)]",
          bagOpen ? "translate-x-0" : "translate-x-full"
        )}
        role="dialog"
        aria-label="Shopping bag"
      >
        <header className="flex items-center justify-between border-b border-line px-6 py-5">
          <div>
            <p className="eyebrow text-taupe">Your bag</p>
            <p className="font-display text-[24px] leading-none text-ink">
              {count} {count === 1 ? "item" : "items"}
            </p>
          </div>
          <button
            onClick={() => setBagOpen(false)}
            aria-label="Close bag"
            className="p-1 text-ink transition-colors hover:text-forest"
          >
            <X size={20} strokeWidth={1.3} />
          </button>
        </header>

        {cart.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center px-8 text-center">
            <ShoppingBag size={30} strokeWidth={1} className="text-taupe" />
            <p className="mt-5 font-display text-[24px] leading-tight text-ink">
              Your bag is empty.
            </p>
            <p className="mt-2 text-[14px] leading-relaxed text-taupe">
              Everything worth riding in is one click away.
            </p>
            <Btn
              variant="outline"
              className="mt-7"
              onClick={() => {
                setBagOpen(false);
                navigate("/collections/breeches");
              }}
            >
              Explore the collection
            </Btn>
          </div>
        ) : (
          <>
            <div className="flex-1 overflow-y-auto px-6">
              {cart.map((l) => (
                <div key={l.key} className="flex gap-4 border-b border-line py-5">
                  <Link
                    to={`/products/${l.handle}`}
                    onClick={() => setBagOpen(false)}
                    className="h-[112px] w-[84px] shrink-0 overflow-hidden bg-oat"
                  >
                    <Img
                      src={l.image}
                      fallback={l.fallback}
                      alt={l.title}
                      className="h-full w-full object-cover"
                    />
                  </Link>
                  <div className="flex min-w-0 flex-1 flex-col">
                    <div className="flex items-start justify-between gap-3">
                      <Link
                        to={`/products/${l.handle}`}
                        onClick={() => setBagOpen(false)}
                        className="font-display text-[16px] leading-tight text-ink hover:text-forest"
                      >
                        {l.title}
                      </Link>
                      <button
                        onClick={() => removeLine(l.key)}
                        aria-label={`Remove ${l.title}`}
                        className="mt-1 shrink-0 text-taupe transition-colors hover:text-forest"
                      >
                        <X size={14} strokeWidth={1.4} />
                      </button>
                    </div>
                    <p className="eyebrow mt-1.5 text-[9.5px] text-taupe">
                      {l.color}
                      {l.size ? ` · Size ${l.size}` : ""}
                    </p>
                    <div className="mt-auto flex items-center justify-between pt-3">
                      <div className="flex items-center border border-line">
                        <button
                          onClick={() => setQty(l.key, l.qty - 1)}
                          aria-label="Decrease quantity"
                          className="px-2.5 py-1.5 text-ink hover:text-forest"
                        >
                          <Minus size={12} strokeWidth={1.6} />
                        </button>
                        <span className="tabular w-7 text-center text-[13px]">
                          {l.qty}
                        </span>
                        <button
                          onClick={() => setQty(l.key, l.qty + 1)}
                          aria-label="Increase quantity"
                          className="px-2.5 py-1.5 text-ink hover:text-forest"
                        >
                          <Plus size={12} strokeWidth={1.6} />
                        </button>
                      </div>
                      <p className="eyebrow tabular text-ink">
                        {money(l.price * l.qty)}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
              <button
                onClick={clearCart}
                className="eyebrow my-5 text-taupe underline underline-offset-4 hover:text-forest"
              >
                Empty bag
              </button>
            </div>

            <footer className="border-t border-line px-6 py-5">
              <div className="flex items-baseline justify-between">
                <span className="eyebrow text-taupe">Subtotal</span>
                <span className="font-display tabular text-[26px] text-ink">
                  {money(subtotal)}
                </span>
              </div>
              <p className="mt-1.5 text-[12px] text-taupe">
                Shipping and taxes calculated at checkout.
              </p>
              <Btn
                variant="solid"
                className="mt-4 w-full"
                onClick={() => {
                  setBagOpen(false);
                  navigate("/checkout");
                }}
              >
                Proceed to checkout
              </Btn>
              <button
                onClick={() => setBagOpen(false)}
                className="eyebrow mt-3 w-full border-b border-transparent pb-1 text-forest hover:border-forest"
              >
                Continue shopping
              </button>
            </footer>
          </>
        )}
      </aside>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* quick view                                                          */
/* ------------------------------------------------------------------ */
export function QuickView() {
  const { quickView, setQuickView, addToBag, toggleWish, isWished } = useShop();
  const [size, setSize] = useState<string | undefined>(undefined);
  const [color, setColor] = useState(0);
  const p = quickView;

  useEffect(() => {
    setSize(undefined);
    setColor(0);
  }, [p?.id]);

  useEffect(() => {
    if (!p) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setQuickView(null);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [p, setQuickView]);

  if (!p) return null;
  const needsSize = !!p.sizes?.length;
  const wished = isWished(p.id);

  return (
    <div className="fixed inset-0 z-[78] flex items-end justify-center sm:items-center">
      <div
        className="absolute inset-0 bg-ink/50"
        onClick={() => setQuickView(null)}
      />
      <div className="relative max-h-[92vh] w-full max-w-[940px] overflow-y-auto bg-ivory">
        <button
          onClick={() => setQuickView(null)}
          aria-label="Close quick view"
          className="absolute right-3 top-3 z-10 flex h-9 w-9 items-center justify-center bg-oat/90 text-ink hover:bg-forest hover:text-oat"
        >
          <X size={16} strokeWidth={1.4} />
        </button>
        <div className="grid sm:grid-cols-2">
          <div
            className="relative isolate aspect-[4/5] sm:aspect-auto sm:min-h-[440px]"
            style={{
              backgroundColor:
                p.treatment === "plate" ? p.colors[0].hex : "#F3F0E7",
            }}
          >
            <Img
              src={p.image}
              fallback={p.fallback}
              alt={p.title}
              className={cn(
                "absolute inset-0 h-full w-full object-cover",
                p.treatment === "plate" && "mix-blend-multiply grayscale brightness-150"
              )}
            />
          </div>
          <div className="flex flex-col p-6 sm:p-8">
            <p className="eyebrow text-taupe">{p.category}</p>
            <h2 className="mt-2 font-display text-[27px] leading-[1.1] text-ink">
              {p.title}
            </h2>
            <p className="tabular mt-3 font-display text-[24px] text-forest">
              {money(p.price)}
            </p>
            <p className="mt-4 text-[14px] leading-relaxed text-ink/75">
              {p.description}
            </p>

            <div className="mt-5">
              <p className="eyebrow text-taupe">Colour — {p.colors[color].name}</p>
              <div className="mt-2 flex gap-2">
                {p.colors.map((c, i) => (
                  <button
                    key={c.name}
                    onClick={() => setColor(i)}
                    aria-label={c.name}
                    className={cn(
                      "h-6 w-6 rounded-full border-2 transition-all",
                      i === color ? "border-forest" : "border-transparent"
                    )}
                    style={{
                      backgroundColor: c.hex,
                      boxShadow: "inset 0 0 0 1px rgba(41,44,39,.18)",
                    }}
                  />
                ))}
              </div>
            </div>

            {needsSize && (
              <div className="mt-4">
                <p className="eyebrow text-taupe">Size</p>
                <div className="mt-2 flex flex-wrap gap-2">
                  {p.sizes!.map((s) => (
                    <button
                      key={s}
                      onClick={() => setSize(s)}
                      className={cn(
                        "min-w-[46px] border px-3 py-2 text-[13px] transition-colors",
                        size === s
                          ? "border-forest bg-forest text-oat"
                          : "border-line text-ink hover:border-forest"
                      )}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>
            )}

            <div className="mt-6 flex items-center gap-3">
              <Btn
                variant="solid"
                className="flex-1"
                onClick={() => {
                  addToBag(p, p.colors[color].name, needsSize ? size : undefined);
                  setQuickView(null);
                }}
                disabled={needsSize && !size}
              >
                {needsSize && !size ? "Select a size" : "Add to bag"}
              </Btn>
              <button
                onClick={() => toggleWish(p.id)}
                aria-label="Toggle wishlist"
                className={cn(
                  "flex h-[50px] w-[50px] items-center justify-center border transition-colors",
                  wished
                    ? "border-forest bg-forest text-oat"
                    : "border-line text-ink hover:border-forest"
                )}
              >
                <Heart size={17} strokeWidth={1.4} fill={wished ? "currentColor" : "none"} />
              </button>
            </div>

            <Link
              to={`/products/${p.handle}`}
              onClick={() => setQuickView(null)}
              className="eyebrow mt-4 border-b border-forest/40 pb-1 self-start text-forest hover:border-forest"
            >
              View full details
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* toast                                                               */
/* ------------------------------------------------------------------ */
export function Toast() {
  const { toast } = useShop();
  return (
    <div
      className={cn(
        "pointer-events-none fixed bottom-5 left-1/2 z-[80] -translate-x-1/2 transition-all duration-500 ease-[cubic-bezier(.22,1,.36,1)]",
        toast ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
      )}
      role="status"
      aria-live="polite"
    >
      <span className="eyebrow flex items-center gap-2.5 bg-forest px-5 py-3.5 text-oat shadow-[0_10px_40px_rgba(41,44,39,.18)]">
        <Check size={13} strokeWidth={2} />
        {toast ?? ""}
      </span>
    </div>
  );
}
