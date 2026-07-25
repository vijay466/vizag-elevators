"use client";

import { useMemo, useState } from "react";
import { Search, X } from "lucide-react";
import ProductCard from "@/components/ProductCard";
import { products } from "@/data/products";

const categories = ["All", ...Array.from(new Set(products.map((p) => p.category)))];

export default function ProductSearchFilter() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return products.filter((p) => {
      const matchesCategory = category === "All" || p.category === category;
      if (!matchesCategory) return false;
      if (!q) return true;
      const haystack = [p.name, p.category, p.tagline, p.description, ...p.features, ...p.idealFor]
        .join(" ")
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [query, category]);

  return (
    <div>
      <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative w-full sm:max-w-sm">
          <Search size={18} className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-steel-500" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search products — e.g. MRL, hospital, glass…"
            aria-label="Search products"
            className="w-full border border-shaft-line bg-shaft-panel py-3 pl-11 pr-11 text-sm text-ivory placeholder:text-steel-700 focus-ring"
          />
          {query && (
            <button
              onClick={() => setQuery("")}
              aria-label="Clear search"
              className="absolute right-3 top-1/2 -translate-y-1/2 text-steel-500 hover:text-brass focus-ring"
            >
              <X size={16} />
            </button>
          )}
        </div>

        <div className="flex flex-wrap gap-2">
          {categories.map((c) => (
            <button
              key={c}
              onClick={() => setCategory(c)}
              aria-pressed={category === c}
              className={`border px-4 py-2 text-xs transition-colors focus-ring ${
                category === c
                  ? "border-brass bg-brass text-shaft"
                  : "border-shaft-line text-steel-300 hover:border-brass hover:text-brass"
              }`}
            >
              {c}
            </button>
          ))}
        </div>
      </div>

      <p className="mt-6 text-xs text-steel-500" aria-live="polite">
        {filtered.length} of {products.length} products
      </p>

      {filtered.length === 0 ? (
        <div className="mt-14 text-center">
          <p className="text-steel-300">
            No products match {query ? `"${query}"` : "this filter"}.
          </p>
          <button
            onClick={() => {
              setQuery("");
              setCategory("All");
            }}
            className="btn-outline mt-6"
          >
            Reset search &amp; filter
          </button>
        </div>
      ) : (
        <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((p, i) => (
            <ProductCard key={p.slug} product={p} index={i} />
          ))}
        </div>
      )}
    </div>
  );
}
