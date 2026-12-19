/**
 * CENTRAL PRODUCT DATA
 * ------------------------------------------------------------------
 * Single source of truth for the storefront. Structured so it can be
 * swapped for Shopify Storefront API data (products, variants,
 * collections) without touching the presentation layer.
 * Fields flagged `placeholderData: true` are editable stand-ins that
 * will be replaced by live Shopify values at integration.
 */

export type CollectionId = "breeches" | "belts" | "shirts" | "accessories";

export interface Colorway {
  name: string;
  hex: string;
}

export interface Product {
  id: string;
  handle: string;
  title: string;
  price: number;
  collection: CollectionId;
  category: string;
  colors: Colorway[];
  /** null = one size / size not applicable */
  sizes?: string[] | null;
  sizesArePlaceholder?: boolean;
  image: string;
  hoverImage?: string;
  /** local fallback if the remote asset cannot load */
  fallback: string;
  /** "photo" = real product photography, "plate" = colourway plate treatment */
  treatment?: "photo" | "plate";
  description: string;
  features: string[];
  sourceUrl: string;
  placeholderData?: boolean;
  badge?: string;
}

/* ------------------------------------------------------------------ */
/* helpers                                                             */
/* ------------------------------------------------------------------ */

const wix = (id: string) =>
  `https://static.wixstatic.com/media/${id}/v1/fill/w_1100,h_1375,al_c,q_90,enc_auto/${id}`;

/* ------------------------------------------------------------------ */
/* collections                                                         */
/* ------------------------------------------------------------------ */

export interface CollectionMeta {
  id: CollectionId;
  name: string;
  path: string;
  plate: string;
  fallback: string;
  folio: string;
  blurb: string;
  intro: string;
}

export const COLLECTIONS: CollectionMeta[] = [
  {
    id: "breeches",
    name: "Breeches",
    path: "/collections/breeches",
    plate: "images/plate-breeches.jpg",
    fallback: "images/plate-breeches.jpg",
    folio: "I",
    blurb: "Performance compression breeches. Comfortable, flattering silhouettes.",
    intro:
      "Equestrian sports are hard enough … your breeches don't need to be. The designs are inspired by classic equestrian styles, but with a modern twist — compression, four-way stretch, breathable and moisture-wicking fabrics that are comfortable and flattering on every body.",
  },
  {
    id: "belts",
    name: "Belts",
    path: "/collections/belts",
    plate: "images/plate-belts.jpg",
    fallback: "images/plate-belts.jpg",
    folio: "II",
    blurb: "Signature equestrian belts. Distinctive colors and buckle finishes.",
    intro:
      "Our signature buckle, designed in-house and protected by design patent applications filed in July 2025. Paired with distinctive leather colours and a choice of buckle finishes — the finishing line of every THEO outfit.",
  },
  {
    id: "shirts",
    name: "Shirts",
    path: "/collections/shirts",
    plate: "images/plate-shirts.jpg",
    fallback: "images/plate-shirts.jpg",
    folio: "III",
    blurb: "Fashion-forward riding tops. Designed to complement THEO riding apparel.",
    intro:
      "Custom-designed shirts tailored to pair perfectly with THEO riding pants and belts. Sizing is consistent with most major brands — if you typically wear a medium, you'll likely wear a medium with us.",
  },
  {
    id: "accessories",
    name: "Accessories",
    path: "/collections/accessories",
    plate: "images/plate-accessories.jpg",
    fallback: "images/plate-accessories.jpg",
    folio: "IV",
    blurb: "THEO caps, totes, and additional accessories.",
    intro:
      "Caps, totes and the small things that carry a day at the barn. Quietly branded, made to be used, and designed to sit alongside everything else in the collection.",
  },
];

export const getCollection = (id: string) =>
  COLLECTIONS.find((c) => c.id === id);

/* ------------------------------------------------------------------ */
/* breeches — Pro-Form compression, $209                               */
/* colourway plate treatment (see treatment: "plate")                  */
/* ------------------------------------------------------------------ */

const BREECH_SIZES = ["XS", "S", "M", "L", "XL"];

const breechesBase = {
  collection: "breeches" as const,
  category: "Pro-Form Compression Breech",
  price: 209,
  sizes: BREECH_SIZES,
  sizesArePlaceholder: true,
  image: "images/plate-breeches.jpg",
  hoverImage: "images/performance.jpg",
  fallback: "images/plate-breeches.jpg",
  treatment: "plate" as const,
  sourceUrl: "https://www.theoequestrian.com/breechcollection",
  placeholderData: true,
  badge: "Bestseller",
  features: [
    "Pro-Form technical fabric",
    "Comfortable compression",
    "Four-way stretch",
    "Breathable, moisture-wicking",
    "Flattering, sculpting silhouette",
  ],
};

const breechCopy = (color: string) =>
  `THEO Pro-Form compression breech in ${color}. Engineered with innovative technical fabric that combines compression, four-way stretch, breathability and moisture-wicking comfort to support riders through every ride — polished enough to wear long after the last class of the day.`;

export const BREECHES: Product[] = [
  { id: "b1", handle: "molly-pro-form-moss-green-compression-breech", title: "Molly Pro-Form Moss Green Compression Breech", colors: [{ name: "Moss Green", hex: "#5B6B4E" }], ...breechesBase, description: breechCopy("Moss Green") },
  { id: "b2", handle: "brandy-pro-form-bordeaux-compression-breech", title: "Brandy Pro-Form Bordeaux Compression Breech", colors: [{ name: "Bordeaux", hex: "#6B2B34" }], ...breechesBase, description: breechCopy("Bordeaux") },
  { id: "b3", handle: "nataly-pro-form-navy-compression-breech", title: "Nataly Pro-Form Navy Compression Breech", colors: [{ name: "Navy", hex: "#2B3552" }], ...breechesBase, description: breechCopy("Navy") },
  { id: "b4", handle: "bianca-pro-form-black-compression-breech", title: "Bianca Pro-Form Black Compression Breech", colors: [{ name: "Black", hex: "#242424" }], ...breechesBase, description: breechCopy("Black") },
  { id: "b5", handle: "scarlet-pro-form-sand-compression-breech", title: "Scarlet Pro-Form Sand Compression Breech", colors: [{ name: "Sand", hex: "#C7B393" }], ...breechesBase, description: breechCopy("Sand") },
  { id: "b6", handle: "charlie-pro-form-chestnut-compression-breech", title: "Charlie Pro-Form Chestnut Compression Breech", colors: [{ name: "Chestnut", hex: "#7A4A2C" }], ...breechesBase, description: breechCopy("Chestnut") },
  { id: "b7", handle: "giselle-pro-form-gray-compression-breech", title: "Giselle Pro-Form Gray Compression Breech", colors: [{ name: "Gray", hex: "#8B8C88" }], ...breechesBase, description: breechCopy("Gray") },
  { id: "b8", handle: "willow-pro-form-white-compression-breech", title: "Willow Pro-Form White Compression Breech", colors: [{ name: "White", hex: "#E9E6DC" }], ...breechesBase, description: breechCopy("White") },
];

/* ------------------------------------------------------------------ */
/* belts — $49, real product photography                               */
/* ------------------------------------------------------------------ */

const beltBase = {
  collection: "belts" as const,
  category: "Signature Equestrian Belt",
  price: 49,
  sizes: null,
  treatment: "photo" as const,
  fallback: "images/plate-belts.jpg",
  sourceUrl: "https://www.theoequestrian.com/belts",
  features: [
    "Signature THEO buckle design",
    "Slim equestrian strap",
    "Distinctive colour and finish combinations",
    "Designed to sit flat under a show belt loop",
  ],
  description:
    "The signature THEO Equestrian belt — a slim strap finished with our own buckle design, filed for design patent in July 2025. Colour and buckle finish are the whole point: build the outfit around it.",
};

const belt = (
  id: string,
  handle: string,
  color: string,
  hex: string,
  buckle: string,
  img: string
): Product => ({
  id,
  handle,
  title: `THEO Equestrian Belt — ${color} with ${buckle} Buckle`,
  colors: [{ name: `${color} / ${buckle}`, hex }],
  image: wix(img),
  hoverImage: "images/plate-belts.jpg",
  ...beltBase,
  description: `${beltBase.description} Shown here in ${color} with a ${buckle.toLowerCase()} buckle.`,
});

export const BELTS: Product[] = [
  belt("belt1", "theo-equestrian-belt-blush-pink-with-rose-gold-buckle", "Blush Pink", "#E0B3B0", "Rose Gold", "29388e_ee7a513a6edb46b8b2f85ca1fd1c61f1~mv2.jpg"),
  belt("belt2", "theo-equestrian-belt-sage-with-gold-buckle", "Sage", "#A8B79E", "Gold", "29388e_79906196e8a449a09c402a5f9354ce70~mv2.jpeg"),
  belt("belt3", "theo-equestrian-belt-classic-navy-with-silver-buckle", "Classic Navy", "#2B3552", "Silver", "29388e_e256b805d7874bf2841927dbe9236efd~mv2.jpeg"),
  belt("belt4", "theo-equestrian-belt-black-with-gold-buckle", "Black", "#232323", "Gold", "29388e_df4beef61f6946259354da651cfa8a94~mv2.jpeg"),
  belt("belt5", "theo-equestrian-belt-ivy-with-gunmetal-buckle", "Ivy", "#46543F", "Gunmetal", "29388e_9416acbec6e14ada9d1d8a4e5e054b7e~mv2.jpeg"),
];

/* ------------------------------------------------------------------ */
/* shirts — $109, real product photography                             */
/* ------------------------------------------------------------------ */

const shirtBase = {
  collection: "shirts" as const,
  category: "Performance Riding Top",
  price: 109,
  sizes: ["XS", "S", "M", "L", "XL"],
  treatment: "photo" as const,
  fallback: "images/plate-shirts.jpg",
  sourceUrl: "https://www.theoequestrian.com/shirts",
  features: [
    "Custom-designed to pair with THEO riding pants and belts",
    "Sizing consistent with most major brands",
    "Free exchanges on unworn shirts in original packaging",
  ],
  description:
    "Custom-designed shirts tailored to pair perfectly with THEO riding pants and belts. Our sizing is consistent with most major brands — if you typically wear a medium, you'll likely wear a medium with us.",
};

const shirt = (
  id: string,
  handle: string,
  name: string,
  hex: string,
  img: string,
  hover: string,
  extra?: string
): Product => ({
  id,
  handle,
  title: name,
  colors: [{ name: "As shown", hex }],
  image: wix(img),
  hoverImage: wix(hover),
  ...shirtBase,
  description: `${shirtBase.description}${extra ? " " + extra : ""}`,
});

export const SHIRTS: Product[] = [
  shirt("s1", "theo-tranquility-shirt", "THEO Tranquility Shirt", "#EFE9DD", "29388e_a05a3853a65f4749b5037c147fc4517e~mv2.jpg", "29388e_fe95aec49fc54769a4be1df9e454b720~mv2.jpg"),
  shirt("s2", "theo-navy-white-filigree-short-sleeve-shirt", "THEO Navy White Filigree Short Sleeve Shirt", "#2B3552", "29388e_f3fed6bd3d304f76a0c092e37b14d993~mv2.png", "29388e_0b25331706f54a0c9b0c0d1c107d0844~mv2.png"),
  shirt("s3", "theo-navy-white-filigree-shirt", "THEO Navy White Filigree Shirt", "#2B3552", "29388e_89ed8c9681ad4023bfc3b10f7ae156f3~mv2.jpg", "29388e_3f8fac6365d346bcad46ae71ba2badf6~mv2.jpg"),
  shirt("s4", "theo-blush-ombre-shirt", "THEO Blush Ombre Shirt", "#DFB9BC", "29388e_777b1b05e08f44319be0d637286822b6~mv2.jpg", "29388e_96f1a80f07db452ba4897f6842e60505~mv2.jpg"),
  shirt("s5", "theo-shades-of-gray-shirt", "THEO Shades of Gray Shirt", "#8B8C88", "29388e_5d358dd4d28c4f3f9f894b01dbda49ce~mv2.jpg", "29388e_abf72922c1d54b14b7d46398e6c38ca7~mv2.jpg"),
];

/* ------------------------------------------------------------------ */
/* accessories — caps $29, tote $24                                     */
/* ------------------------------------------------------------------ */

const accBase = {
  collection: "accessories" as const,
  category: "THEO Accessory",
  sizes: null,
  treatment: "photo" as const,
  fallback: "images/plate-accessories.jpg",
  sourceUrl: "https://www.theoequestrian.com/accessories",
  features: ["THEO branded", "Everyday barn-to-town essentials", "Gift ready"],
  description:
    "THEO caps and totes — the quiet finishing pieces of the collection, made to be carried from the early mornings at the barn to everything that follows.",
};

const acc = (
  id: string,
  handle: string,
  title: string,
  price: number,
  hex: string,
  crop: string
): Product => ({
  id,
  handle,
  title,
  price,
  colors: [{ name: title.replace("THEO ", ""), hex }],
  image: "images/plate-accessories.jpg",
  hoverImage: "images/stable.jpg",
  crop,
  ...accBase,
} as Product);

export const ACCESSORIES: Product[] = [
  acc("a1", "theo-cap-black", "THEO Cap — Black", 29, "#232323", "50% 34%"),
  acc("a2", "theo-cap-navy", "THEO Cap — Navy", 29, "#2B3552", "50% 56%"),
  acc("a3", "theo-cap-white", "THEO Cap — White", 29, "#EFEDE6", "30% 46%"),
  acc("a4", "theo-tote", "THEO Tote", 24, "#D9CFBC", "70% 50%"),
];

export const PRODUCTS: Product[] = [
  ...BREECHES,
  ...BELTS,
  ...SHIRTS,
  ...ACCESSORIES,
];

export const byHandle = (handle?: string) =>
  PRODUCTS.find((p) => p.handle === handle);

export const byCollection = (id: string) =>
  PRODUCTS.filter((p) => p.collection === id);

export const featured = () => [
  BREECHES[0],
  BELTS[1],
  BREECHES[2],
  SHIRTS[0],
  BREECHES[4],
  BELTS[3],
  ACCESSORIES[0],
  BREECHES[6],
];

/* ------------------------------------------------------------------ */
/* editorial content                                                   */
/* ------------------------------------------------------------------ */

export const LOOKBOOK = [
  {
    id: "navy-white",
    title: "Navy & White",
    caption: "Swoon-worthy navy & white — filigree, on point.",
    image: wix("29388e_80885c0043b748d7be2c0592e9f5ab26~mv2.jpg"),
    fallback: "images/lookbook-1.jpg",
    href: "/collections/shirts",
    shop: "Shop Navy & White",
  },
  {
    id: "pink-blue",
    title: "Pink / Blue Ombre",
    caption: "Ombre colour, softened edges, long light.",
    image: wix("29388e_3169ba2f897a4f33968557df3b0b85d4~mv2.png"),
    fallback: "images/vibe.jpg",
    href: "/collections/shirts",
    shop: "Shop Pink / Blue",
  },
  {
    id: "gray-black",
    title: "Gray / Black Ombre",
    caption: "Monochrome with a little bit of trouble.",
    image: wix("29388e_aead32bd4a80436bb6e406cc0be30742~mv2.jpeg"),
    fallback: "images/plate-breeches.jpg",
    href: "/collections/breeches",
    shop: "Shop Gray / Black",
  },
  {
    id: "third-wing",
    title: "3rd Wing",
    caption: "A dressage line, drawn across the sand.",
    image: wix("29388e_11e0d27108b3480586eadc7ef204f032~mv2.png"),
    fallback: "images/performance.jpg",
    href: "/collections/breeches",
    shop: "Shop 3rd Wing",
  },
  {
    id: "at-the-barn",
    title: "First Ride, Sunrise",
    caption: "Apparel that transitions from the first ride to the last event.",
    image: "images/lookbook-1.jpg",
    fallback: "images/lookbook-1.jpg",
    href: "/collections/breeches",
    shop: "Shop the Collection",
  },
  {
    id: "detail",
    title: "The Finish",
    caption: "Buckle, seam, stitch — where the day is won.",
    image: wix("29388e_cc8664925ebf4e65b8c24582deeb4c71~mv2.png"),
    fallback: "images/plate-belts.jpg",
    href: "/collections/belts",
    shop: "Shop Belts",
  },
];

export const VIBE_POSTS = [
  {
    id: "v1",
    image: "images/vibe.jpg",
    caption: "Season opener — Wellington, Florida",
    tag: "Events",
  },
  {
    id: "v2",
    image: wix("29388e_e85b75d956d14159a41fe0ef35cb649b~mv2.jpg"),
    fallback: "images/hero.jpg",
    caption: "Down the centre line — dressage at its finest",
    tag: "In the Saddle",
  },
  {
    id: "v3",
    image: wix("11062b_553382fb56d1418ab00c342fe42dd0ce~mv2.jpg"),
    fallback: "images/stable.jpg",
    caption: "Early mornings, long days, polished afterwards",
    tag: "Lifestyle",
  },
  {
    id: "v4",
    image: "images/founder.jpg",
    caption: "Sydney & Theo — the reason for the name",
    tag: "Founder",
  },
  {
    id: "v5",
    image: wix("29388e_b4fd89b54752465e945cd23b15ec1654~mv2.jpg"),
    fallback: "images/performance.jpg",
    caption: "Black dressage horse, detail study",
    tag: "Craft",
  },
  {
    id: "v6",
    image: "images/stable.jpg",
    caption: "Alpharetta, Georgia — home base",
    tag: "Home",
  },
];

export const SPONSORSHIPS = [
  "Third-year sponsor of NAYC",
  "Second-year sponsor of the Festival of Champions",
  "Sponsor of the inaugural Grand Prix Championships",
  "High-point awards supporter",
  "Flightline Shows",
  "SLDA",
  "Tryon",
  "Bouckaert Farms",
];

export const ANNOUNCEMENTS = [
  "Complimentary shipping on all orders",
  "The Pro-Form compression breech collection — eight colourways",
  "Wellington, Florida — December through April 1",
];

export const SEASONAL = [
  { place: "Wellington, Florida", dates: "December through April 1" },
  { place: "Alpharetta, Georgia", dates: "April through November" },
];

export const CONTACT = {
  email: "info@theoequestrian.com",
  phone: "470-222-9453",
  address: ["THEO Equestrian", "3000 Old Alabama Rd.", "Suite 119-501", "Alpharetta, GA 30022"],
  instagram: "https://www.instagram.com/theoequestrian/",
};
