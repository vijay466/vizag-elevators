"use client";

import { useMemo, useState } from "react";
import ProductCard from "@/components/ProductCard";
import type { Product } from "@/data/products";

export default function ProductFilter({ products }: { products: Product[] }) {
  const categories = useMemo(
    () => ["All", ...Array.from(new Set(products.map((p) => p.category)))],
    [products]
  );
  const [active, setActive] = useState("All");

  const filtered =
    active === "All" ? products : products.filter((p) => p.category === active);

  return (
    <div>
      <div
        role="tablist"
        aria-label="Filter products by category"
        className="flex flex-wrap gap-2"
      >
        {categories.map((cat) => {
          const isActive = cat === active;
          return (
            <button
              key={cat}
              role="tab"
              aria-selected={isActive}
              onClick={() => setActive(cat)}
              className={`focus-ring border px-4 py-2 text-sm transition-colors ${
                isActive
                  ? "border-brass bg-brass text-shaft"
                  : "border-shaft-line text-steel-300 hover:border-brass hover:text-brass"
              }`}
            >
              {cat}
            </button>
          );
        })}
      </div>

      <p className="mt-6 text-xs text-steel-500" aria-live="polite">
        Showing {filtered.length} of {products.length} product
        {products.length === 1 ? "" : "s"}
      </p>

      <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((p) => {
          const index = products.findIndex((prod) => prod.slug === p.slug);
          return <ProductCard key={p.slug} product={p} index={index} />;
        })}
      </div>

      {filtered.length === 0 && (
        <p className="mt-10 text-sm text-steel-500">
          No products in this category yet. Try another filter.
        </p>
      )}
    </div>
  );
}
