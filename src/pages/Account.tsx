import { useState } from "react";
import { Link } from "react-router-dom";
import { Check, MapPin, Package, User } from "lucide-react";
import { useShop } from "../lib/store";
import { MaskLines } from "../lib/motion";
import { RailSection, SectionMark } from "../components/Editorial";
import { cn } from "../utils/cn";

export default function Account() {
  const [mode, setMode] = useState<"signin" | "register">("signin");
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [session, setSession] = useState<string | null>(null);
  const { wishlist, cart } = useShop();

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const next: Record<string, string> = {};
    if (mode === "register" && form.name.trim().length < 2)
      next.name = "Please enter your name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(form.email.trim()))
      next.email = "Please enter a valid email address.";
    if (form.password.length < 6)
      next.password = "Password must be at least 6 characters.";
    setErrors(next);
    if (Object.keys(next).length === 0)
      setSession(form.email.trim().split("@")[0]);
  };

  const input = (k: "name" | "email" | "password", label: string, type: string) => (
    <div>
      <label htmlFor={k} className="eyebrow text-taupe">
        {label}
      </label>
      <input
        id={k}
        type={type}
        value={form[k]}
        autoComplete={k === "password" ? "current-password" : "on"}
        onChange={(e) => {
          setForm((f) => ({ ...f, [k]: e.target.value }));
          setErrors((x) => ({ ...x, [k]: "" }));
        }}
        className={cn(
          "w-full border-b bg-transparent py-3 text-[15px] outline-none",
          errors[k] ? "border-[#9B4A3F]" : "border-ink/25 focus:border-forest"
        )}
      />
      {errors[k] && <p className="mt-1.5 text-[12.5px] text-[#9B4A3F]">{errors[k]}</p>}
    </div>
  );

  return (
    <>
      <section className="mx-auto max-w-[1600px] px-5 pb-4 pt-16 sm:px-8 md:pt-24">
        <SectionMark n="27" label="Customer account" />
        <MaskLines
          lines={["WELCOME TO THEO."]}
          delay={0.06}
          className="display mt-6 text-[clamp(2.2rem,6vw,5rem)] text-ink"
        />
        <p className="mt-5 max-w-[56ch] text-[15.5px] leading-[1.8] text-ink/75">
          Account areas, order history and saved addresses are demonstration
          interfaces — they connect to Shopify Customer Accounts at launch.
        </p>
      </section>

      <RailSection folio="27" title="Account" className="py-12 md:py-20">
        {!session ? (
          <div className="grid grid-cols-12 gap-10">
            <div className="col-span-12 lg:col-span-5">
              <div className="flex gap-8 border-b border-line">
                {(
                  [
                    ["signin", "Sign in"],
                    ["register", "Create account"],
                  ] as const
                ).map(([id, label]) => (
                  <button
                    key={id}
                    onClick={() => {
                      setMode(id);
                      setErrors({});
                    }}
                    className={cn(
                      "eyebrow relative -mb-px border-b-2 pb-3 transition-colors",
                      mode === id
                        ? "border-forest text-forest"
                        : "border-transparent text-taupe hover:text-ink"
                    )}
                  >
                    {label}
                  </button>
                ))}
              </div>

              <form onSubmit={submit} noValidate className="mt-8 space-y-6">
                {mode === "register" && input("name", "Full name", "text")}
                {input("email", "Email address", "email")}
                {input("password", "Password", "password")}
                <button
                  type="submit"
                  className="eyebrow w-full bg-forest px-8 py-4 text-oat transition-colors duration-500 hover:bg-ink"
                >
                  {mode === "signin" ? "Sign in" : "Create account"}
                </button>
                <p className="text-[12.5px] leading-relaxed text-taupe">
                  Demonstration only — credentials are never sent anywhere and
                  no account is created.
                </p>
              </form>
            </div>

            <div className="col-span-12 lg:col-span-5 lg:col-start-8">
              <div className="border border-line bg-ivory p-7">
                <p className="eyebrow text-taupe">Why create an account?</p>
                <ul className="mt-5 space-y-4">
                  {[
                    ["Faster checkout", "Saved addresses and details at Shopify checkout"],
                    ["Order history", "Track and re-order in a single place"],
                    ["Wishlist", "Keep your saved pieces across devices"],
                    ["Early access", "New collections before they go wide"],
                  ].map(([t, d], i) => (
                    <li key={t} className="flex gap-4">
                      <span className="eyebrow tabular pt-1 text-forest">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <div>
                        <p className="font-display text-[20px] leading-tight text-ink">
                          {t}
                        </p>
                        <p className="mt-1 text-[13.5px] text-ink/70">{d}</p>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-12 gap-8">
            <div className="col-span-12 lg:col-span-3">
              <nav className="border-t border-line">
                {[
                  ["Account information", User],
                  ["Order history", Package],
                  ["Saved addresses", MapPin],
                ].map(([label, Icon], i) => (
                  <button
                    key={label as string}
                    className={cn(
                      "flex w-full items-center gap-3 border-b border-line py-4 text-left text-[14.5px]",
                      i === 0 ? "text-forest" : "text-ink/75 hover:text-forest"
                    )}
                  >
                    {(() => {
                      const I = Icon as typeof User;
                      return <I size={15} strokeWidth={1.4} />;
                    })()}
                    {label as string}
                  </button>
                ))}
              </nav>
              <button
                onClick={() => setSession(null)}
                className="eyebrow mt-6 border-b border-forest pb-1 text-forest"
              >
                Sign out
              </button>
            </div>

            <div className="col-span-12 lg:col-span-8 lg:col-start-5">
              <div className="flex items-center gap-3 border-b border-line pb-5">
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-forest text-oat">
                  <Check size={15} strokeWidth={2} />
                </span>
                <div>
                  <p className="font-display text-[24px] leading-none text-ink">
                    Hello, {session}
                  </p>
                  <p className="eyebrow mt-1.5 text-taupe">
                    Demonstration session — not a real account
                  </p>
                </div>
              </div>

              <div className="mt-8 grid gap-6 sm:grid-cols-3">
                {[
                  ["Saved items", String(wishlist.length)],
                  ["Items in bag", String(cart.length)],
                  ["Orders", "0"],
                ].map(([k, v]) => (
                  <div key={k} className="border border-line bg-ivory p-5">
                    <p className="font-display text-[38px] leading-none text-forest">
                      {v}
                    </p>
                    <p className="eyebrow mt-2.5 text-taupe">{k}</p>
                  </div>
                ))}
              </div>

              <div className="mt-8 border border-line bg-ivory p-7">
                <p className="eyebrow text-taupe">Order history</p>
                <div className="mt-5 py-8 text-center">
                  <Package size={26} strokeWidth={1} className="mx-auto text-taupe" />
                  <p className="mt-4 font-display text-[24px] text-ink">
                    No orders yet.
                  </p>
                  <p className="mx-auto mt-2 max-w-[42ch] text-[14px] text-taupe">
                    Order history is populated from Shopify once customer
                    accounts are connected.
                  </p>
                  <Link
                    to="/collections/breeches"
                    className="eyebrow mt-6 inline-block border border-forest px-6 py-3.5 text-forest hover:bg-forest hover:text-oat"
                  >
                    Start shopping
                  </Link>
                </div>
              </div>

              <div className="mt-6 border border-line bg-ivory p-7">
                <p className="eyebrow text-taupe">Saved addresses</p>
                <div className="mt-5 py-6 text-center">
                  <MapPin size={24} strokeWidth={1} className="mx-auto text-taupe" />
                  <p className="mt-4 text-[14.5px] text-taupe">
                    No saved addresses — added at Shopify checkout.
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}
      </RailSection>
    </>
  );
}
