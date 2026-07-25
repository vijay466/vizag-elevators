"use client";

import { useMemo, useState } from "react";
import { Search, X } from "lucide-react";
import { services } from "@/data/services";

export default function ServiceSearchFilter() {
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return services;
    return services.filter((s) => {
      const haystack = [s.title, s.desc, ...s.points].join(" ").toLowerCase();
      return haystack.includes(q);
    });
  }, [query]);

  return (
    <div>
      <div className="relative mx-auto max-w-md">
        <Search size={18} className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-steel-500" />
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search services — e.g. AMC, repair, modernisation…"
          aria-label="Search services"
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

      <p className="mt-4 text-center text-xs text-steel-500" aria-live="polite">
        {filtered.length} of {services.length} services
      </p>

      {filtered.length === 0 ? (
        <div className="mt-14 text-center">
          <p className="text-steel-300">No services match &ldquo;{query}&rdquo;.</p>
          <button onClick={() => setQuery("")} className="btn-outline mt-6">
            Clear search
          </button>
        </div>
      ) : (
        <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((s) => (
            <div key={s.title} className="panel-brushed p-7">
              <s.icon className="text-brass" size={26} strokeWidth={1.5} />
              <h3 className="mt-5 font-display text-xl text-ivory">{s.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-steel-300">{s.desc}</p>
              <ul className="mt-5 space-y-2 border-t border-shaft-line pt-5">
                {s.points.map((p) => (
                  <li key={p} className="text-xs text-steel-500">
                    — {p}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
