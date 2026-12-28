import type { Metadata } from "next";
import Link from "next/link";
import { STORE } from "@/lib/config";
import { money } from "@/lib/config";

export const metadata: Metadata = {
  title: "FAQ & Shipping",
  description: `Shipping, payments and authenticity FAQ for ${STORE.name}.`,
};

const FAQS: { q: string; a: string }[] = [
  {
    q: "How fast do orders ship?",
    a: "Every order dispatches from Tokyo within 48 hours via FedEx International Express. Tracking is emailed to you automatically the moment the label is printed.",
  },
  {
    q: "How much is shipping?",
    a: `A flat ${money(STORE.shippingFlatJpy)} worldwide. Orders over ${money(
      STORE.freeShippingThresholdJpy
    )} ship free — the cart tells you how close you are.`,
  },
  {
    q: "What payment methods do you take?",
    a: "All major credit and debit cards via Stripe Checkout. We never see or store your card details — Stripe handles them end to end.",
  },
  {
    q: "Why are prices in JPY?",
    a: "We buy our stock in yen and charge in yen with no FX markup baked in. Your bank converts at their own rate, which is nearly always better than an embedded margin.",
  },
  {
    q: "Are the boxes really sealed?",
    a: "'Factory Sealed' means the shrink wrap is intact from the Japanese distributor. 'No Shrink' items are honestly labelled: wrap removed at retail purchase in Japan, with all packs inside untouched. Boxes are x-ray-verified before dispatch.",
  },
  {
    q: "What about graded cards?",
    a: "PSA 10 slabs ship in a protective sleeve, double-boxed, fully insured. We list only slabs we've physically verified — slab number, cert and grade all match the listing.",
  },
  {
    q: "Returns?",
    a: "Sealed product can be returned unopened within 14 days of delivery; return shipping from outside Japan is at the buyer's cost. Graded slabs are final sale unless the item doesn't match the listing.",
  },
  {
    q: "Do you take requests for specific cards?",
    a: `Yes — email ${STORE.supportEmail} with the set code and card you're hunting and we'll keep an eye out during our weekly Tokyo runs.`,
  },
];

export default function FaqPage() {
  return (
    <div className="container section">
      <nav className="breadcrumb" aria-label="Breadcrumb">
        <Link href="/">Shop</Link>
        <span>/</span>
        <span className="text-dim">FAQ</span>
      </nav>

      <h1 className="section-title">FAQ &amp; Shipping</h1>
      <p className="section-sub mt-8">
        The short version: dispatch in 48h from Tokyo, FedEx tracked,
        {` flat ${money(STORE.shippingFlatJpy)} shipping (${money(STORE.freeShippingThresholdJpy)}+ is free).`}
      </p>

      <div className="mt-24" style={{ display: "flex", flexDirection: "column", gap: 10 }}>
        {FAQS.map((f, i) => (
          <details
            key={i}
            style={{
              background: "var(--bg-card)",
              border: "1px solid var(--border)",
              borderRadius: "var(--radius-sm)",
              padding: "14px 18px",
            }}
          >
            <summary
              style={{
                cursor: "pointer",
                fontWeight: 700,
                fontSize: 15,
                listStyle: "none",
              }}
            >
              {f.q}
            </summary>
            <p className="text-dim" style={{ fontSize: 14.5, marginTop: 10 }}>
              {f.a}
            </p>
          </details>
        ))}
      </div>

      <p className="text-faint mt-24" style={{ fontSize: 13 }}>
        Still stuck? Email{" "}
        <a href={`mailto:${STORE.supportEmail}`} style={{ color: "var(--gold-soft)" }}>
          {STORE.supportEmail}
        </a>{" "}
        — replies within one business day.
      </p>
    </div>
  );
}
