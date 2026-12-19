import { Link, useNavigate } from "react-router-dom";
import { CONTACT, SEASONAL } from "../lib/data";
import { MaskLines, Reveal } from "../lib/motion";
import { RailSection, SectionMark } from "../components/Editorial";
import { ArrowLink, Img } from "../components/ui";

interface InfoPage {
  folio: string;
  kicker: string;
  title: string;
  lead: string;
  image?: string;
  body: () => React.ReactNode;
}

const FAQS: [string, string][] = [
  [
    "How does THEO sizing run?",
    "Our sizing is consistent with most major brands — if you typically wear a medium, you'll likely wear a medium with us. And if it's not quite right, we offer free exchanges on unworn shirts in original packaging to ensure the perfect fit.",
  ],
  [
    "What is the Pro-Form fabric?",
    "Pro-Form is the technical fabric used across our compression breeches. It combines compression, four-way stretch, breathability and moisture-wicking comfort so riders stay supported and dry through every ride.",
  ],
  [
    "How fast will my order ship?",
    "Orders are prepared and dispatched from Alpharetta, Georgia, normally within two business days. Complimentary shipping applies to every order.",
  ],
  [
    "Can I return my purchase?",
    "Yes. If you're not completely satisfied, we'll refund you — no questions asked — within 14 days of receiving your product. Items must be unworn, unwashed, in original packaging and returned with a copy of the receipt.",
  ],
  [
    "Do you ship internationally?",
    "International shipping options are confirmed at checkout based on your destination. For questions about a specific country, email us before ordering.",
  ],
  [
    "Where can I buy THEO in person?",
    "See our retailers page for stockists, or visit us seasonally in Wellington, Florida (December through April 1) and Alpharetta, Georgia (April through November).",
  ],
];

const PAGES: Record<string, InfoPage> = {
  shipping: {
    folio: "18",
    kicker: "Customer care",
    title: "SHIPPING INFORMATION",
    lead: "Complimentary shipping on every order, prepared from our Alpharetta studio.",
    image: "images/stable.jpg",
    body: () => (
      <div className="max-w-[68ch] space-y-6 text-[15.5px] leading-[1.9] text-ink/80">
        <p>
          Every THEO order ships complimentary. Orders are picked, packed and
          dispatched from Alpharetta, Georgia, normally within two business
          days of placement.
        </p>
        <p>
          You will receive tracking details by email as soon as your parcel
          leaves us. During the Wellington season (December through April 1) we
          also offer local collection — include your preferred date in your
          order note and we will hold it for you.
        </p>
        <p>
          Delivery estimates shown at checkout are estimates only and may be
          affected by public holidays or carrier delays. If something is
          running late, email{" "}
          <a href={`mailto:${CONTACT.email}`} className="text-forest underline underline-offset-4">
            {CONTACT.email}
          </a>{" "}
          and we will chase it down for you.
        </p>
        <div className="border-t border-line pt-6">
          <p className="eyebrow text-taupe">Seasonal collection</p>
          <ul className="mt-4 space-y-3">
            {SEASONAL.map((s) => (
              <li key={s.place} className="flex flex-wrap items-baseline gap-3">
                <span className="font-display text-[24px] leading-none text-forest">
                  {s.place}
                </span>
                <span className="text-[14px] text-taupe">{s.dates}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    ),
  },
  returns: {
    folio: "19",
    kicker: "Customer care",
    title: "RETURNS & EXCHANGES",
    lead: "Fourteen days, no questions asked — because it has to feel right.",
    image: "images/plate-breeches.jpg",
    body: () => (
      <div className="max-w-[68ch] space-y-6 text-[15.5px] leading-[1.9] text-ink/80">
        <p className="font-display text-[26px] leading-snug text-forest">
          At THEO Equestrian, your happiness is our priority. If you’re not
          completely satisfied with your purchase, we’ll refund you — no
          questions asked — within 14 days of receiving your product.
        </p>
        <p>
          Please email us at{" "}
          <a href={`mailto:${CONTACT.email}`} className="text-forest underline underline-offset-4">
            {CONTACT.email}
          </a>{" "}
          regarding your return.
        </p>
        <ul className="space-y-3 border-t border-line pt-6">
          {[
            "All returns must be unworn.",
            "All returns must be unwashed.",
            "Items must be returned in original packaging.",
            "Returns must include a copy of the receipt.",
          ].map((r) => (
            <li key={r} className="flex gap-3">
              <span className="mt-3 h-1 w-1 shrink-0 bg-forest" />
              {r}
            </li>
          ))}
        </ul>
        <div className="border-t border-line pt-6">
          <p className="eyebrow text-taupe">Send your return with a copy of your receipt to</p>
          <address className="mt-3 font-display text-[24px] not-italic leading-snug text-ink">
            {CONTACT.address.map((l) => (
              <span key={l} className="block">
                {l}
              </span>
            ))}
          </address>
          <p className="mt-5 text-[15px]">
            Any questions, call us —{" "}
            <a href="tel:4702229453" className="tabular text-forest underline underline-offset-4">
              {CONTACT.phone}
            </a>
          </p>
        </div>
        <p>
          Shirts qualify for free exchanges when unworn and in original
          packaging, so you can find the size that fits you best.
        </p>
      </div>
    ),
  },
  guarantee: {
    folio: "20",
    kicker: "Customer care",
    title: "SATISFACTION GUARANTEE",
    lead: "Fourteen days to decide. If it isn’t right, neither are we.",
    image: "images/performance.jpg",
    body: () => (
      <div className="max-w-[68ch] space-y-6 text-[15.5px] leading-[1.9] text-ink/80">
        <p className="font-display text-[26px] leading-snug text-forest">
          At THEO Equestrian, your happiness is our priority. If you’re not
          completely satisfied with your purchase, we’ll refund you — no
          questions asked — within 14 days of receiving your product.
        </p>
        <div className="grid gap-6 border-y border-line py-7 sm:grid-cols-3">
          {[
            ["14 days", "From the day your order arrives"],
            ["No questions", "A straightforward refund"],
            ["Free exchanges", "On unworn shirts in original packaging"],
          ].map(([k, v]) => (
            <div key={k}>
              <p className="font-display text-[28px] leading-none text-forest">{k}</p>
              <p className="mt-2 text-[14px] leading-snug text-ink/70">{v}</p>
            </div>
          ))}
        </div>
        <p>
          To start a return, email{" "}
          <a href={`mailto:${CONTACT.email}`} className="text-forest underline underline-offset-4">
            {CONTACT.email}
          </a>{" "}
          with your order number. Full conditions are set out on our{" "}
          <Link to="/returns" className="text-forest underline underline-offset-4">
            returns &amp; exchanges
          </Link>{" "}
          page.
        </p>
      </div>
    ),
  },
  faqs: {
    folio: "21",
    kicker: "Customer care",
    title: "FREQUENTLY ASKED",
    lead: "Sizing, fabric, shipping and returns — the short answers.",
    image: "images/plate-shirts.jpg",
    body: () => (
      <div className="max-w-[70ch]">
        {FAQS.map(([q, a], i) => (
          <details
            key={q}
            className="group border-t border-line py-5 last:border-b"
            open={i === 0}
          >
            <summary className="flex cursor-pointer list-none items-center justify-between gap-5">
              <span className="flex items-baseline gap-4">
                <span className="eyebrow tabular text-taupe">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="font-display text-[22px] leading-tight text-ink">
                  {q}
                </span>
              </span>
              <span className="text-forest transition-transform duration-500 group-open:rotate-45">
                +
              </span>
            </summary>
            <p className="mt-3 pl-0 text-[15px] leading-[1.85] text-ink/75 sm:pl-10">
              {a}
            </p>
          </details>
        ))}
      </div>
    ),
  },
  retailers: {
    folio: "22",
    kicker: "Stockists",
    title: "RETAILERS",
    lead: "Find THEO in person — or bring us to your store.",
    image: "images/vibe.jpg",
    body: () => (
      <div className="max-w-[68ch] space-y-6 text-[15.5px] leading-[1.9] text-ink/80">
        <p>
          THEO Equestrian is stocked by a small, considered group of retailers
          who share our standards for quality, fit and service. The current
          stockist list is maintained with our wholesale partners and is
          published here once confirmed.
        </p>
        <div className="border border-line bg-ivory p-6">
          <p className="eyebrow text-taupe">Stockist list</p>
          <p className="mt-3 text-[15px] text-ink/75">
            To be confirmed at launch — this front-end demonstration does not
            carry live retailer data.
          </p>
        </div>
        <p>
          If you would like to carry THEO, or if you are a rider looking for a
          stockist near you, email{" "}
          <a href={`mailto:${CONTACT.email}`} className="text-forest underline underline-offset-4">
            {CONTACT.email}
          </a>{" "}
          or call{" "}
          <a href="tel:4702229453" className="tabular text-forest underline underline-offset-4">
            {CONTACT.phone}
          </a>
          .
        </p>
        <div className="border-t border-line pt-6">
          <p className="eyebrow text-taupe">Seasonal</p>
          <ul className="mt-4 space-y-3">
            {SEASONAL.map((s) => (
              <li key={s.place} className="flex flex-wrap items-baseline gap-3">
                <span className="font-display text-[24px] leading-none text-forest">
                  {s.place}
                </span>
                <span className="text-[14px] text-taupe">{s.dates}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    ),
  },
  "gift-cards": {
    folio: "23",
    kicker: "Shop",
    title: "GIFT CARDS",
    lead: "The one size that always fits.",
    image: "images/plate-accessories.jpg",
    body: () => (
      <div className="max-w-[68ch] space-y-6 text-[15.5px] leading-[1.9] text-ink/80">
        <p>
          THEO gift cards are issued digitally and delivered by email, ready to
          spend on anything in the collection — breeches, belts, shirts or
          accessories.
        </p>
        <div className="border border-line bg-ivory p-6">
          <p className="eyebrow text-taupe">Availability</p>
          <p className="mt-3 text-[15px] text-ink/75">
            Denominations and delivery are configured in Shopify at launch. This
            front-end demonstration does not process gift card purchases.
          </p>
        </div>
        <p>
          Questions? Email{" "}
          <a href={`mailto:${CONTACT.email}`} className="text-forest underline underline-offset-4">
            {CONTACT.email}
          </a>
          .
        </p>
      </div>
    ),
  },
  privacy: {
    folio: "24",
    kicker: "Legal",
    title: "PRIVACY POLICY",
    lead: "What we collect, and what we never do with it.",
    body: () => (
      <div className="max-w-[68ch] space-y-5 text-[15.5px] leading-[1.9] text-ink/80">
        <p>
          This demonstration storefront stores only your bag, wishlist and
          recently viewed items in your own browser’s local storage. Nothing
          typed into a form on this site is transmitted to a server.
        </p>
        <p>
          On the live Shopify store, customer details are collected only to
          fulfil orders, provide customer support and — where you have opted in
          — send marketing email. We never sell personal information.
        </p>
        <p>
          You may request a copy or deletion of your data at any time by
          emailing{" "}
          <a href={`mailto:${CONTACT.email}`} className="text-forest underline underline-offset-4">
            {CONTACT.email}
          </a>
          .
        </p>
      </div>
    ),
  },
  terms: {
    folio: "25",
    kicker: "Legal",
    title: "TERMS OF SERVICE",
    lead: "The ground rules for using this site.",
    body: () => (
      <div className="max-w-[68ch] space-y-5 text-[15.5px] leading-[1.9] text-ink/80">
        <p>
          By using this website you agree to use it for lawful purposes and not
          to attempt to interfere with its operation.
        </p>
        <p>
          Product pricing, availability and descriptions are subject to change.
          Where an item is listed at an incorrect price or with incorrect
          information due to a typographical error, we reserve the right to
          cancel the order.
        </p>
        <p>
          The full terms of service are supplied by Shopify at launch; this
          page is a front-end placeholder for that content.
        </p>
      </div>
    ),
  },
  ip: {
    folio: "26",
    kicker: "Legal",
    title: "INTELLECTUAL PROPERTY",
    lead: "The THEO name, mark and buckle design are protected.",
    body: () => (
      <div className="max-w-[68ch] space-y-5 text-[15.5px] leading-[1.9] text-ink/80">
        <p>
          The THEO Equestrian name, wordmark, photography and product designs
          are the property of THEO Equestrian and may not be reproduced without
          written permission.
        </p>
        <p>
          Belt buckle patent applications were filed in July 2025. Design
          protection is in place in Canada, the European Union and the United
          Kingdom, with applications pending in the United States and
          Switzerland.
        </p>
        <p>
          For licensing, press or partnership enquiries, email{" "}
          <a href={`mailto:${CONTACT.email}`} className="text-forest underline underline-offset-4">
            {CONTACT.email}
          </a>
          .
        </p>
      </div>
    ),
  },
};

export default function Info({ slug }: { slug: string }) {
  const page = PAGES[slug];
  const navigate = useNavigate();

  if (!page) {
    return (
      <div className="mx-auto max-w-[820px] px-6 py-32 text-center">
        <p className="eyebrow text-taupe">404</p>
        <h1 className="display mt-4 text-[46px] text-ink">Page not found.</h1>
        <Link
          to="/"
          className="eyebrow mt-8 inline-block border border-forest px-7 py-4 text-forest hover:bg-forest hover:text-oat"
        >
          Back home
        </Link>
      </div>
    );
  }

  return (
    <>
      <section className="mx-auto max-w-[1600px] px-5 pb-6 pt-16 sm:px-8 md:pt-24">
        <SectionMark n={page.folio} label={page.kicker} />
        <MaskLines
          lines={[page.title]}
          delay={0.08}
          className="display mt-6 max-w-[20ch] text-[clamp(2rem,5.6vw,4.6rem)] text-ink"
        />
        <p className="mt-5 max-w-[56ch] text-[16px] leading-[1.8] text-ink/75">
          {page.lead}
        </p>
        {page.image && (
          <Reveal y={30} className="mt-10">
            <div className="relative aspect-[16/7] overflow-hidden bg-ivory">
              <Img
                src={page.image}
                alt={page.title}
                className="h-full w-full object-cover"
              />
            </div>
          </Reveal>
        )}
      </section>

      <RailSection folio={page.folio} title={page.kicker} className="py-16 md:py-24">
        <div className="grid grid-cols-12 gap-8">
          <div className="col-span-12 lg:col-span-8">{page.body()}</div>
          <aside className="col-span-12 lg:col-span-3 lg:col-start-10">
            <div className="border-t border-line pt-6">
              <p className="eyebrow text-taupe">Need a hand?</p>
              <ul className="mt-4 space-y-2.5 text-[14.5px]">
                {[
                  ["Shipping", "/shipping"],
                  ["Returns & exchanges", "/returns"],
                  ["Satisfaction guarantee", "/guarantee"],
                  ["FAQs", "/faqs"],
                  ["Retailers", "/retailers"],
                  ["Contact us", "/contact"],
                ].map(([l, to]) => (
                  <li key={l}>
                    <Link to={to} className="ul-link text-ink hover:text-forest">
                      {l}
                    </Link>
                  </li>
                ))}
              </ul>
              <div className="mt-7 border-t border-line pt-5">
                <a
                  href={`mailto:${CONTACT.email}`}
                  className="block text-[14.5px] text-forest"
                >
                  {CONTACT.email}
                </a>
                <a href="tel:4702229453" className="tabular block text-[14.5px] text-forest">
                  {CONTACT.phone}
                </a>
              </div>
            </div>
            <div className="mt-8 flex flex-col gap-3">
              <button
                onClick={() => navigate(-1)}
                className="eyebrow border border-line px-5 py-3.5 text-ink hover:border-forest hover:text-forest"
              >
                ← Go back
              </button>
              <ArrowLink to="/collections/breeches">Shop breeches</ArrowLink>
            </div>
          </aside>
        </div>
      </RailSection>
    </>
  );
}
