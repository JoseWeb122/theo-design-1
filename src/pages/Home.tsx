import { useRef, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowDown, Check } from "lucide-react";
import {
  COLLECTIONS,
  LOOKBOOK,
  SPONSORSHIPS,
  VIBE_POSTS,
  featured,
} from "../lib/data";
import { useShop } from "../lib/store";

const Instagram = ({ size = 15 }: { size?: number }) => (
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
import {
  MaskLines,
  Parallax,
  PlateReveal,
  Reveal,
  scrollToEl,
  useHorizontalRail,
} from "../lib/motion";
import { RailSection, SectionMark } from "../components/Editorial";
import ProductCard from "../components/ProductCard";
import { ArrowLink, Img } from "../components/ui";
import { cn } from "../utils/cn";

/* ================================================================== */
/* A — cinematic hero                                                  */
/* ================================================================== */
function Hero() {
  const { setSearchOpen } = useShop();
  return (
    <section className="relative -mt-[100px] h-[100svh] min-h-[600px] w-full overflow-hidden bg-ink md:-mt-[116px]">
      <PlateReveal delay={0.3} className="absolute inset-0">
        <div className="absolute inset-0">
          <Parallax amount={6}>
            <Img
              src="images/hero.jpg"
              alt="Dressage rider on a dark bay warmblood in an outdoor arena"
              loading="eager"
              className="h-full w-full object-cover object-[64%_center] sm:object-center"
            />
          </Parallax>
        </div>
      </PlateReveal>
      <div className="absolute inset-0 bg-gradient-to-r from-[#292C27]/72 via-[#292C27]/24 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-[#292C27]/80 via-[#292C27]/20 to-transparent" />

      {/* folio rail */}
      <div className="absolute bottom-0 left-0 top-0 hidden w-16 items-end justify-center pb-10 lg:flex">
        <div className="flex flex-col items-center gap-4">
          <span className="eyebrow tabular text-oat/85">01</span>
          <span className="h-20 w-px bg-oat/35" />
          <span
            className="eyebrow whitespace-nowrap text-oat/70"
            style={{ writingMode: "vertical-rl", transform: "rotate(180deg)" }}
          >
            The Art of Riding
          </span>
        </div>
      </div>

      <div className="relative z-10 flex h-full flex-col justify-end px-5 pb-14 sm:px-8 lg:pb-20 lg:pl-28">
        <div className="max-w-[900px]">
          <MaskLines
            lines={["THE ART OF RIDING.", "THE STYLE OF THEO."]}
            delay={0.8}
            className="display text-oat text-[clamp(2.5rem,8.4vw,7rem)]"
            lineClassName="block"
          />
          <div className="mt-6 h-px w-full max-w-[520px] bg-oat/30" />
          <Reveal delay={1.15} y={18}>
            <p className="mt-6 max-w-[540px] text-[15px] leading-relaxed text-oat/85 sm:text-[16.5px]">
              Performance-driven equestrian apparel, thoughtfully designed for
              riders who believe confidence belongs in and out of the saddle.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3 sm:gap-4">
              <Link to="/collections/breeches" className="eyebrow border border-oat/70 bg-oat px-6 py-4 text-ink transition-colors duration-500 hover:bg-forest hover:border-forest hover:text-oat sm:px-8">
                Explore the collection
              </Link>
              <Link to="/about" className="eyebrow border border-oat/55 px-6 py-4 text-oat transition-colors duration-500 hover:bg-oat hover:text-ink sm:px-8">
                Discover the THEO story
              </Link>
              <button
                onClick={() => setSearchOpen(true)}
                className="eyebrow ml-1 hidden text-oat/80 underline underline-offset-4 transition-colors hover:text-oat sm:block"
              >
                Search
              </button>
            </div>
          </Reveal>
        </div>

        <button
          onClick={() => scrollToEl("#intro")}
          aria-label="Scroll to introduction"
          className="absolute bottom-8 right-6 hidden flex-col items-center gap-2 text-oat/70 transition-colors hover:text-oat lg:flex"
        >
          <span className="eyebrow" style={{ writingMode: "vertical-rl" }}>
            Scroll
          </span>
          <ArrowDown size={14} strokeWidth={1.3} className="animate-bounce" />
        </button>
      </div>
    </section>
  );
}

/* ================================================================== */
/* B — brand introduction                                              */
/* ================================================================== */
function Intro() {
  return (
    <RailSection folio="02" title="A way of life" id="intro" className="py-20 md:py-28">
      <div className="grid grid-cols-12 items-start gap-6 lg:gap-10">
        <div className="col-span-12 lg:col-span-5">
          <SectionMark n="02" label="Introduction" />
          <MaskLines
            lines={[
              "MORE THAN RIDING",
              "APPAREL.",
              "A WAY OF LIFE.",
            ]}
            className="display mt-6 text-[clamp(2rem,4.6vw,3.9rem)] text-ink"
          />
          <Reveal delay={0.15}>
            <p className="mt-7 max-w-[46ch] text-[15.5px] leading-[1.85] text-ink/80">
              At THEO Equestrian, we believe riding apparel should feel as
              exceptional as it looks. Created by dressage rider Sydney Lee, our
              collections bring together performance, comfort, and effortless
              style for riders who expect more from what they wear.
            </p>
            <div className="mt-8 flex flex-wrap gap-x-10 gap-y-4 border-t border-line pt-6">
              {[
                ["2023", "Founded by Sydney Lee"],
                ["Pro-Form", "Technical breech fabric"],
                ["8", "Breech colourways"],
              ].map(([k, v]) => (
                <div key={k}>
                  <p className="font-display text-[30px] leading-none text-forest">
                    {k}
                  </p>
                  <p className="eyebrow mt-2 text-taupe">{v}</p>
                </div>
              ))}
            </div>
            <div className="mt-8">
              <ArrowLink to="/about">Read the THEO story</ArrowLink>
            </div>
          </Reveal>
        </div>

        <div className="col-span-12 lg:col-span-6 lg:col-start-7">
          <PlateReveal className="relative aspect-[4/5] overflow-hidden bg-ivory sm:aspect-[5/6]">
            <div className="absolute inset-0">
              <Parallax amount={4}>
                <Img
                  src="images/stable.jpg"
                  alt="Whitewashed stable yard at dawn"
                  className="h-full w-full object-cover"
                />
              </Parallax>
            </div>
          </PlateReveal>
          <div className="mt-3 flex items-baseline justify-between border-t border-line pt-3">
            <span className="eyebrow text-taupe">Plate 02 — Alpharetta, Georgia</span>
            <span className="eyebrow tabular text-taupe">Home base</span>
          </div>
        </div>
      </div>
    </RailSection>
  );
}

/* ================================================================== */
/* C — shop by collection                                              */
/* ================================================================== */
function Collections() {
  return (
    <RailSection folio="03" title="Collections" className="py-16 md:py-24" tone="ivory">
      <div className="flex flex-wrap items-end justify-between gap-5">
        <div>
          <SectionMark n="03" label="Shop by collection" />
          <h2 className="display mt-5 text-[clamp(2rem,4.4vw,3.6rem)] text-ink">
            Four ways to wear THEO.
          </h2>
        </div>
        <p className="max-w-[38ch] text-[14.5px] leading-relaxed text-ink/70">
          Performance compression breeches, signature belts, riding tops and the
          pieces that finish the look — built as one wardrobe.
        </p>
      </div>

      <div className="mt-12 grid grid-cols-1 gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
        {COLLECTIONS.map((c, i) => (
          <Reveal
            key={c.id}
            delay={i * 0.08}
            y={34}
            className={cn(i % 2 === 1 && "lg:mt-16")}
          >
            <Link to={c.path} className="group block">
              <div className="relative aspect-[3/4] overflow-hidden bg-oat">
                <Img
                  src={c.plate}
                  fallback={c.fallback}
                  alt={c.name}
                  className="h-full w-full object-cover transition-transform duration-[1.3s] ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-[1.07]"
                />
                <div className="absolute inset-0 bg-forest/0 transition-colors duration-700 group-hover:bg-forest/18" />
                <span className="eyebrow absolute left-0 top-0 bg-oat px-3 py-2 text-forest">
                  {c.folio}
                </span>
                <span className="eyebrow absolute bottom-0 right-0 translate-y-0 bg-forest px-4 py-3 text-oat transition-transform duration-500 ease-[cubic-bezier(.22,1,.36,1)] lg:translate-y-full lg:group-hover:translate-y-0">
                  Shop {c.name} →
                </span>
              </div>
              <h3 className="mt-4 font-display text-[26px] leading-none text-ink transition-colors group-hover:text-forest">
                {c.name}
              </h3>
              <p className="mt-2 text-[13.5px] leading-relaxed text-ink/70">
                {c.blurb}
              </p>
            </Link>
          </Reveal>
        ))}
      </div>
    </RailSection>
  );
}

/* ================================================================== */
/* D — featured bestsellers                                            */
/* ================================================================== */
function Favorites() {
  const items = featured();
  return (
    <RailSection folio="04" title="THEO Favorites" className="py-20 md:py-28">
      <div className="flex flex-wrap items-end justify-between gap-6 border-b border-line pb-7">
        <div>
          <SectionMark n="04" label="Featured" />
          <h2 className="display mt-5 text-[clamp(2.2rem,5.2vw,4.4rem)] text-ink">
            THEO FAVORITES
          </h2>
        </div>
        <ArrowLink to="/collections/breeches">Shop all breeches</ArrowLink>
      </div>

      <div className="mt-10 grid grid-cols-2 gap-x-4 gap-y-12 md:grid-cols-3 md:gap-x-6 lg:grid-cols-4">
        {items.map((p, i) => (
          <Reveal key={p.id} delay={(i % 4) * 0.07} y={30}>
            <ProductCard p={p} offset={i % 2 === 1} />
          </Reveal>
        ))}
      </div>

      <div className="mt-14 flex flex-wrap gap-3 border-t border-line pt-8">
        {COLLECTIONS.map((c) => (
          <Link
            key={c.id}
            to={c.path}
            className="eyebrow border border-line px-5 py-3 text-ink transition-colors duration-500 hover:border-forest hover:bg-forest hover:text-oat"
          >
            {c.name}
          </Link>
        ))}
      </div>
    </RailSection>
  );
}

/* ================================================================== */
/* E — performance meets elegance                                      */
/* ================================================================== */
const FEATURES = [
  {
    n: "01",
    title: "FOUR-WAY STRETCH",
    copy: "Fabric that moves in every direction of the ride — no binding at the knee, no fighting the saddle.",
  },
  {
    n: "02",
    title: "COMFORTABLE COMPRESSION",
    copy: "A sculpting, supportive hold that stays comfortable from the first ride at sunrise to the last class of the day.",
  },
  {
    n: "03",
    title: "BREATHABLE PERFORMANCE",
    copy: "Moisture-wicking and breathable, so long days in the saddle stay dry, cool and polished.",
  },
];

function Performance() {
  return (
    <RailSection folio="05" title="Pro-Form" className="py-20 md:py-28" tone="ivory">
      <div className="grid grid-cols-12 gap-6 lg:gap-10">
        <div className="col-span-12 lg:col-span-6">
          <PlateReveal className="relative aspect-[4/5] overflow-hidden bg-oat">
            <div className="absolute inset-0">
              <Parallax amount={5}>
                <Img
                  src="images/performance.jpg"
                  alt="Close detail of four-way stretch technical fabric"
                  className="h-full w-full object-cover"
                />
              </Parallax>
            </div>
          </PlateReveal>
          <p className="eyebrow mt-3 border-t border-line pt-3 text-taupe">
            Plate 05 — Pro-Form technical fabric, four-way stretch
          </p>
        </div>

        <div className="col-span-12 lg:col-span-5 lg:col-start-8">
          <SectionMark n="05" label="Performance meets elegance" />
          <MaskLines
            lines={["RIDE WITH", "CONFIDENCE.", "MOVE WITH FREEDOM."]}
            className="display mt-6 text-[clamp(2rem,4.4vw,3.6rem)] text-ink"
          />
          <Reveal delay={0.12}>
            <p className="mt-6 max-w-[46ch] text-[15.5px] leading-[1.85] text-ink/80">
              Designed with innovative technical fabric, THEO breeches combine
              compression, four-way stretch, breathability, and moisture-wicking
              comfort to support riders through every ride.
            </p>
          </Reveal>

          <div className="mt-9">
            {FEATURES.map((f, i) => (
              <Reveal key={f.n} delay={i * 0.09} y={22}>
                <div className="grid grid-cols-[auto_1fr] gap-x-5 border-t border-line py-6">
                  <span className="eyebrow tabular pt-1.5 text-forest">{f.n}</span>
                  <div>
                    <h3 className="eyebrow text-[12px] text-ink">{f.title}</h3>
                    <p className="mt-2.5 text-[14.5px] leading-relaxed text-ink/70">
                      {f.copy}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
            <div className="border-t border-line pt-7">
              <ArrowLink to="/collections/breeches">
                Shop the Pro-Form collection
              </ArrowLink>
            </div>
          </div>
        </div>
      </div>
    </RailSection>
  );
}

/* ================================================================== */
/* F — lookbook horizontal rail                                        */
/* ================================================================== */
function LookbookRail() {
  const rail = useRef<HTMLDivElement>(null);
  useHorizontalRail(rail);

  return (
    <section className="relative overflow-hidden bg-oat py-20 md:py-24">
      <div className="mx-auto max-w-[1600px] px-5 sm:px-8">
        <SectionMark n="06" label="THE THEO LOOKBOOK" />
        <MaskLines
          lines={["BUILT TO RIDE.", "DESIGNED TO TURN HEADS."]}
          className="display mt-5 max-w-[18ch] text-[clamp(2.1rem,5.6vw,4.8rem)] text-ink"
        />
        <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-5">
          <p className="max-w-[46ch] text-[14.5px] leading-relaxed text-ink/70">
            This isn’t just riding gear. It’s a full-blown power move.
          </p>
          <ArrowLink to="/lookbook">Open the full lookbook</ArrowLink>
        </div>
      </div>

      <div className="mt-10 overflow-hidden">
        <div
          ref={rail}
          className="no-bar flex snap-x snap-mandatory gap-5 overflow-x-auto px-5 pb-2 sm:px-8 lg:gap-7"
        >
          {LOOKBOOK.map((look) => (
            <Link
              key={look.id}
              to={look.href}
              className="group w-[78vw] shrink-0 snap-start sm:w-[54vw] lg:w-[33vw]"
            >
              <div className="relative aspect-[4/5] overflow-hidden bg-ivory">
                <Img
                  src={look.image}
                  fallback={look.fallback}
                  alt={look.title}
                  className="h-full w-full object-cover transition-transform duration-[1.3s] ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-[1.06]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#292C27]/60 via-transparent to-transparent opacity-70 transition-opacity duration-700 group-hover:opacity-95" />
                <div className="absolute inset-x-0 bottom-0 p-5">
                  <p className="font-display text-[26px] leading-none text-oat">
                    {look.title}
                  </p>
                  <span className="eyebrow mt-3 inline-block border-b border-oat/50 pb-1 text-oat/90">
                    {look.shop}
                  </span>
                </div>
              </div>
              <p className="mt-3 text-[13.5px] leading-snug text-taupe">
                {look.caption}
              </p>
            </Link>
          ))}
        </div>
      </div>
      <p className="eyebrow mx-auto mt-6 max-w-[1600px] px-5 text-taupe sm:px-8 lg:hidden">
        Swipe to explore →
      </p>
    </section>
  );
}

/* ================================================================== */
/* G — founder story                                                   */
/* ================================================================== */
function Founder() {
  return (
    <RailSection folio="07" title="The founder" className="py-20 md:py-28" tone="ivory">
      <div className="grid grid-cols-12 gap-6 lg:gap-10">
        <div className="col-span-12 sm:col-span-7 lg:col-span-5">
          <PlateReveal className="relative aspect-[4/5] overflow-hidden bg-oat">
            <Img
              src="images/founder.jpg"
              alt="Sydney Lee beside her horse in the stable aisle"
              className="h-full w-full object-cover object-[55%_center]"
            />
          </PlateReveal>
          <p className="eyebrow mt-3 border-t border-line pt-3 text-taupe">
            Sydney Lee — Founder, THEO Equestrian
          </p>
        </div>

        <div className="col-span-12 sm:col-span-5 lg:col-span-6 lg:col-start-7 lg:self-center">
          <SectionMark n="07" label="Founder story" />
          <MaskLines
            lines={["A RIDER’S", "PERSPECTIVE.", "A DISTINCTIVE VISION."]}
            className="display mt-6 text-[clamp(2rem,4.4vw,3.6rem)] text-ink"
          />
          <Reveal delay={0.12}>
            <p className="mt-6 max-w-[48ch] text-[15.5px] leading-[1.85] text-ink/80">
              THEO Equestrian was founded by dressage rider Sydney Lee, whose
              passion for equestrian sport inspired a collection built around
              quality, fashion, comfort, and flattering silhouettes.
            </p>
            <p className="mt-4 max-w-[48ch] text-[15.5px] leading-[1.85] text-ink/80">
              Created with the everyday rider in mind, THEO celebrates the
              lifestyle that extends far beyond the saddle.
            </p>
            <p className="mt-7 font-display text-[26px] italic leading-none text-forest">
              ~Sydney
            </p>
            <div className="mt-8">
              <Link to="/about" className="eyebrow inline-flex items-center justify-center border border-forest/40 px-7 py-4 text-forest transition-colors duration-500 hover:border-forest hover:bg-forest hover:text-oat">
                Meet THEO
              </Link>
            </div>
          </Reveal>
        </div>
      </div>
    </RailSection>
  );
}

/* ================================================================== */
/* H — THEO vibe / community                                           */
/* ================================================================== */
function Vibe() {
  return (
    <RailSection folio="08" title="THEO Vibe" className="py-20 md:py-28">
      <div className="flex flex-wrap items-end justify-between gap-5">
        <div>
          <SectionMark n="08" label="Community" />
          <h2 className="display mt-5 max-w-[20ch] text-[clamp(2rem,4.6vw,3.8rem)] text-ink">
            MORE THAN A BRAND. PART OF THE EQUESTRIAN COMMUNITY.
          </h2>
        </div>
        <ArrowLink to="/theo-vibe">Follow the journey</ArrowLink>
      </div>

      <div className="mt-11 grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-5">
        {VIBE_POSTS.map((post, i) => (
          <Reveal
            key={post.id}
            delay={(i % 3) * 0.08}
            y={26}
            className={cn(i === 0 && "col-span-2 md:col-span-1")}
          >
            <Link to="/theo-vibe" className="group block">
              <div
                className={cn(
                  "relative overflow-hidden bg-ivory",
                  i === 0 ? "aspect-[4/3] md:aspect-[3/4]" : "aspect-square"
                )}
              >
                <Img
                  src={post.image}
                  fallback={post.fallback}
                  alt={post.caption}
                  className="h-full w-full object-cover transition-transform duration-[1.2s] ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-[1.07]"
                />
                <div className="absolute inset-0 bg-forest/0 transition-colors duration-700 group-hover:bg-forest/15" />
              </div>
              <div className="mt-2.5 flex items-start justify-between gap-3 border-t border-line pt-2.5">
                <p className="text-[13px] leading-snug text-ink/80">
                  {post.caption}
                </p>
                <span className="eyebrow shrink-0 text-taupe">{post.tag}</span>
              </div>
            </Link>
          </Reveal>
        ))}
      </div>

      <div className="mt-12 border-t border-line pt-8">
        <p className="eyebrow text-taupe">Proudly supporting</p>
        <div className="mt-4 flex flex-wrap gap-x-8 gap-y-3">
          {SPONSORSHIPS.map((s) => (
            <span key={s} className="font-display text-[21px] leading-none text-ink/85">
              {s}
            </span>
          ))}
        </div>
      </div>
    </RailSection>
  );
}

/* ================================================================== */
/* I — newsletter band                                                 */
/* ================================================================== */
export function NewsletterBand() {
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
    <section className="relative overflow-hidden bg-forest text-oat">
      <div className="absolute inset-0 opacity-[0.14]">
        <Img
          src="images/lookbook-1.jpg"
          alt=""
          className="h-full w-full object-cover"
        />
      </div>
      <div className="relative mx-auto grid max-w-[1600px] gap-10 px-5 py-20 sm:px-8 md:grid-cols-12 md:py-28">
        <div className="md:col-span-6">
          <p className="eyebrow text-sage">Newsletter</p>
          <h2 className="display mt-4 text-[clamp(2.1rem,5vw,4.2rem)] text-oat">
            A LITTLE MORE THEO
            <br />
            IN YOUR INBOX.
          </h2>
          <p className="mt-5 max-w-[44ch] text-[15.5px] leading-relaxed text-oat/80">
            Be the first to discover new collections, exclusive updates, and
            everything happening in the world of THEO.
          </p>
        </div>
        <div className="md:col-span-5 md:col-start-8 md:self-end">
          <form onSubmit={submit} noValidate>
            <div className="flex items-center gap-4 border-b border-oat/40 pb-3 focus-within:border-oat">
              <input
                type="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  setState("idle");
                }}
                placeholder="Email address"
                aria-label="Email address"
                className="w-full bg-transparent text-[16px] text-oat outline-none placeholder:text-oat/55"
              />
              <button
                type="submit"
                className="eyebrow shrink-0 border border-oat/60 px-5 py-3 text-oat transition-colors duration-500 hover:bg-oat hover:text-forest"
              >
                Subscribe
              </button>
            </div>
            <div className="mt-3 min-h-[22px]">
              {state === "err" && (
                <p className="text-[13px] text-[#F0B7A8]">
                  Please enter a valid email address.
                </p>
              )}
              {state === "ok" && (
                <p className="flex items-center gap-2 text-[13px] text-sage">
                  <Check size={14} strokeWidth={2} /> Thank you — you’re on the
                  list.
                </p>
              )}
              {state === "idle" && (
                <p className="text-[12.5px] text-oat/55">
                  Unsubscribe any time. We never share your details.
                </p>
              )}
            </div>
          </form>
          <a
            href="https://www.instagram.com/theoequestrian/"
            target="_blank"
            rel="noreferrer"
            className="eyebrow mt-8 inline-flex items-center gap-2.5 text-oat/85 transition-colors hover:text-oat"
          >
            <Instagram size={15} /> @theoequestrian
          </a>
        </div>
      </div>
    </section>
  );
}

/* ================================================================== */
export default function Home() {
  return (
    <>
      <Hero />
      <Intro />
      <Collections />
      <Favorites />
      <Performance />
      <LookbookRail />
      <Founder />
      <Vibe />
      <NewsletterBand />
    </>
  );
}
