import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getProduct, relatedProducts, PRODUCTS } from "@/lib/products";
import ProductCard from "@/components/ProductCard";
import AddToCart from "@/components/AddToCart";
import { money } from "@/lib/config";

export const dynamicParams = false;

export function generateStaticParams() {
  return PRODUCTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) return { title: "Not found" };
  return {
    title: `${product.setCode} ${product.name}`,
    description: product.description,
  };
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) notFound();

  const related = relatedProducts(slug, 4);
  const soldOut = product.stock <= 0;
  const discounted = product.originalPriceJpy && product.originalPriceJpy > product.priceJpy;

  return (
    <div className="container section">
      <nav className="breadcrumb" aria-label="Breadcrumb">
        <Link href="/">Shop</Link>
        <span>/</span>
        <Link href={`/?cat=${encodeURIComponent(product.category)}`}>{product.category}</Link>
        <span>/</span>
        <span className="text-dim">{product.setCode}</span>
      </nav>

      <div className="detail-grid">
        <div className="detail-media">
          <img src={product.image} alt={product.name} />
        </div>

        <div>
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 14 }}>
            <span className="badge badge-noshrink">{product.category}</span>
            <span className="badge badge-sealed">{product.condition}</span>
            {soldOut && <span className="badge badge-soldout">Sold out</span>}
          </div>

          <h1 style={{ fontSize: "clamp(22px, 3.4vw, 32px)", lineHeight: 1.25, letterSpacing: "-0.01em" }}>
            {product.name}
          </h1>

          <div className="mt-16" style={{ display: "flex", alignItems: "baseline", gap: 12, flexWrap: "wrap" }}>
            <span className="detail-price">{money(product.priceJpy)}</span>
            {discounted && (
              <span className="card-price-original" style={{ fontSize: 16 }}>
                {money(product.originalPriceJpy!)}
              </span>
            )}
            <span className="text-faint" style={{ fontSize: 13 }}>
              Set {product.setCode} · released {product.releaseDate}
            </span>
          </div>

          <p className="text-dim mt-24" style={{ fontSize: 15 }}>
            {product.description}
          </p>

          <dl className="mt-24" style={{ display: "grid", gap: 10, fontSize: 14 }}>
            <div style={{ display: "flex", gap: 12 }}>
              <dt className="text-faint" style={{ width: 110 }}>Condition</dt>
              <dd>{product.condition}</dd>
            </div>
            <div style={{ display: "flex", gap: 12 }}>
              <dt className="text-faint" style={{ width: 110 }}>Stock</dt>
              <dd>
                {soldOut ? (
                  <span className="text-faint">Sold out</span>
                ) : product.stock <= 5 ? (
                  <span style={{ color: "var(--crimson)", fontWeight: 700 }}>
                    Only {product.stock} left
                  </span>
                ) : (
                  `${product.stock} available`
                )}
              </dd>
            </div>
            <div style={{ display: "flex", gap: 12 }}>
              <dt className="text-faint" style={{ width: 110 }}>Ships from</dt>
              <dd>Tokyo, Japan — FedEx International Express</dd>
            </div>
            <div style={{ display: "flex", gap: 12 }}>
              <dt className="text-faint" style={{ width: 110 }}>Authenticity</dt>
              <dd>100% authentic, sourced from Japanese retail</dd>
            </div>
          </dl>

          <div className="mt-24">
            <AddToCart product={product} />
          </div>
        </div>
      </div>

      {related.length > 0 && (
        <section className="section">
          <div className="section-head">
            <h2 className="section-title">More from {product.category}</h2>
          </div>
          <div className="grid-products">
            {related.map((p) => (
              <ProductCard key={p.slug} product={p} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
