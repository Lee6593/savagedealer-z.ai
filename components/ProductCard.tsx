"use client";

// ---------------------------------------------------------------------------
// Product card: image, set code badge, condition badge, price + optional
// strike-through original, add-to-cart with quantity stepper and toast.
// ---------------------------------------------------------------------------

import Link from "next/link";
import { useState } from "react";
import type { Product } from "@/lib/products";
import { useCart } from "@/lib/cart";
import { money } from "@/lib/config";

function ConditionBadge({ condition }: { condition: Product["condition"] }) {
  if (condition === "Factory Sealed") return <span className="badge badge-sealed">Sealed</span>;
  if (condition === "PSA 10") return <span className="badge badge-graded">PSA 10</span>;
  if (condition === "No Shrink") return <span className="badge badge-noshrink">No Shrink</span>;
  return <span className="badge badge-soldout">{condition}</span>;
}

export default function ProductCard({ product }: { product: Product }) {
  const { add } = useCart();
  const [qty, setQty] = useState(1);
  const [toast, setToast] = useState<string | null>(null);

  const soldOut = product.stock <= 0;
  const discounted = product.originalPriceJpy && product.originalPriceJpy > product.priceJpy;

  function handleAdd() {
    add(product.slug, qty);
    setToast(`Added ${qty} × ${product.setCode} to cart`);
    setTimeout(() => setToast(null), 1800);
  }

  return (
    <article className={`product-card${soldOut ? " product-card-sold" : ""}`}>
      <Link href={`/products/${product.slug}`} className="card-media" aria-label={product.name}>
        <span className="card-setcode">{product.setCode}</span>
        <img src={product.image} alt={product.name} loading="lazy" />
      </Link>

      <div className="card-body">
        <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
          <ConditionBadge condition={product.condition} />
          {soldOut && <span className="badge badge-soldout">Sold out</span>}
        </div>

        <Link href={`/products/${product.slug}`} className="card-title">
          {product.name}
        </Link>

        <div className="card-price-row">
          <span className="card-price">{money(product.priceJpy)}</span>
          {discounted && (
            <span className="card-price-original">
              {money(product.originalPriceJpy!)}
            </span>
          )}
          {product.stock > 0 && product.stock <= 5 && (
            <span className="text-faint" style={{ fontSize: 12, fontWeight: 700 }}>
              only {product.stock} left
            </span>
          )}
        </div>

        <div style={{ display: "flex", gap: 10, alignItems: "center", marginTop: "auto" }}>
          <div className="qty-stepper">
            <button
              onClick={() => setQty((q) => Math.max(1, q - 1))}
              aria-label={`Decrease quantity for ${product.name}`}
            >
              −
            </button>
            <span className="qty-value">{qty}</span>
            <button
              onClick={() => setQty((q) => Math.min(product.stock || 1, q + 1))}
              disabled={qty >= (product.stock || 1)}
              aria-label={`Increase quantity for ${product.name}`}
            >
              +
            </button>
          </div>
          <button
            className="btn btn-gold"
            style={{ flex: 1, padding: "10px 16px", fontSize: 14 }}
            onClick={handleAdd}
            disabled={soldOut}
          >
            {soldOut ? "Sold out" : "Add to cart"}
          </button>
        </div>
      </div>

      {toast && <div className="toast" role="status">{toast}</div>}
    </article>
  );
}
