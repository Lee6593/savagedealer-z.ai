// ---------------------------------------------------------------------------
// Product catalogue. This file is the source of truth for the store.
// Prices are JPY and match exactly what Stripe charges.
// Images live in /public/products — add your own photos there and reference
// them as "/products/<file>.jpg".
// ---------------------------------------------------------------------------

export type ProductCondition =
  | "Factory Sealed"
  | "No Shrink"
  | "Damaged Box"
  | "PSA 10";

export type ProductCategory =
  | "Pokemon Boxes"
  | "PSA Graded"
  | "One Piece"
  | "Yu-Gi-Oh";

export interface Product {
  id: string;
  slug: string;
  setCode: string;
  name: string;
  category: ProductCategory;
  condition: ProductCondition;
  priceJpy: number;
  originalPriceJpy?: number;
  stock: number;
  image: string;
  releaseDate: string;
  description: string;
  tags?: string[];
}

export const PRODUCTS: Product[] = [
  {
    id: "sst-psa10-umbreon",
    slug: "psa-10-umbreon-ex-sar-jp",
    setCode: "SV8a",
    name: "PSA 10 Umbreon ex SAR 217/187 Japanese Terastal Festival",
    category: "PSA Graded",
    condition: "PSA 10",
    priceJpy: 50000,
    originalPriceJpy: 58900,
    stock: 3,
    image: "/products/psa10-umbreon.jpg",
    releaseDate: "2024-10-23",
    description:
      "Umbreon ex SAR from Japanese Terastal Festival, graded PSA 10 Gem Mint. Slab ships in a protective sleeve with bubble wrap via FedEx.",
    tags: ["Graded", "Umbreon", "SAR"],
  },
  {
    id: "sst-op18-box",
    slug: "op18-dominance-of-god-booster-box",
    setCode: "OP-18",
    name: "OP-18 The Dominance of God Japanese One Piece Booster Box",
    category: "One Piece",
    condition: "Factory Sealed",
    priceJpy: 6000,
    stock: 25,
    image: "/products/op18-dominance.jpg",
    releaseDate: "2026-11-01",
    description:
      "Factory-sealed Japanese One Piece Card Game booster box containing 24 packs. Ships from Tokyo.",
    tags: ["One Piece"],
  },
  {
    id: "sst-s12a-sealed",
    slug: "s12a-vstar-universe-sealed",
    setCode: "S12A",
    name: "S12A VSTAR Universe Japanese Pokemon Booster Box",
    category: "Pokemon Boxes",
    condition: "Factory Sealed",
    priceJpy: 28000,
    stock: 10,
    image: "/products/s12a-vstar-universe.jpg",
    releaseDate: "2022-12-02",
    description:
      "Factory-sealed S12A VSTAR Universe booster box — 10 packs per box, containing the gorgeous Graded-art trainers.",
    tags: ["VSTAR"],
  },
  {
    id: "sst-s12a-noshrink",
    slug: "s12a-vstar-universe-no-shrink",
    setCode: "S12A",
    name: "S12A VSTAR Universe Japanese Pokemon Booster Box",
    category: "Pokemon Boxes",
    condition: "No Shrink",
    priceJpy: 24000,
    originalPriceJpy: 26519,
    stock: 5,
    image: "/products/s12a-vstar-universe.jpg",
    releaseDate: "2022-12-02",
    description:
      "Shrink wrap removed at retail purchase in Japan. All 10 packs untouched.",
    tags: ["VSTAR", "No Shrink"],
  },
  {
    id: "sst-m7-aura-sealed",
    slug: "m7-aura-seeker-booster-box-sealed",
    setCode: "M7",
    name: "M7 Aura Seeker Booster Box Japanese Pokemon Card",
    category: "Pokemon Boxes",
    condition: "Factory Sealed",
    priceJpy: 5500,
    stock: 42,
    image: "/products/m7-aura-seeker.jpg",
    releaseDate: "2026-11-20",
    description:
      "Factory-sealed Japanese M7 Aura Seeker booster box. 30 packs per box.",
    tags: ["Aura Seeker"],
  },
  {
    id: "sst-m7-aura-noshrink",
    slug: "m7-aura-seeker-booster-box-noshrink",
    setCode: "M7",
    name: "M7 Aura Seeker Booster Box Japanese Pokemon Card",
    category: "Pokemon Boxes",
    condition: "No Shrink",
    priceJpy: 5000,
    stock: 9,
    image: "/products/m7-aura-seeker.jpg",
    releaseDate: "2026-11-20",
    description:
      "Shrink wrap removed. 30 packs per box, all packs sealed inside.",
    tags: ["Aura Seeker", "No Shrink"],
  },
  {
    id: "sst-m6a-sealed",
    slug: "m6a-30th-celebration-booster-box-sealed",
    setCode: "M6a",
    name: "M6a 30th Celebration Booster Box Japanese Pokemon Card",
    category: "Pokemon Boxes",
    condition: "Factory Sealed",
    priceJpy: 13000,
    stock: 18,
    image: "/products/m6a-celebration.jpg",
    releaseDate: "2026-10-23",
    description:
      "100% authentic factory-sealed Japanese 30th Celebration booster box, shipped directly from Tokyo via FedEx.",
    tags: ["30th Celebration"],
  },
  {
    id: "sst-m6a-noshrink",
    slug: "m6a-30th-celebration-booster-box-noshrink",
    setCode: "M6a",
    name: "M6a 30th Celebration Booster Box Japanese Pokemon Card",
    category: "Pokemon Boxes",
    condition: "No Shrink",
    priceJpy: 11000,
    stock: 5,
    image: "/products/m6a-celebration.jpg",
    releaseDate: "2026-10-23",
    description:
      "Shrink wrap removed at retail. All packs inside untouched and sealed.",
    tags: ["30th Celebration", "No Shrink"],
  },
  {
    id: "sst-m6-sealed",
    slug: "m6-storm-emeralda-sealed",
    setCode: "M6",
    name: "M6 Storm Emeralda Booster Box Japanese Pokemon Card",
    category: "Pokemon Boxes",
    condition: "Factory Sealed",
    priceJpy: 6700,
    stock: 5,
    image: "/products/m6a-celebration.jpg",
    releaseDate: "2026-09-26",
    description:
      "Factory-sealed Japanese M6 Storm Emeralda booster box from Tokyo.",
    tags: ["Storm Emeralda"],
  },
  {
    id: "sst-m6-noshrink",
    slug: "m6-storm-emeralda-noshrink",
    setCode: "M6",
    name: "M6 Storm Emeralda Booster Box Japanese Pokemon Card",
    category: "Pokemon Boxes",
    condition: "No Shrink",
    priceJpy: 6300,
    stock: 5,
    image: "/products/m6a-celebration.jpg",
    releaseDate: "2026-09-26",
    description:
      "Shrink removed. Storm Emeralda booster box, packs sealed.",
    tags: ["Storm Emeralda", "No Shrink"],
  },
];

export const CATEGORIES: ProductCategory[] = [
  "Pokemon Boxes",
  "PSA Graded",
  "One Piece",
  "Yu-Gi-Oh",
];

export function getProduct(slug: string): Product | undefined {
  return PRODUCTS.find((p) => p.slug === slug);
}

export function relatedProducts(slug: string, n = 4): Product[] {
  const p = getProduct(slug);
  if (!p) return PRODUCTS.slice(0, n);
  return PRODUCTS.filter((x) => x.slug !== slug && x.category === p.category).slice(0, n);
}
