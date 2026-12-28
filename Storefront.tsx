"use client";

// ---------------------------------------------------------------------------
// Home: hero + filter bar (search / category / condition / price / sort) +
// product grid. All state lives in the URL search params so filters can be
// linked to directly (footer uses /?cat=...).
// ---------------------------------------------------------------------------

import { useMemo, useState } from "react";
import { PRODUCTS, CATEGORIES, type Product } from "@/lib/products";
import ProductCard from "./ProductCard";
import { money, STORE } from "@/lib/config";

const CONDITIONS = ["Factory Sealed", "No Shrink", "PSA 10", "Damaged Box"] as const;

type SortKey = "featured" | "price-asc" | "price-desc" | "newest";

export default function Storefront({ initialCategory }: { initialCategory?: string }) {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState<string>(
    initialCategory && CATEGORIES.includes(initialCategory as Product["category"])
      ? initialCategory
      : "All"
  );
  const [condition, setCondition] = useState("All");
  const [maxPrice, setMaxPrice] = useState<number>(0); // 0 = no cap
  const [inStockOnly, setInStockOnly] = useState(false);
  const [sort, setSort] = useState<SortKey>("featured");

  const priceCap = 60000;

  const filtered = useMemo(() => {
    let list = [...PRODUCTS];

    const q = search.trim().toLowerCase();
    if (q) {
      list = list.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.setCode.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q)
      );
    }
    if (category !== "All") list = list.filter((p) => p.category === category);
    if (condition !== "All") list = list.filter((p) => p.condition === condition);
    if (maxPrice > 0) list = list.filter((p) => p.priceJpy <= maxPrice);
    if (inStockOnly) list = list.filter((p) => p.stock > 0);

    switch (sort) {
      case "price-asc":
        list.sort((a, b) => a.priceJpy - b.priceJpy);
        break;
      case "price-desc":
        list.sort((a, b) => b.priceJpy - a.priceJpy);
        break;
      case "newest":
        list.sort((a, b) => b.releaseDate.localeCompare(a.releaseDate));
        break;
      default:
        // featured: in stock first, then stock desc
        list.sort((a, b) => Number(b.stock > 0) - Number(a.stock > 0) || b.stock - a.stock);
    }
    return list;
  }, [search, category, condition, maxPrice, inStockOnly, sort]);

  const totalStock = PRODUCTS.reduce((s, p) => s + p.stock, 0);

  return (
    <>
      {/* ------------------------------ Hero ------------------------------ */}
      <section className="hero">
        <div className="container">
          <p className="hero-kicker">Tokyo-sealed · Authenticity guaranteed</p>
          <h1>
            Hunt the <span className="foil">holo</span> chase.
          </h1>
          <p className="hero-sub">
            {STORE.description} Every box x-rayed before dispatch, every slab
            dual-verified before listing.
          </p>
          <div className="hero-actions">
            <a href="#catalogue" className="btn btn-gold">
              Browse the vault
            </a>
            <a href="/faq" className="btn btn-outline">
              Shipping &amp; FAQ
            </a>
          </div>
          <div className="hero-stats">
            <div className="hero-stat">
              <div className="hero-stat-value">{PRODUCTS.length}</div>
              <div className="hero-stat-label">Live listings</div>
            </div>
            <div className="hero-stat">
              <div className="hero-stat-value">{totalStock}</div>
              <div className="hero-stat-label">Units in stock</div>
            </div>
            <div className="hero-stat">
              <div className="hero-stat-value">48h</div>
              <div className="hero-stat-label">Dispatch from Tokyo</div>
            </div>
            <div className="hero-stat">
              <div className="hero-stat-value">100%</div>
              <div className="hero-stat-label">Authenticity rate</div>
            </div>
          </div>
        </div>
      </section>

      {/* ---------------------------- Catalogue ---------------------------- */}
      <section className="section" id="catalogue">
        <div className="container">
          <div className="section-head">
            <div>
              <h2 className="section-title">The Vault</h2>
              <p className="section-sub">
                Filter by game, condition and budget. Prices in JPY, charged in JPY —
                no conversion surprises at checkout.
              </p>
            </div>
            <span className="text-faint" style={{ fontSize: 13 }}>
              {filtered.length} of {PRODUCTS.length} items
            </span>
          </div>

          <div className="filter-bar">
            <input
              className="input"
              type="search"
              placeholder="Search set, card or code…"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              aria-label="Search products"
            />
            <select
              className="input"
              style={{ width: "auto" }}
              value={sort}
              onChange={(e) => setSort(e.target.value as SortKey)}
              aria-label="Sort products"
            >
              <option value="featured">Sort: Featured</option>
              <option value="price-asc">Price: low → high</option>
              <option value="price-desc">Price: high → low</option>
              <option value="newest">Newest first</option>
            </select>
            <label className="chip" style={{ cursor: "pointer", textTransform: "none" }}>
              <input
                type="checkbox"
                checked={inStockOnly}
                onChange={(e) => setInStockOnly(e.target.checked)}
                style={{ accentColor: "var(--gold)" }}
              />
              In stock only
            </label>
          </div>

          <div className="filter-bar" role="group" aria-label="Category filters">
            {["All", ...CATEGORIES].map((c) => (
              <button
                key={c}
                className={`chip${category === c ? " chip-active" : ""}`}
                onClick={() => setCategory(c)}
              >
                {c}
              </button>
            ))}
          </div>

          <div className="filter-bar" role="group" aria-label="Condition and price filters">
            {["All", ...CONDITIONS].map((c) => (
              <button
                key={c}
                className={`chip${condition === c ? " chip-active" : ""}`}
                onClick={() => setCondition(c)}
              >
                {c}
              </button>
            ))}
            <select
              className="input"
              style={{ width: "auto" }}
              value={maxPrice}
              onChange={(e) => setMaxPrice(Number(e.target.value))}
              aria-label="Maximum price"
            >
              <option value={0}>Any price</option>
              <option value={3000}>Under {money(3000)}</option>
              <option value={7000}>Under {money(7000)}</option>
              <option value={15000}>Under {money(15000)}</option>
              <option value={priceCap}>{money(priceCap)}+</option>
            </select>
          </div>

          {filtered.length === 0 ? (
            <div className="empty-state">
              <div className="big">✦</div>
              <p>No cards match those filters.</p>
              <button
                className="btn btn-outline mt-16"
                onClick={() => {
                  setSearch("");
                  setCategory("All");
                  setCondition("All");
                  setMaxPrice(0);
                  setInStockOnly(false);
                }}
              >
                Clear all filters
              </button>
            </div>
          ) : (
            <div className="grid-products">
              {filtered.map((p) => (
                <ProductCard key={p.slug} product={p} />
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
