import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

const InstagramGlyph = ({ size = 15 }: { size?: number }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={1.5}
    aria-hidden="true"
  >
    <rect x="3" y="3" width="18" height="18" rx="5" />
    <circle cx="12" cy="12" r="4" />
    <circle cx="17.4" cy="6.6" r="1" fill="currentColor" stroke="none" />
  </svg>
);
import { CONTACT, SEASONAL } from "../lib/data";
import { Wordmark } from "./ui";
import { cn } from "../utils/cn";

const COLUMNS: { title: string; links: [string, string][] }[] = [
  {
    title: "Shop",
    links: [
      ["Breeches", "/collections/breeches"],
      ["Belts", "/collections/belts"],
      ["Shirts", "/collections/shirts"],
      ["Accessories", "/collections/accessories"],
      ["Gift Cards", "/gift-cards"],
    ],
  },
  {
    title: "Discover",
    links: [
      ["About THEO", "/about"],
      ["Lookbook", "/lookbook"],
      ["THEO Vibe", "/theo-vibe"],
      ["Retailers", "/retailers"],
    ],
  },
  {
    title: "Customer care",
    links: [
      ["Contact Us", "/contact"],
      ["Shipping Information", "/shipping"],
      ["Returns & Exchanges", "/returns"],
      ["Satisfaction Guarantee", "/guarantee"],
      ["FAQs", "/faqs"],
    ],
  },
];

export default function Footer({ hideNewsletter = false }: { hideNewsletter?: boolean }) {
  const [email, setEmail] = useState("");
  const [state, setState] = useState<"idle" | "ok" | "err">("idle");

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim())) {
      setState("err");
      return;
    }
    setState("ok");
    setEmail("");
  };

  return (
    <footer className="border-t border-line bg-oat">
      <div className="mx-auto max-w-[1600px] px-5 sm:px-8">
        {/* newsletter */}
        <div
          className={`grid gap-8 border-b border-line py-14 lg:grid-cols-12 lg:py-20 ${
            hideNewsletter ? "hidden" : ""
          }`}
        >
          <div className="lg:col-span-5">
            <p className="eyebrow text-taupe">Newsletter</p>
            <h2 className="mt-3 font-display text-[34px] leading-[1.02] text-ink md:text-[46px]">
              A little more THEO
              <br />
              in your inbox.
            </h2>
          </div>
          <div className="lg:col-span-4 lg:col-start-7">
            <p className="max-w-md text-[14.5px] leading-relaxed text-ink/75">
              Be the first to discover new collections, exclusive updates, and
              everything happening in the world of THEO.
            </p>
            <form onSubmit={submit} noValidate className="mt-6">
              <div className="flex items-center gap-3 border-b border-ink/30 pb-2.5 focus-within:border-forest">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    setState("idle");
                  }}
                  placeholder="Email address"
                  aria-label="Email address"
                  className="w-full bg-transparent text-[15px] outline-none placeholder:text-taupe"
                />
                <button
                  type="submit"
                  aria-label="Subscribe"
                  className="text-forest transition-transform duration-500 hover:translate-x-1"
                >
                  <ArrowRight size={18} strokeWidth={1.4} />
                </button>
              </div>
              <div className="mt-2.5 min-h-[20px]">
                {state === "err" && (
                  <p className="text-[12.5px] text-[#9B4A3F]">
                    Please enter a valid email address.
                  </p>
                )}
                {state === "ok" && (
                  <p className="text-[12.5px] text-forest">
                    Thank you — you’re on the list.
                  </p>
                )}
              </div>
            </form>
          </div>
        </div>

        {/* link columns */}
        <div className="grid gap-10 border-b border-line py-14 sm:grid-cols-2 lg:grid-cols-12 lg:py-16">
          <div className="lg:col-span-3">
            <Link to="/" aria-label="THEO Equestrian">
              <Wordmark className="w-[150px] text-forest" />
            </Link>
            <p className="mt-5 max-w-[260px] text-[13.5px] leading-relaxed text-taupe">
              Performance-driven equestrian apparel, thoughtfully designed for
              riders who believe confidence belongs in and out of the saddle.
            </p>
            <a
              href={CONTACT.instagram}
              target="_blank"
              rel="noreferrer"
              className="eyebrow mt-6 inline-flex items-center gap-2 text-forest"
            >
              <InstagramGlyph /> @theoequestrian
            </a>
          </div>

          {COLUMNS.map((col) => (
            <div key={col.title} className="lg:col-span-2">
              <p className="eyebrow text-taupe">{col.title}</p>
              <ul className="mt-4 space-y-2.5">
                {col.links.map(([label, to]) => (
                  <li key={label}>
                    <Link
                      to={to}
                      className="ul-link text-[13.5px] text-ink/85 hover:text-forest"
                    >
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div className="lg:col-span-3">
            <p className="eyebrow text-taupe">Contact information</p>
            <ul className="mt-4 space-y-2.5 text-[13.5px] text-ink/85">
              <li>
                <a href={`mailto:${CONTACT.email}`} className="ul-link hover:text-forest">
                  {CONTACT.email}
                </a>
              </li>
              <li>
                <a href="tel:4702229453" className="ul-link tabular hover:text-forest">
                  {CONTACT.phone}
                </a>
              </li>
              <li className="pt-2 leading-relaxed text-taupe">
                {CONTACT.address.map((line) => (
                  <span key={line} className="block">
                    {line}
                  </span>
                ))}
              </li>
            </ul>

            <p className="eyebrow mt-7 text-taupe">Seasonal locations</p>
            <ul className="mt-3 space-y-3">
              {SEASONAL.map((s) => (
                <li key={s.place} className="text-[13px] leading-snug text-ink/80">
                  <span className="block font-medium text-ink">{s.place}</span>
                  {s.dates}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* legal */}
        <div className="flex flex-col gap-4 py-7 md:flex-row md:items-center md:justify-between">
          <p className="eyebrow text-taupe">
            © {new Date().getFullYear()} THEO Equestrian — All rights reserved
          </p>
          <nav className="flex flex-wrap gap-x-6 gap-y-2">
            {[
              ["Privacy Policy", "/privacy"],
              ["Terms of Service", "/terms"],
              ["Intellectual Property", "/ip"],
              ["Account", "/account"],
            ].map(([label, to]) => (
              <Link
                key={label}
                to={to}
                className={cn(
                  "eyebrow text-taupe transition-colors hover:text-forest"
                )}
              >
                {label}
              </Link>
            ))}
          </nav>
        </div>
      </div>
    </footer>
  );
}
