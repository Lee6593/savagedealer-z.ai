"use client";

import { useState } from "react";
import type { Product } from "@/lib/products";
import { useCart } from "@/lib/cart";
import { money, STORE } from "@/lib/config";

// ---------------------------------------------------------------------------
// Product-page add-to-cart block: quantity stepper + buy button + a Stripe
// express "buy now" that posts a single-item cart straight to checkout.
// ---------------------------------------------------------------------------

export default function AddToCart({ product }: { product: Product }) {
  const { add, open } = useCart();
  const [qty, setQty] = useState(1);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const soldOut = product.stock <= 0;

  async function buyNow() {
    setBusy(true);
    setError(null);
    try {
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ items: [{ slug: product.slug, quantity: qty }] }),
      });
      const data = await res.json();
      if (data.url) {
        window.location.href = data.url;
      } else {
        setError(data.error || "Checkout failed.");
      }
    } catch {
      setError("Network error — please try again.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
      <div style={{ display: "flex", gap: 12, alignItems: "center", flexWrap: "wrap" }}>
        <div className="qty-stepper">
          <button
            onClick={() => setQty((q) => Math.max(1, q - 1))}
            aria-label="Decrease quantity"
          >
            −
          </button>
          <span className="qty-value">{qty}</span>
          <button
            onClick={() => setQty((q) => Math.min(product.stock || 1, q + 1))}
            disabled={qty >= (product.stock || 1)}
            aria-label="Increase quantity"
          >
            +
          </button>
        </div>
        <button
          className="btn btn-gold"
          style={{ flex: 1, minWidth: 180 }}
          disabled={soldOut}
          onClick={() => add(product.slug, qty)}
        >
          {soldOut ? "Sold out" : "Add to cart"}
        </button>
        <button className="btn btn-outline" style={{ flex: 1, minWidth: 180 }} disabled={soldOut || busy} onClick={buyNow}>
          {busy ? "Redirecting…" : "Buy now with Stripe"}
        </button>
      </div>

      <button className="btn btn-ghost" onClick={open} style={{ alignSelf: "flex-start", padding: "6px 10px" }}>
        View cart →
      </button>

      {error && <div className="notice notice-warn">{error}</div>}

      <p className="text-faint" style={{ fontSize: 12.5 }}>
        Free FedEx shipping over {money(STORE.freeShippingThresholdJpy)} — flat{" "}
        {money(STORE.shippingFlatJpy)} below that. Secure payment via Stripe.
      </p>
    </div>
  );
}
