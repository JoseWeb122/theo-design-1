import { Link } from "react-router-dom";
import { SPONSORSHIPS } from "../lib/data";
import { MaskLines, PlateReveal, Reveal } from "../lib/motion";
import { RailSection, SectionMark } from "../components/Editorial";
import { ArrowLink, Img } from "../components/ui";

const TIMELINE = [
  {
    date: "November 2023",
    title: "THEO officially launches",
    copy: "With one product: quality riding pants that could withstand the rigors of an equestrian’s day.",
  },
  {
    date: "Fall / Winter 2024",
    title: "Signature buckle & performance shirts",
    copy: "Design work begins on the signature belt buckle and the first performance shirt designs.",
  },
  {
    date: "July 2025",
    title: "Belt buckle patent applications filed",
    copy: "Design protection in Canada, the European Union and the United Kingdom; applications pending in the United States and Switzerland.",
  },
  {
    date: "September 2025",
    title: "First shirt designs introduced",
    copy: "By the end of September the collection had grown well beyond breeches — and the response was immediate.",
  },
];

export default function About() {
  return (
    <>
      {/* hero */}
      <section className="relative flex h-[62vh] min-h-[420px] flex-col justify-end overflow-hidden bg-ink">
        <div className="absolute inset-0">
          <img
            src="images/founder.jpg"
            alt="Sydney Lee beside her horse"
            className="h-full w-full object-cover object-[58%_28%]"
            loading="eager"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-[#292C27]/88 via-[#292C27]/25 to-transparent" />
        <div className="relative z-10 mx-auto w-full max-w-[1600px] px-5 pb-12 sm:px-8">
          <span className="eyebrow flex items-center gap-3 text-oat/80">
            <span className="tabular">09</span>
            <span className="h-px w-10 bg-oat/40" />
            <span>About THEO</span>
          </span>
          <MaskLines
            lines={["SYDNEY LEE,", "A RIDER’S PERSPECTIVE."]}
            delay={0.1}
            className="display mt-4 text-oat text-[clamp(2.3rem,6.4vw,5.2rem)]"
          />
        </div>
      </section>

      {/* pull quote */}
      <RailSection folio="09" title="About THEO" className="py-20 md:py-28">
        <div className="grid grid-cols-12 gap-6 lg:gap-10">
          <div className="col-span-12 lg:col-span-7">
            <SectionMark n="09" label="The brand" />
            <p className="display mt-7 text-[clamp(1.7rem,3.6vw,3rem)] leading-[1.18] text-ink">
              THEO Equestrian is a boutique apparel company founded by dressage
              rider, <em className="text-forest">Sydney Lee</em>.
            </p>
            <div className="mt-8 max-w-[62ch] space-y-5 text-[15.5px] leading-[1.9] text-ink/80">
              <p>
                I am obsessive about high-quality, fashionable and comfortable
                riding clothes that provide a flattering silhouette.
              </p>
              <p>
                We are supportive of riders and giving back to the equestrian
                community. We believe in delivering an excellent product and
                providing outstanding customer service.
              </p>
              <p>
                Equestrian sports are a grand passion. Riding horses is an
                immersion into a complete lifestyle. Riders want apparel that
                can be worn from the wee hours of the morning, till late at
                night, and be comfortable and stylish through it all.
              </p>
              <p className="font-display text-[24px] italic leading-snug text-forest">
                If this resonates with you, you’ll love our apparel.
              </p>
            </div>
            <p className="mt-8 font-display text-[42px] italic leading-none text-forest">
              ~Sydney
            </p>
          </div>

          <div className="col-span-12 lg:col-span-4 lg:col-start-9">
            <PlateReveal className="relative aspect-[4/5] overflow-hidden bg-ivory">
              <Img
                src="images/stable.jpg"
                alt="The stable yard at dawn"
                className="h-full w-full object-cover"
              />
            </PlateReveal>
            <p className="eyebrow mt-3 border-t border-line pt-3 text-taupe">
              Plate 09 — Home base, Alpharetta, Georgia
            </p>
          </div>
        </div>
      </RailSection>

      {/* the name */}
      <RailSection folio="10" title="The name" tone="ivory" className="py-20 md:py-28">
        <div className="grid grid-cols-12 items-center gap-8">
          <div className="col-span-12 lg:col-span-4">
            <SectionMark n="10" label="Why THEO" />
            <p className="display mt-6 text-[clamp(4rem,11vw,9rem)] leading-[0.9] text-forest">
              θεός
            </p>
            <p className="eyebrow mt-3 text-taupe">theós — ancient Greek</p>
          </div>
          <div className="col-span-12 lg:col-span-7 lg:col-start-6">
            <Reveal>
              <div className="max-w-[58ch] space-y-5 text-[15.5px] leading-[1.9] text-ink/80">
                <p>
                  I named the company THEO Equestrian because I believe horses
                  are a gift from God. They bring joy, strength and purpose to so
                  many lives.
                </p>
                <p>
                  “Theo” comes from the ancient Greek word{" "}
                  <em className="text-forest">theós</em> (θεός), which translates
                  simply to “God” or “divine”.
                </p>
                <p>
                  Quality is at the heart of everything I create. I am passionate
                  about designing riding apparel that is fashionable,
                  comfortable, durable, and flattering — pieces that perform
                  beautifully in the saddle while looking polished throughout
                  the day.
                </p>
                <p>
                  For me, equestrian sport is far more than a hobby; it is a
                  lifestyle. Riders deserve apparel that transitions
                  effortlessly from the first ride at sunrise to the last event
                  of the evening without compromising comfort, confidence, or
                  style.
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </RailSection>

      {/* timeline */}
      <RailSection folio="11" title="Milestones" className="py-20 md:py-28">
        <SectionMark n="11" label="The story so far" />
        <h2 className="display mt-5 max-w-[18ch] text-[clamp(2rem,4.4vw,3.6rem)] text-ink">
          Four years of building it properly.
        </h2>
        <div className="mt-10">
          {TIMELINE.map((t, i) => (
            <Reveal key={t.date} delay={i * 0.07} y={24}>
              <div className="grid grid-cols-12 gap-4 border-t border-line py-7 md:gap-8">
                <span className="eyebrow col-span-12 text-forest md:col-span-3">
                  {t.date}
                </span>
                <div className="col-span-12 md:col-span-9">
                  <h3 className="font-display text-[24px] leading-tight text-ink md:text-[28px]">
                    {t.title}
                  </h3>
                  <p className="mt-2 max-w-[64ch] text-[15px] leading-relaxed text-ink/70">
                    {t.copy}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
          <div className="border-t border-line" />
        </div>
      </RailSection>

      {/* community */}
      <RailSection folio="12" title="Community" tone="ivory" className="py-20 md:py-28">
        <div className="grid grid-cols-12 gap-8">
          <div className="col-span-12 lg:col-span-5">
            <SectionMark n="12" label="Giving back" />
            <h2 className="display mt-5 text-[clamp(1.9rem,4vw,3.2rem)] text-ink">
              Supporting the riders who built the sport.
            </h2>
            <p className="mt-6 max-w-[52ch] text-[15.5px] leading-[1.85] text-ink/80">
              Supporting the equestrian community is one of the core values of
              THEO Equestrian. We are fortunate to be part of a community filled
              with generous, hardworking, and inspiring people, and giving back
              is an important part of who we are.
            </p>
            <div className="mt-8">
              <ArrowLink to="/theo-vibe">See THEO Vibe</ArrowLink>
            </div>
          </div>
          <div className="col-span-12 lg:col-span-6 lg:col-start-7">
            <ul className="grid grid-cols-1 gap-x-8 sm:grid-cols-2">
              {SPONSORSHIPS.map((s, i) => (
                <Reveal key={s} delay={i * 0.05} y={18}>
                  <li className="flex items-baseline gap-3 border-b border-line py-4">
                    <span className="eyebrow tabular text-taupe">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="font-display text-[21px] leading-tight text-ink">
                      {s}
                    </span>
                  </li>
                </Reveal>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-16 flex flex-wrap items-center justify-between gap-6 border-t border-line pt-10">
          <p className="max-w-[46ch] font-display text-[26px] leading-snug text-ink md:text-[32px]">
            Equestrian sports are a grand passion — and this is only the
            beginning.
          </p>
          <div className="flex flex-wrap gap-3">
            <Link
              to="/collections/breeches"
              className="eyebrow bg-forest px-8 py-4 text-oat transition-colors duration-500 hover:bg-ink"
            >
              Shop the collection
            </Link>
            <Link
              to="/contact"
              className="eyebrow border border-forest px-8 py-4 text-forest transition-colors duration-500 hover:bg-forest hover:text-oat"
            >
              Get in touch
            </Link>
          </div>
        </div>
      </RailSection>
    </>
  );
}
