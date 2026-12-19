import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { X } from "lucide-react";
import { LOOKBOOK } from "../lib/data";
import { MaskLines, PlateReveal, Reveal } from "../lib/motion";
import { RailSection, SectionMark } from "../components/Editorial";
import { ArrowLink, Img } from "../components/ui";
import { cn } from "../utils/cn";

const EDITS = [
  {
    name: "Navy & White",
    copy: "Swoon-worthy navy and white, finished with filigree.",
    to: "/collections/shirts",
    image: LOOKBOOK[0].image,
    fallback: LOOKBOOK[0].fallback,
  },
  {
    name: "Pink / Blue Ombre",
    copy: "Soft ombre colour, built for long light and late classes.",
    to: "/collections/shirts",
    image: LOOKBOOK[1].image,
    fallback: LOOKBOOK[1].fallback,
  },
  {
    name: "Gray / Black Ombre",
    copy: "Monochrome, tailored, quietly competitive.",
    to: "/collections/breeches",
    image: LOOKBOOK[2].image,
    fallback: LOOKBOOK[2].fallback,
  },
  {
    name: "3rd Wing",
    copy: "A dressage line drawn straight across the sand.",
    to: "/collections/breeches",
    image: LOOKBOOK[3].image,
    fallback: LOOKBOOK[3].fallback,
  },
];

export default function Lookbook() {
  const [lightbox, setLightbox] = useState<number | null>(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightbox(null);
      if (e.key === "ArrowRight")
        setLightbox((i) => (i === null ? i : (i + 1) % LOOKBOOK.length));
      if (e.key === "ArrowLeft")
        setLightbox((i) =>
          i === null ? i : (i - 1 + LOOKBOOK.length) % LOOKBOOK.length
        );
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <>
      {/* statement */}
      <section className="mx-auto max-w-[1600px] px-5 pb-14 pt-16 sm:px-8 md:pt-24">
        <SectionMark n="13" label="THE THEO LOOKBOOK" />
        <MaskLines
          lines={["THIS ISN’T JUST RIDING GEAR.", "IT’S A FULL-BLOWN POWER MOVE."]}
          delay={0.1}
          className="display mt-6 max-w-[20ch] text-[clamp(2.1rem,6vw,5rem)] text-ink"
        />
        <div className="mt-8 flex flex-wrap items-end justify-between gap-6 border-t border-line pt-6">
          <p className="max-w-[52ch] text-[15.5px] leading-[1.85] text-ink/80">
            Built to ride. Designed to turn heads. Every look below is shoppable
            — tap a plate to shop the pieces behind it.
          </p>
          <ArrowLink to="/collections/breeches">Shop the collection</ArrowLink>
        </div>
      </section>

      {/* full-bleed opening plate */}
      <PlateReveal className="relative h-[62vh] min-h-[380px] overflow-hidden bg-ink">
        <Img
          src={LOOKBOOK[0].image}
          fallback={LOOKBOOK[0].fallback}
          alt="Navy and white THEO look"
          loading="eager"
          className="h-full w-full object-cover object-[50%_28%]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#292C27]/70 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 mx-auto max-w-[1600px] px-5 pb-9 sm:px-8">
          <p className="font-display text-[clamp(2rem,5vw,4rem)] leading-none text-oat">
            Navy &amp; White
          </p>
          <button
            onClick={() => setLightbox(0)}
            className="eyebrow mt-4 border-b border-oat/60 pb-1 text-oat/90 hover:text-oat"
          >
            Open gallery
          </button>
        </div>
      </PlateReveal>

      {/* outfit collections */}
      <RailSection folio="13" title="Outfit edits" className="py-20 md:py-28">
        <SectionMark n="13" label="Shop the look" />
        <h2 className="display mt-5 max-w-[20ch] text-[clamp(2rem,4.4vw,3.6rem)] text-ink">
          Four edits, one wardrobe.
        </h2>
        <div className="mt-11 grid grid-cols-1 gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
          {EDITS.map((e, i) => (
            <Reveal key={e.name} delay={i * 0.08} y={30} className={cn(i % 2 === 1 && "lg:mt-14")}>
              <Link to={e.to} className="group block">
                <div className="relative aspect-[3/4] overflow-hidden bg-ivory">
                  <Img
                    src={e.image}
                    fallback={e.fallback}
                    alt={e.name}
                    className="h-full w-full object-cover transition-transform duration-[1.3s] ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-[1.07]"
                  />
                  <div className="absolute inset-0 bg-forest/0 transition-colors duration-700 group-hover:bg-forest/18" />
                  <span className="eyebrow absolute bottom-0 right-0 translate-y-0 bg-forest px-4 py-3 text-oat transition-transform duration-500 lg:translate-y-full lg:group-hover:translate-y-0">
                    Shop this look →
                  </span>
                </div>
                <h3 className="mt-4 font-display text-[25px] leading-none text-ink group-hover:text-forest">
                  {e.name}
                </h3>
                <p className="mt-2 text-[13.5px] leading-relaxed text-ink/70">
                  {e.copy}
                </p>
              </Link>
            </Reveal>
          ))}
        </div>
      </RailSection>

      {/* interactive gallery */}
      <RailSection folio="14" title="Gallery" tone="ivory" className="py-20 md:py-28">
        <div className="flex flex-wrap items-end justify-between gap-5">
          <div>
            <SectionMark n="14" label="Editorial gallery" />
            <h2 className="display mt-5 text-[clamp(2rem,4.4vw,3.6rem)] text-ink">
              The campaign plates.
            </h2>
          </div>
          <p className="eyebrow text-taupe">Use ← → to move through the set</p>
        </div>

        <div className="mt-10 grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-5">
          {LOOKBOOK.map((look, i) => (
            <Reveal key={look.id} delay={(i % 3) * 0.07} y={26}>
              <button
                onClick={() => setLightbox(i)}
                className="group block w-full text-left"
              >
                <div
                  className={cn(
                    "relative overflow-hidden bg-oat",
                    i % 3 === 0 ? "aspect-[4/5]" : "aspect-square"
                  )}
                >
                  <Img
                    src={look.image}
                    fallback={look.fallback}
                    alt={look.title}
                    className="h-full w-full object-cover transition-transform duration-[1.2s] ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-[1.06]"
                  />
                  <span className="eyebrow absolute left-0 top-0 translate-y-[-110%] bg-oat px-3 py-2 text-forest transition-transform duration-500 group-hover:translate-y-0">
                    View
                  </span>
                </div>
                <p className="mt-2.5 font-display text-[19px] leading-none text-ink">
                  {look.title}
                </p>
              </button>
            </Reveal>
          ))}
        </div>

        <div className="mt-14 flex flex-wrap gap-3 border-t border-line pt-8">
          {["Breeches", "Belts", "Shirts", "Accessories"].map((c) => (
            <Link
              key={c}
              to={`/collections/${c.toLowerCase()}`}
              className="eyebrow border border-line px-5 py-3 text-ink transition-colors duration-500 hover:border-forest hover:bg-forest hover:text-oat"
            >
              {c}
            </Link>
          ))}
        </div>
      </RailSection>

      {/* lightbox */}
      <div
        className={cn(
          "fixed inset-0 z-[85] transition-opacity duration-300",
          lightbox === null ? "pointer-events-none opacity-0" : "opacity-100"
        )}
        aria-hidden={lightbox === null}
      >
        <div
          className="absolute inset-0 bg-[#292C27]/94"
          onClick={() => setLightbox(null)}
        />
        <div className="relative flex h-full items-center justify-center p-4 sm:p-10">
          <button
            onClick={() => setLightbox(null)}
            aria-label="Close gallery"
            className="absolute right-4 top-4 flex h-11 w-11 items-center justify-center border border-oat/30 text-oat transition-colors hover:bg-oat hover:text-ink sm:right-8 sm:top-8"
          >
            <X size={20} strokeWidth={1.3} />
          </button>
          {lightbox !== null && (
            <figure className="max-h-full">
              <Img
                src={LOOKBOOK[lightbox].image}
                fallback={LOOKBOOK[lightbox].fallback}
                alt={LOOKBOOK[lightbox].title}
                loading="eager"
                className="mx-auto max-h-[74vh] w-auto max-w-full object-contain"
              />
              <figcaption className="mt-5 flex flex-wrap items-center justify-center gap-4 text-center">
                <span className="font-display text-[24px] text-oat">
                  {LOOKBOOK[lightbox].title}
                </span>
                <Link
                  to={LOOKBOOK[lightbox].href}
                  onClick={() => setLightbox(null)}
                  className="eyebrow border-b border-oat/60 pb-1 text-oat/85 hover:text-oat"
                >
                  {LOOKBOOK[lightbox].shop}
                </Link>
                <span className="eyebrow tabular text-oat/50">
                  {lightbox + 1} / {LOOKBOOK.length}
                </span>
              </figcaption>
            </figure>
          )}
        </div>
      </div>
    </>
  );
}
