// ---------------------------------------------------------------------------
// Store configuration: everything a shop owner may want to tweak lives here.
// ---------------------------------------------------------------------------

export const STORE = {
  name: "Savage Dealer",
  tagline: "Japanese TCG — sealed, graded and shipped from Tokyo",
  description:
    "Factory-sealed Japanese Pokemon, One Piece and graded singles. FedEx International Express shipping from Tokyo. Authenticity guaranteed.",
  currency: "JPY",
  currencySymbol: "¥",
  shippingFlatJpy: 1500,
  freeShippingThresholdJpy: 20000,
  supportEmail: "support@savagedealer.example",
  instagram: "https://instagram.com/",
  twitter: "https://x.com/",
  hotlineNote: "All items ship from Tokyo, Japan. Orders dispatch within 48h.",
} as const;

export function formatJpy(amount: number): string {
  return new Intl.NumberFormat("en-JP", {
    style: "currency",
    currency: "JPY",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
}

export const money = formatJpy;
