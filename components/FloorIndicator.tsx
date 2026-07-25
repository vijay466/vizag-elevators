"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronUp } from "lucide-react";
import { floors } from "@/data/company";

export default function FloorIndicator() {
  const [expanded, setExpanded] = useState(false);
  const pathname = usePathname();

  const active =
    floors.find((f) => f.href !== "/" && pathname.startsWith(f.href)) ??
    floors.find((f) => f.href === "/")!;

  return (
    <div className="fixed bottom-6 right-6 z-40 select-none font-mono">
      {expanded && (
        <div className="mb-3 panel-brushed w-48 p-2 shadow-2xl">
          <p className="eyebrow px-2 pb-2 pt-1 text-steel-500">Panel</p>
          <ul>
            {floors.map((f) => {
              const isActive = f.code === active.code;
              return (
                <li key={f.href}>
                  <Link
                    href={f.href}
                    onClick={() => setExpanded(false)}
                    className={`flex items-center gap-3 px-2 py-2 text-sm transition-colors focus-ring ${
                      isActive
                        ? "text-signal"
                        : "text-steel-300 hover:bg-shaft-raised hover:text-ivory"
                    }`}
                  >
                    <span
                      className={`flex h-6 w-6 items-center justify-center border text-xs ${
                        isActive ? "border-signal text-signal" : "border-steel-700 text-steel-500"
                      }`}
                    >
                      {f.code}
                    </span>
                    {f.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      )}

      <button
        onClick={() => setExpanded(!expanded)}
        aria-expanded={expanded}
        aria-label="Open floor navigation panel"
        className="panel-brushed flex items-center gap-3 px-4 py-3 shadow-2xl focus-ring"
      >
        <span className="text-[0.65rem] text-steel-500 eyebrow leading-none">Floor</span>
        <span className="text-lg text-signal leading-none animate-blink" style={{ animationDuration: "3s" }}>
          {active.code}
        </span>
        <ChevronUp
          size={16}
          className={`text-steel-500 transition-transform ${expanded ? "rotate-180" : ""}`}
        />
      </button>
    </div>
  );
}
