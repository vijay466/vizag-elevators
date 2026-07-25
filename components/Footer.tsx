import Link from "next/link";
import { company, floors } from "@/data/company";
import { products } from "@/data/products";
import { Mail, MapPin, Phone } from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t border-shaft-line bg-shaft-panel">
      <div className="mx-auto max-w-7xl px-5 lg:px-10 py-16">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-4">
          <div>
            <span className="font-display text-lg text-ivory">
              VIZAG <span className="text-brass">ELEVATORS</span>
            </span>
            <p className="mt-4 text-sm text-steel-300 leading-relaxed">
              Designing, installing, and maintaining premium elevators across Visakhapatnam
              since {company.founded}.
            </p>
          </div>

          <div>
            <p className="eyebrow mb-4">Navigate</p>
            <ul className="space-y-2 text-sm text-steel-300">
              {floors.map((f) => (
                <li key={f.href}>
                  <Link href={f.href} className="hover:text-brass focus-ring">
                    {f.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="eyebrow mb-4">Products</p>
            <ul className="space-y-2 text-sm text-steel-300">
              {products.slice(0, 6).map((p) => (
                <li key={p.slug}>
                  <Link href={`/products/${p.slug}`} className="hover:text-brass focus-ring">
                    {p.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="eyebrow mb-4">Contact</p>
            <ul className="space-y-3 text-sm text-steel-300">
              <li className="flex gap-2">
                <MapPin size={16} className="mt-0.5 shrink-0 text-brass" />
                {company.address.full}
              </li>
              {company.phones.map((p, i) => (
                <li key={p} className="flex gap-2">
                  <Phone size={16} className="mt-0.5 shrink-0 text-brass" />
                  <a href={`tel:${company.phonesRaw[i]}`} className="hover:text-brass focus-ring">
                    {p}
                  </a>
                </li>
              ))}
              <li className="flex gap-2">
                <Mail size={16} className="mt-0.5 shrink-0 text-brass" />
                <a href={`mailto:${company.email}`} className="hover:text-brass focus-ring">
                  {company.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-4 border-t border-shaft-line pt-6 text-xs text-steel-500 md:flex-row md:items-center md:justify-between">
          <p>© {new Date().getFullYear()} Vizag Elevators. All rights reserved.</p>
          <p className="font-mono">EN 81 aligned engineering practice · Visakhapatnam, India</p>
        </div>
      </div>
    </footer>
  );
}
