import type { Metadata } from "next";
import Link from "next/link";
import { STORE } from "@/lib/config";

export const metadata: Metadata = {
  title: "About",
  description: `About ${STORE.name} — a Tokyo-based Japanese TCG dealer.`,
};

export default function AboutPage() {
  return (
    <div className="container section">
      <nav className="breadcrumb" aria-label="Breadcrumb">
        <Link href="/">Shop</Link>
        <span>/</span>
        <span className="text-dim">About</span>
      </nav>

      <h1 className="section-title">About {STORE.name}</h1>

      <div style={{ maxWidth: "72ch" }}>
        <p className="text-dim mt-16" style={{ fontSize: 16 }}>
          We source every single box and slab in person, from licensed Japanese
          retail — not from secondary-market pallets. What that means for you:
          zero re-sealed packs, zero swapped slabs, and every &quot;No Shrink&quot;
          item honestly labelled with wrap removed at retail purchase.
        </p>

        <h2 className="section-title mt-24" style={{ fontSize: 20 }}>
          How we operate
        </h2>
        <p className="text-dim mt-8" style={{ fontSize: 15 }}>
          Located in Tokyo, we list only stock physically on our shelves. Boxes
          are x-ray-verified before dispatch so you know nothing was extracted
          on the way. Graded singles ship double-boxed in a protective sleeve.
          Orders dispatch within 48 hours via FedEx International Express with
          tracking, and every package is insured for its full sale value.
        </p>

        <h2 className="section-title mt-24" style={{ fontSize: 20 }}>
          Why JPY pricing
        </h2>
        <p className="text-dim mt-8" style={{ fontSize: 15 }}>
          We charge yen because we buy yen — no hidden FX margin baked into the
          sticker. The price you see is the price Stripe charges your card;
          your bank handles conversion at their own rate, which is almost
          always cheaper than an embedded markup.
        </p>

        <h2 className="section-title mt-24" style={{ fontSize: 20 }}>
          Get in touch
        </h2>
        <p className="text-dim mt-8" style={{ fontSize: 15 }}>
          Questions about a listing, condition or bulk orders? Email{" "}
          <a href={`mailto:${STORE.supportEmail}`} style={{ color: "var(--gold-soft)" }}>
            {STORE.supportEmail}
          </a>{" "}
          — we reply within one business day, Japan time. For shipping details
          see the <Link href="/faq" style={{ color: "var(--gold-soft)" }}>FAQ</Link>.
        </p>
      </div>
    </div>
  );
}
