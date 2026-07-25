"use client";

import Link from "next/link";
import { useState } from "react";
import { usePathname } from "next/navigation";
import { Menu, X, Phone, ChevronDown } from "lucide-react";
import { company } from "@/data/company";
import { products } from "@/data/products";

const links = [
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Projects", href: "/projects" },
  { label: "Gallery", href: "/gallery" },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/contact" },
];

export default function Nav() {
  const [open, setOpen] = useState(false);
  const [productsOpen, setProductsOpen] = useState(false);
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 border-b border-shaft-line bg-shaft/90 backdrop-blur-md">
      <div className="mx-auto max-w-7xl px-5 lg:px-10">
        <div className="flex h-20 items-center justify-between">
          <Link href="/" className="group flex items-center gap-3 focus-ring" onClick={() => setOpen(false)}>
            <span className="flex h-9 w-9 items-center justify-center border border-brass text-brass font-display text-sm">
              VE
            </span>
            <span className="font-display text-lg tracking-wide text-ivory">
              VIZAG <span className="text-brass">ELEVATORS</span>
            </span>
          </Link>

          <nav className="hidden lg:flex items-center gap-8 font-body text-sm">
            <div
              className="relative"
              onMouseEnter={() => setProductsOpen(true)}
              onMouseLeave={() => setProductsOpen(false)}
            >
              <Link
                href="/products"
                className={`flex items-center gap-1 py-8 focus-ring ${
                  pathname.startsWith("/products") ? "text-brass" : "text-steel-300 hover:text-ivory"
                }`}
              >
                Products <ChevronDown size={14} />
              </Link>
              {productsOpen && (
                <div className="absolute left-1/2 top-full w-[560px] -translate-x-1/2 panel-brushed p-6 shadow-2xl">
                  <div className="grid grid-cols-2 gap-x-8 gap-y-3">
                    {products.map((p) => (
                      <Link
                        key={p.slug}
                        href={`/products/${p.slug}`}
                        className="group flex flex-col border-b border-shaft-line pb-2 focus-ring"
                      >
                        <span className="text-sm text-ivory group-hover:text-brass">{p.name}</span>
                        <span className="text-xs text-steel-500">{p.category}</span>
                      </Link>
                    ))}
                  </div>
                  <Link
                    href="/products"
                    className="mt-4 inline-block eyebrow text-signal hover:text-signal-soft focus-ring"
                  >
                    View all categories →
                  </Link>
                </div>
              )}
            </div>

            {links.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className={`py-8 focus-ring ${
                  pathname === l.href ? "text-brass" : "text-steel-300 hover:text-ivory"
                }`}
              >
                {l.label}
              </Link>
            ))}
          </nav>

          <div className="hidden lg:flex items-center gap-5">
            <a
              href={`tel:${company.phonesRaw[0]}`}
              className="flex items-center gap-2 text-sm text-steel-300 hover:text-brass focus-ring"
            >
              <Phone size={15} />
              {company.phones[0]}
            </a>
            <Link href="/contact" className="btn-primary text-sm focus-ring">
              Request Consultation
            </Link>
          </div>

          <button
            className="lg:hidden text-ivory focus-ring"
            onClick={() => setOpen(!open)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </div>

      {open && (
        <div className="lg:hidden border-t border-shaft-line bg-shaft px-5 py-6">
          <div className="flex flex-col gap-1">
            <Link href="/products" className="py-3 text-ivory border-b border-shaft-line" onClick={() => setOpen(false)}>
              Products
            </Link>
            {links.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className="py-3 text-ivory border-b border-shaft-line"
                onClick={() => setOpen(false)}
              >
                {l.label}
              </Link>
            ))}
            <a href={`tel:${company.phonesRaw[0]}`} className="mt-4 btn-primary justify-center">
              <Phone size={15} /> {company.phones[0]}
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
