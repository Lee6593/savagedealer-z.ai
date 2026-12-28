"use client";

// ---------------------------------------------------------------------------
// Cart drawer: slides in from the right whenever a product is added or the
// header cart button is pressed. Holds quantity steppers, live totals and
// the checkout action.
// ---------------------------------------------------------------------------

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { useCart } from "@/lib/cart";
import { money, STORE } from "@/lib/config";

export default function CartDrawer() {
  const { isOpen, close, detailed, subtotal, shipping, total, setQuantity, remove } =
    useCart();
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const dialogRef = useRef<HTMLDivElement>(null);

  // Lock body scroll while open + close on Escape.
  useEffect(() => {
    if (!isOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [isOpen, close]);

  if (!isOpen) return null;

  const freeShippingGap = STORE.freeShippingThresholdJpy - subtotal;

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

  return (
    <>
      <div className="drawer-backdrop" onClick={close} aria-hidden="true" />
      <div
        className="drawer"
        role="dialog"
        aria-label="Shopping cart"
        ref={dialogRef}
      >
        <div className="drawer-head">
          <strong style={{ fontSize: 16 }}>Your Cart</strong>
          <button className="btn btn-ghost" onClick={close} aria-label="Close cart">
            ✕
          </button>
        </div>

        <div className="drawer-body">
          {detailed.length === 0 ? (
            <div className="empty-state">
              <div className="big">✦</div>
              <p>Your cart is empty.</p>
              <p className="mt-8">
                <Link href="/" onClick={close} style={{ color: "var(--gold-soft)" }}>
                  Continue shopping →
                </Link>
              </p>
            </div>
          ) : (
            detailed.map(({ product, quantity }) => (
              <div className="cart-row" key={product.slug}>
                <div className="cart-row-thumb">
                  <img src={product.image} alt={product.name} />
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <Link
                    href={`/products/${product.slug}`}
                    onClick={close}
                    style={{
                      display: "block",
                      fontSize: 13.5,
                      fontWeight: 700,
                      whiteSpace: "nowrap",
                      overflow: "hidden",
                      textOverflow: "ellipsis",
                    }}
                  >
                    {product.name}
                  </Link>
                  <div className="text-dim" style={{ fontSize: 12.5, marginTop: 2 }}>
                    {money(product.priceJpy)} · {product.condition}
                  </div>
                  <div style={{ display: "flex", alignItems: "center", gap: 10, marginTop: 8 }}>
                    <div className="qty-stepper">
                      <button
                        onClick={() => setQuantity(product.slug, quantity - 1)}
                        aria-label={`Decrease quantity of ${product.name}`}
                      >
                        −
                      </button>
                      <span className="qty-value">{quantity}</span>
                      <button
                        onClick={() => setQuantity(product.slug, quantity + 1)}
                        disabled={quantity >= product.stock}
                        aria-label={`Increase quantity of ${product.name}`}
                      >
                        +
                      </button>
                    </div>
                    <button
                      className="btn btn-ghost"
                      style={{ fontSize: 12, padding: "4px 8px" }}
                      onClick={() => remove(product.slug)}
                    >
                      Remove
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}

          {detailed.length > 0 && freeShippingGap > 0 && (
            <div className="notice notice-warn" style={{ fontSize: 12.5 }}>
              Add {money(freeShippingGap)} more for free shipping.
            </div>
          )}
        </div>

        {detailed.length > 0 && (
          <div className="drawer-foot">
            <div className="summary-row">
              <span>Subtotal</span>
              <strong>{money(subtotal)}</strong>
            </div>
            <div className="summary-row">
              <span>Shipping</span>
              <strong>{shipping === 0 ? "Free" : money(shipping)}</strong>
            </div>
            <div className="summary-row summary-total">
              <span>Total</span>
              <span>{money(total)}</span>
            </div>
            {error && (
              <div className="notice notice-warn" style={{ fontSize: 12.5 }}>
                {error}
              </div>
            )}
            <button
              className="btn btn-gold btn-block"
              onClick={handleCheckout}
              disabled={submitting}
            >
              {submitting ? "Redirecting…" : "Checkout securely →"}
            </button>
            <p className="text-faint" style={{ fontSize: 11.5, textAlign: "center" }}>
              Payments handled by Stripe. FedEx Express from Tokyo.
            </p>
          </div>
        )}
      </div>
    </>
  );
}
