import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Product } from "@/data/products";

export default function ProductCard({ product, index }: { product: Product; index: number }) {
  return (
    <Link
      href={`/products/${product.slug}`}
      className="group relative flex flex-col justify-between panel-brushed p-7 transition-colors hover:border-brass focus-ring"
    >
      <div>
        <div className="flex items-start justify-between">
          <span className="font-mono text-xs text-steel-500">{String(index + 1).padStart(2, "0")}</span>
          <ArrowUpRight
            size={18}
            className="text-steel-500 transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-brass"
          />
        </div>
        <h3 className="mt-6 font-display text-xl text-ivory group-hover:text-brass">
          {product.name}
        </h3>
        <p className="mt-2 text-sm text-steel-500">{product.category}</p>
        <p className="mt-4 text-sm leading-relaxed text-steel-300">{product.tagline}</p>
      </div>
    </Link>
  );
}
