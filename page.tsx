"use client";

// ---------------------------------------------------------------------------
// Full-page cart (also linked from the drawer). Shows the Stripe
// success/cancel banners via ?checkout=success|cancelled query params.
// ---------------------------------------------------------------------------

import Link from "next/link";
import { useEffect, useState } from "react";
import { useCart } from "@/lib/cart";
import { money, STORE } from "@/lib/config";

export default function CartPage() {
  const { detailed, subtotal, shipping, total, setQuantity, remove, clear } = useCart();
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [banner, setBanner] = useState<string | null>(null);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    if (params.get("checkout") === "success") {
      setBanner("Payment succeeded — check your email for the receipt. We'll dispatch from Tokyo within 48h.");
      clear();
    } else if (params.get("checkout") === "cancelled") {
      setBanner("Checkout cancelled — your cart is still here.");
    }
    // Clean the query string so a refresh doesn't re-show the banner.
    if (params.get("checkout")) {
      window.history.replaceState({}, "", "/cart");
    }
  }, [clear]);

  async function handleCheckout() {
    setSubmitting(true);
    setError(null);
    try {
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          items: detailed.map((i) => ({ slug: i.product.slug, quantity: i.quantity })),
        }),
      });
      const data = await res.json();
      if (data.url) {
        window.location.href = data.url;
      } else {
        setError(data.error || "Checkout failed. Please try again.");
      }
    } catch {
      setError("Network error — please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  const freeShippingGap = STORE.freeShippingThresholdJpy - subtotal;

  return (
    <div className="container section">
      <nav className="breadcrumb" aria-label="Breadcrumb">
        <Link href="/">Shop</Link>
        <span>/</span>
        <span className="text-dim">Cart</span>
      </nav>

      <h1 className="section-title">Your Cart</h1>

      {banner && <div className="notice mt-16">{banner}</div>}

      {detailed.length === 0 ? (
        <div className="empty-state">
          <div className="big">✦</div>
          <p>Your cart is empty.</p>
          <Link href="/" className="btn btn-gold mt-16" style={{ display: "inline-flex" }}>
            Continue shopping
          </Link>
        </div>
      ) : (
        <div className="cart-layout">
          <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            {detailed.map(({ product, quantity }) => (
              <div className="cart-row" key={product.slug}>
                <div className="cart-row-thumb">
                  <img src={product.image} alt={product.name} />
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <Link
                    href={`/products/${product.slug}`}
                    style={{ fontWeight: 700, fontSize: 14.5 }}
                  >
                    {product.name}
                  </Link>
                  <div className="text-dim" style={{ fontSize: 13, marginTop: 2 }}>
                    {product.setCode} · {product.condition} · {money(product.priceJpy)} each
                  </div>
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: 12,
                      marginTop: 10,
                      flexWrap: "wrap",
                    }}
                  >
                    <div className="qty-stepper">
                      <button
                        onClick={() => setQuantity(product.slug, quantity - 1)}
                        aria-label={`Decrease ${product.name}`}
                      >
                        −
                      </button>
                      <span className="qty-value">{quantity}</span>
                      <button
                        onClick={() => setQuantity(product.slug, quantity + 1)}
                        disabled={quantity >= product.stock}
                        aria-label={`Increase ${product.name}`}
                      >
                        +
                      </button>
                    </div>
                    <button
                      className="btn btn-ghost"
                      style={{ fontSize: 13, padding: "4px 10px" }}
                      onClick={() => remove(product.slug)}
                    >
                      Remove
                    </button>
                    <strong style={{ marginLeft: "auto", fontSize: 15 }}>
                      {money(product.priceJpy * quantity)}
                    </strong>
                  </div>
                </div>
              </div>
            ))}
            <button className="btn btn-ghost" style={{ alignSelf: "flex-start" }} onClick={clear}>
              Clear cart
            </button>
          </div>

          <aside
            style={{
              background: "var(--bg-card)",
              border: "1px solid var(--border)",
              borderRadius: "var(--radius)",
              padding: 20,
              position: "sticky",
              top: 84,
            }}
          >
            <h2 style={{ fontSize: 16, marginBottom: 16 }}>Summary</h2>
            <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              <div className="summary-row">
                <span>Subtotal</span>
                <strong>{money(subtotal)}</strong>
              </div>
              <div className="summary-row">
                <span>Shipping</span>
                <strong>{shipping === 0 ? "Free" : money(shipping)}</strong>
              </div>
              {freeShippingGap > 0 && (
                <p className="text-faint" style={{ fontSize: 12.5 }}>
                  Add {money(freeShippingGap)} more for free shipping.
                </p>
              )}
              <div className="summary-row summary-total">
                <span>Total</span>
                <span>{money(total)}</span>
              </div>
              {error && <div className="notice notice-warn">{error}</div>}
              <button className="btn btn-gold btn-block" onClick={handleCheckout} disabled={submitting}>
                {submitting ? "Redirecting…" : "Checkout securely"}
              </button>
              <p className="text-faint" style={{ fontSize: 11.5, textAlign: "center" }}>
                Payments handled by Stripe. FedEx Express from Tokyo.
              </p>
            </div>
          </aside>
        </div>
      )}
    </div>
  );
}
