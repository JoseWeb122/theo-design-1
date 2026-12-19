import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { AlertTriangle, Lock } from "lucide-react";
import { money, useShop } from "../lib/store";
import { Img } from "../components/ui";
import { RailSection, SectionMark } from "../components/Editorial";
import { MaskLines } from "../lib/motion";
import { cn } from "../utils/cn";

export default function Checkout() {
  const { cart, subtotal, count, clearCart } = useShop();
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [notice, setNotice] = useState<string | null>(null);

  const shipping = 0;
  const total = subtotal + shipping;

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const next: Record<string, string> = {};
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim()))
      next.email = "Enter the email you would like the order sent to.";
    setErrors(next);
    if (Object.keys(next).length === 0) {
      setNotice(
        "This is a demonstration checkout. No order has been placed and no payment was taken — Shopify Checkout connects here at launch."
      );
    }
  };

  return (
    <>
      <section className="mx-auto max-w-[1600px] px-5 pb-2 pt-14 sm:px-8 md:pt-20">
        <SectionMark n="29" label="Checkout" />
        <MaskLines
          lines={["DEMO CHECKOUT."]}
          delay={0.05}
          className="display mt-5 text-[clamp(2rem,5.4vw,4.4rem)] text-ink"
        />
      </section>

      <RailSection folio="29" title="Checkout" className="py-10 md:py-16">
        <div className="mb-9 flex items-start gap-4 border border-[#B08A5A]/50 bg-[#F7F1E4] p-5">
          <AlertTriangle size={18} strokeWidth={1.5} className="mt-0.5 shrink-0 text-[#8A6A3A]" />
          <div>
            <p className="eyebrow text-[#8A6A3A]">Demonstration only</p>
            <p className="mt-2 max-w-[70ch] text-[14.5px] leading-relaxed text-ink/80">
              This front-end build does not process payments and cannot place
              orders. Cart contents are stored locally in your browser. Shopify
              Checkout, inventory and customer accounts connect here at launch.
            </p>
          </div>
        </div>

        {cart.length === 0 ? (
          <div className="border border-line bg-ivory px-6 py-24 text-center">
            <p className="font-display text-[30px] text-ink">Your bag is empty.</p>
            <p className="mx-auto mt-3 max-w-[42ch] text-[15px] text-taupe">
              Add something before heading to checkout.
            </p>
            <Link
              to="/collections/breeches"
              className="eyebrow mt-7 inline-block border border-forest px-7 py-4 text-forest hover:bg-forest hover:text-oat"
            >
              Explore the collection
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-12 gap-10">
            <form onSubmit={submit} noValidate className="col-span-12 lg:col-span-7">
              <div className="border-t border-line pt-6">
                <p className="eyebrow text-taupe">Contact</p>
                <div className="mt-4">
                  <label htmlFor="co-email" className="eyebrow text-ink">
                    Email address
                  </label>
                  <input
                    id="co-email"
                    type="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      setErrors({});
                      setNotice(null);
                    }}
                    placeholder="you@example.com"
                    className={cn(
                      "mt-2 w-full border-b bg-transparent py-3 text-[15px] outline-none",
                      errors.email
                        ? "border-[#9B4A3F]"
                        : "border-ink/25 focus:border-forest"
                    )}
                  />
                  {errors.email && (
                    <p className="mt-1.5 text-[12.5px] text-[#9B4A3F]">
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              <div className="mt-9 border-t border-line pt-6">
                <p className="eyebrow text-taupe">Shipping address</p>
                <div className="mt-4 grid gap-5 sm:grid-cols-2">
                  {[
                    ["First name", "Given name"],
                    ["Last name", "Family name"],
                    ["Address", "Street address"],
                    ["City", "Town or city"],
                  ].map(([label, ph]) => (
                    <div key={label}>
                      <label className="eyebrow text-ink">{label}</label>
                      <input
                        placeholder={ph}
                        className="mt-2 w-full border-b border-ink/25 bg-transparent py-3 text-[15px] outline-none focus:border-forest"
                      />
                    </div>
                  ))}
                  <div>
                    <label className="eyebrow text-ink">State / region</label>
                    <input
                      placeholder="GA"
                      className="mt-2 w-full border-b border-ink/25 bg-transparent py-3 text-[15px] outline-none focus:border-forest"
                    />
                  </div>
                  <div>
                    <label className="eyebrow text-ink">ZIP / postal code</label>
                    <input
                      placeholder="30022"
                      className="mt-2 w-full border-b border-ink/25 bg-transparent py-3 text-[15px] outline-none focus:border-forest"
                    />
                  </div>
                </div>
                <p className="mt-4 text-[12.5px] text-taupe">
                  Address fields are visual only in this demonstration.
                </p>
              </div>

              <div className="mt-9 border-t border-line pt-6">
                <p className="eyebrow text-taupe">Delivery</p>
                <label className="mt-4 flex items-center gap-4 border border-forest bg-ivory p-4">
                  <input type="radio" name="ship" defaultChecked className="accent-[#344B3D]" />
                  <span className="flex-1">
                    <span className="block text-[15px] text-ink">
                      Complimentary standard shipping
                    </span>
                    <span className="block text-[13px] text-taupe">
                      2–5 business days, dispatched from Alpharetta, GA
                    </span>
                  </span>
                  <span className="eyebrow text-forest">Free</span>
                </label>
              </div>

              {notice && (
                <div className="mt-8 border border-forest/30 bg-ivory p-5">
                  <p className="eyebrow text-forest">Checkout paused</p>
                  <p className="mt-2 max-w-[60ch] text-[14.5px] leading-relaxed text-ink/80">
                    {notice}
                  </p>
                  <div className="mt-5 flex flex-wrap gap-3">
                    <button
                      type="button"
                      onClick={() => {
                        clearCart();
                        setNotice(
                          "Cart cleared. Nothing was ordered — this was a demonstration only."
                        );
                      }}
                      className="eyebrow border border-line px-5 py-3 text-ink hover:border-forest hover:text-forest"
                    >
                      Clear demo cart
                    </button>
                    <button
                      type="button"
                      onClick={() => navigate("/collections/breeches")}
                      className="eyebrow bg-forest px-6 py-3 text-oat hover:bg-ink"
                    >
                      Keep shopping
                    </button>
                  </div>
                </div>
              )}

              <button
                type="submit"
                className="eyebrow mt-8 flex w-full items-center justify-center gap-3 bg-forest px-8 py-5 text-oat transition-colors duration-500 hover:bg-ink"
              >
                <Lock size={14} strokeWidth={1.5} />
                Continue to payment (demo)
              </button>
              <p className="mt-3 text-center text-[12.5px] text-taupe">
                No payment details are collected on this page.
              </p>
            </form>

            {/* summary */}
            <aside className="col-span-12 lg:col-span-4 lg:col-start-9">
              <div className="border border-line bg-ivory p-6 lg:sticky lg:top-[110px]">
                <div className="flex items-baseline justify-between border-b border-line pb-4">
                  <span className="eyebrow text-taupe">Order summary</span>
                  <span className="eyebrow tabular text-forest">
                    {count} {count === 1 ? "item" : "items"}
                  </span>
                </div>

                <ul className="max-h-[340px] overflow-y-auto py-2">
                  {cart.map((l) => (
                    <li key={l.key} className="flex gap-4 border-b border-line py-4 last:border-0">
                      <span className="relative h-[86px] w-[64px] shrink-0 overflow-hidden bg-oat">
                        <Img
                          src={l.image}
                          fallback={l.fallback}
                          alt={l.title}
                          className="h-full w-full object-cover"
                        />
                        <span className="tabular absolute right-0 top-0 bg-forest px-1.5 py-0.5 text-[10px] text-oat">
                          {l.qty}
                        </span>
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block font-display text-[15.5px] leading-tight text-ink">
                          {l.title}
                        </span>
                        <span className="eyebrow mt-1.5 block text-[9.5px] text-taupe">
                          {l.color}
                          {l.size ? ` · ${l.size}` : ""}
                        </span>
                      </span>
                      <span className="eyebrow tabular shrink-0 text-ink">
                        {money(l.price * l.qty)}
                      </span>
                    </li>
                  ))}
                </ul>

                <dl className="mt-4 space-y-2.5 border-t border-line pt-4 text-[14px]">
                  <div className="flex justify-between">
                    <dt className="text-taupe">Subtotal</dt>
                    <dd className="tabular text-ink">{money(subtotal)}</dd>
                  </div>
                  <div className="flex justify-between">
                    <dt className="text-taupe">Shipping</dt>
                    <dd className="text-forest">Complimentary</dd>
                  </div>
                  <div className="flex items-baseline justify-between border-t border-line pt-3">
                    <dt className="eyebrow text-ink">Total</dt>
                    <dd className="font-display tabular text-[26px] text-ink">
                      {money(total)}
                    </dd>
                  </div>
                </dl>

                <Link
                  to="/collections/breeches"
                  className="eyebrow mt-5 block border-b border-forest/40 pb-1 text-center text-forest hover:border-forest"
                >
                  Continue shopping
                </Link>
              </div>
            </aside>
          </div>
        )}
      </RailSection>
    </>
  );
}
