"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight, Star } from "lucide-react";
import { testimonials } from "@/data/testimonials";

export default function TestimonialCarousel() {
  const [index, setIndex] = useState(0);
  const t = testimonials[index];

  function next() {
    setIndex((i) => (i + 1) % testimonials.length);
  }
  function prev() {
    setIndex((i) => (i - 1 + testimonials.length) % testimonials.length);
  }

  return (
    <div className="panel-brushed mx-auto max-w-2xl p-8 sm:p-10">
      <div className="flex gap-1 text-brass">
        {Array.from({ length: t.rating }).map((_, i) => (
          <Star key={i} size={16} fill="currentColor" strokeWidth={0} />
        ))}
      </div>
      <p className="mt-5 font-display text-xl leading-relaxed text-ivory sm:text-2xl">
        &ldquo;{t.quote}&rdquo;
      </p>
      <div className="mt-6 flex items-center justify-between">
        <div>
          <p className="text-sm text-ivory">{t.name}</p>
          <p className="text-xs text-steel-500">
            {t.location} · {t.project}
          </p>
        </div>
        <div className="flex gap-2">
          <button
            onClick={prev}
            aria-label="Previous testimonial"
            className="flex h-9 w-9 items-center justify-center border border-shaft-line text-steel-300 hover:border-brass hover:text-brass focus-ring"
          >
            <ChevronLeft size={16} />
          </button>
          <button
            onClick={next}
            aria-label="Next testimonial"
            className="flex h-9 w-9 items-center justify-center border border-shaft-line text-steel-300 hover:border-brass hover:text-brass focus-ring"
          >
            <ChevronRight size={16} />
          </button>
        </div>
      </div>
    </div>
  );
}
