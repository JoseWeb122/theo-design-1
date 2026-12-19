import { Link } from "react-router-dom";
import { Heart } from "lucide-react";
import { PRODUCTS } from "../lib/data";
import { useShop } from "../lib/store";
import { Reveal } from "../lib/motion";
import ProductCard from "../components/ProductCard";
import { RailSection, SectionMark } from "../components/Editorial";
import { MaskLines } from "../lib/motion";

export default function Wishlist() {
  const { wishlist } = useShop();
  const saved = PRODUCTS.filter((p) => wishlist.includes(p.id));

  return (
    <>
      <section className="mx-auto max-w-[1600px] px-5 pb-4 pt-16 sm:px-8 md:pt-24">
        <SectionMark n="28" label="Saved pieces" />
        <MaskLines
          lines={["YOUR WISHLIST."]}
          delay={0.06}
          className="display mt-6 text-[clamp(2.2rem,6vw,5rem)] text-ink"
        />
        <p className="mt-5 max-w-[54ch] text-[15.5px] leading-[1.8] text-ink/75">
          {saved.length > 0
            ? `${saved.length} ${saved.length === 1 ? "piece" : "pieces"} saved for later. Your wishlist lives in this browser for the session.`
            : "Save the pieces you love and find them all in one place."}
        </p>
      </section>

      <RailSection folio="28" title="Wishlist" className="py-12 md:py-20">
        {saved.length === 0 ? (
          <div className="border border-line bg-ivory px-6 py-24 text-center">
            <Heart size={30} strokeWidth={1} className="mx-auto text-taupe" />
            <p className="mt-5 font-display text-[30px] leading-tight text-ink">
              Nothing saved — yet.
            </p>
            <p className="mx-auto mt-3 max-w-[46ch] text-[15px] leading-relaxed text-taupe">
              Tap the heart on any product to keep it here. Your wishlist
              persists for the length of your visit.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              {["breeches", "belts", "shirts", "accessories"].map((c) => (
                <Link
                  key={c}
                  to={`/collections/${c}`}
                  className="eyebrow capitalize border border-line px-5 py-3.5 text-ink transition-colors duration-500 hover:border-forest hover:bg-forest hover:text-oat"
                >
                  {c}
                </Link>
              ))}
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-x-4 gap-y-12 md:grid-cols-3 md:gap-x-6 lg:grid-cols-4">
            {saved.map((p, i) => (
              <Reveal key={p.id} delay={(i % 4) * 0.06} y={28}>
                <ProductCard p={p} />
              </Reveal>
            ))}
          </div>
        )}
      </RailSection>
    </>
  );
}
