import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowRight, Check, Download } from "lucide-react";
import { products, getProduct } from "@/data/products";
import EnquiryForm from "@/components/EnquiryForm";
import ProductCard from "@/components/ProductCard";

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const product = getProduct(params.slug);
  if (!product) return {};
  return {
    title: product.name,
    description: product.description,
  };
}

export default function ProductPage({ params }: { params: { slug: string } }) {
  const product = getProduct(params.slug);
  if (!product) notFound();

  const related = products.filter((p) => p.slug !== product.slug).slice(0, 3);

  return (
    <>
      <section className="border-b border-shaft-line px-5 py-24 lg:px-10">
        <div className="mx-auto max-w-7xl">
          <p className="eyebrow mb-6">
            <Link href="/products" className="hover:text-brass focus-ring">Products</Link> / {product.category}
          </p>
          <div className="grid gap-12 lg:grid-cols-[1.2fr_1fr]">
            <div>
              <h1 className="font-display text-4xl leading-tight text-ivory sm:text-5xl">
                {product.name}
              </h1>
              <p className="mt-4 text-lg text-brass">{product.tagline}</p>
              <p className="mt-6 max-w-xl text-steel-300 leading-relaxed">{product.description}</p>
              <div className="mt-8 flex flex-wrap gap-4">
                <a href="#enquire" className="btn-primary">
                  Request a Quote <ArrowRight size={16} />
                </a>
                <Link href="/products" className="btn-outline">
                  Compare Categories
                </Link>
              </div>
            </div>
            <div className="panel-brushed p-8">
              <p className="eyebrow mb-5 text-steel-500">Specifications</p>
              <dl className="space-y-4">
                {product.specs.map((s) => (
                  <div key={s.label} className="flex items-baseline justify-between gap-4 border-b border-shaft-line pb-3">
                    <dt className="text-sm text-steel-500">{s.label}</dt>
                    <dd className="text-right font-mono text-sm text-ivory">{s.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-shaft-line bg-shaft-panel px-5 py-24 lg:px-10">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-2">
          <div>
            <p className="eyebrow mb-6">Features</p>
            <ul className="space-y-4">
              {product.features.map((f) => (
                <li key={f} className="flex gap-3 text-steel-300">
                  <Check size={18} className="mt-0.5 shrink-0 text-signal" />
                  {f}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="eyebrow mb-6">Ideal For</p>
            <ul className="space-y-4">
              {product.idealFor.map((f) => (
                <li key={f} className="flex gap-3 text-steel-300">
                  <Check size={18} className="mt-0.5 shrink-0 text-brass" />
                  {f}
                </li>
              ))}
            </ul>
            <a
              href="/contact"
              className="mt-8 inline-flex items-center gap-2 text-sm text-signal hover:text-signal-soft focus-ring"
            >
              <Download size={16} /> Download product brochure
            </a>
          </div>
        </div>
      </section>

      <section id="enquire" className="border-b border-shaft-line px-5 py-24 lg:px-10">
        <div className="mx-auto max-w-2xl">
          <p className="eyebrow mb-4">Request a Quote</p>
          <h2 className="font-display text-3xl text-ivory">
            Get pricing for {product.name.toLowerCase()}
          </h2>
          <p className="mt-4 text-steel-300">
            Share a few details about your building and our team will follow up with a
            scoped quotation after a site survey.
          </p>
          <div className="mt-10">
            <EnquiryForm productContext={product.name} />
          </div>
        </div>
      </section>

      <section className="px-5 py-24 lg:px-10">
        <div className="mx-auto max-w-7xl">
          <p className="eyebrow mb-10">Other Categories</p>
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
            {related.map((p, i) => (
              <ProductCard key={p.slug} product={p} index={i} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
