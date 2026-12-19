import { Link } from "react-router-dom";
import { SEASONAL, SPONSORSHIPS, VIBE_POSTS } from "../lib/data";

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
import { MaskLines, PlateReveal, Reveal } from "../lib/motion";
import { PageHero, RailSection, SectionMark } from "../components/Editorial";
import { ArrowLink, Img } from "../components/ui";
import { cn } from "../utils/cn";

const JOURNAL = [
  {
    tag: "Wellington season",
    title: "December through April 1",
    copy: "Every winter the yard moves south. Wellington is where the season begins — early rides, long days, and a wardrobe that has to do both.",
  },
  {
    tag: "Alpharetta",
    title: "April through November",
    copy: "Home base in Georgia: design, dispatch, and the everyday rhythm of the barn that every THEO piece is tested against.",
  },
  {
    tag: "The community",
    title: "Giving back is part of who we are",
    copy: "From high-point awards to supporting Flightline Shows, SLDA, Tryon and Bouckaert Farms — we invest in the people who invest in the sport.",
  },
];

export default function Vibe() {
  return (
    <>
      <PageHero
        folio="15"
        kicker="THEO VIBE"
        title={["MORE THAN A BRAND. PART OF THE COMMUNITY."]}
        lead="Events, riders, mornings, milestones — the world around the clothes."
        image="images/vibe.jpg"
        fallback="images/vibe.jpg"
        position="object-[55%_center]"
      />

      {/* instagram */}
      <RailSection folio="15" title="THEO Vibe" className="py-20 md:py-28">
        <div className="grid grid-cols-12 items-end gap-6">
          <div className="col-span-12 lg:col-span-7">
            <SectionMark n="15" label="Follow our journey" />
            <MaskLines
              lines={["THEO VIBE."]}
              delay={0.05}
              className="display mt-5 text-[clamp(2.6rem,8vw,6rem)] text-ink"
            />
            <a
              href="https://www.instagram.com/theoequestrian/"
              target="_blank"
              rel="noreferrer"
              className="eyebrow mt-6 inline-flex items-center gap-3 border border-forest px-7 py-4 text-forest transition-colors duration-500 hover:bg-forest hover:text-oat"
            >
              <Instagram size={15} /> @theoequestrian
            </a>
          </div>
          <div className="col-span-12 lg:col-span-4 lg:col-start-9">
            <p className="text-[15.5px] leading-[1.85] text-ink/80">
              THEO Vibe is where the brand lives outside the product page —
              community moments, riders in their own clothes, and the small
              details of a life spent around horses.
            </p>
          </div>
        </div>

        {/* social grid */}
        <div className="mt-12 grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-5">
          {VIBE_POSTS.map((post, i) => (
            <Reveal
              key={post.id}
              delay={(i % 3) * 0.07}
              y={26}
              className={cn(i === 0 && "col-span-2 md:col-span-1")}
            >
              <a
                href="https://www.instagram.com/theoequestrian/"
                target="_blank"
                rel="noreferrer"
                className="group block"
              >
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
                  <div className="absolute inset-0 bg-forest/0 transition-colors duration-700 group-hover:bg-forest/18" />
                </div>
                <div className="mt-2.5 flex items-start justify-between gap-3 border-t border-line pt-2.5">
                  <p className="text-[13px] leading-snug text-ink/80">
                    {post.caption}
                  </p>
                  <span className="eyebrow shrink-0 text-taupe">{post.tag}</span>
                </div>
              </a>
            </Reveal>
          ))}
        </div>
      </RailSection>

      {/* journal */}
      <RailSection folio="16" title="Journal" tone="ivory" className="py-20 md:py-28">
        <SectionMark n="16" label="Editorial storytelling" />
        <h2 className="display mt-5 max-w-[20ch] text-[clamp(2rem,4.4vw,3.6rem)] text-ink">
          A year in two places.
        </h2>
        <div className="mt-11 grid gap-x-8 gap-y-10 md:grid-cols-3">
          {JOURNAL.map((j, i) => (
            <Reveal key={j.title} delay={i * 0.08} y={26}>
              <article className="border-t border-line pt-6">
                <p className="eyebrow text-forest">{j.tag}</p>
                <h3 className="mt-3 font-display text-[27px] leading-tight text-ink">
                  {j.title}
                </h3>
                <p className="mt-3 text-[14.5px] leading-relaxed text-ink/70">
                  {j.copy}
                </p>
              </article>
            </Reveal>
          ))}
        </div>

        <div className="mt-14 grid grid-cols-12 gap-8 border-t border-line pt-10">
          <div className="col-span-12 lg:col-span-5">
            <p className="eyebrow text-taupe">Where to find us</p>
            <ul className="mt-4 space-y-4">
              {SEASONAL.map((s) => (
                <li key={s.place} className="flex items-baseline gap-4">
                  <span className="font-display text-[26px] leading-none text-forest">
                    {s.place}
                  </span>
                  <span className="text-[14px] text-taupe">{s.dates}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="col-span-12 lg:col-span-6 lg:col-start-7">
            <p className="eyebrow text-taupe">Proudly supporting</p>
            <div className="mt-4 flex flex-wrap gap-x-7 gap-y-3">
              {SPONSORSHIPS.map((s) => (
                <span
                  key={s}
                  className="font-display text-[20px] leading-tight text-ink/85"
                >
                  {s}
                </span>
              ))}
            </div>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                to="/lookbook"
                className="eyebrow bg-forest px-7 py-4 text-oat transition-colors duration-500 hover:bg-ink"
              >
                Open the lookbook
              </Link>
              <Link
                to="/contact"
                className="eyebrow border border-forest px-7 py-4 text-forest transition-colors duration-500 hover:bg-forest hover:text-oat"
              >
                Work with THEO
              </Link>
            </div>
          </div>
        </div>
      </RailSection>

      <PlateReveal className="relative h-[52vh] min-h-[320px] overflow-hidden bg-ink">
        <Img
          src="images/stable.jpg"
          alt="Stable yard at dawn"
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-[#292C27]/45" />
        <div className="absolute inset-0 flex flex-col items-center justify-center px-5 text-center">
          <p className="display max-w-[18ch] text-[clamp(1.8rem,4.6vw,3.6rem)] text-oat">
            The lifestyle extends far beyond the saddle.
          </p>
          <div className="mt-7">
            <ArrowLink
              to="/collections/accessories"
              className="!text-oat"
            >
              Shop accessories
            </ArrowLink>
          </div>
        </div>
      </PlateReveal>
    </>
  );
}
