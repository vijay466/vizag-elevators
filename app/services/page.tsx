import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import SectionHeading from "@/components/SectionHeading";
import ServiceSearchFilter from "@/components/ServiceSearchFilter";

export const metadata: Metadata = {
  title: "Services",
  description: "Installation, Annual Maintenance Contracts, repair, modernisation, and 24/7 emergency support for elevators across Visakhapatnam.",
};

export default function ServicesPage() {
  return (
    <>
      <section className="border-b border-shaft-line px-5 py-24 lg:px-10">
        <div className="mx-auto max-w-4xl">
          <p className="eyebrow mb-6">Floor 3</p>
          <h1 className="font-display text-4xl leading-tight text-ivory sm:text-5xl">
            Service that continues long after installation.
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-steel-300">
            An elevator is a decades-long relationship, not a one-time purchase. Our
            service division exists to keep every installation — ours or not — running
            reliably for the life of the building.
          </p>
        </div>
      </section>

      <section className="px-5 py-24 lg:px-10">
        <div className="mx-auto max-w-7xl">
          <ServiceSearchFilter />
        </div>
      </section>

      <section className="border-t border-shaft-line px-5 py-24 lg:px-10">
        <div className="mx-auto max-w-4xl panel-brushed p-10 text-center sm:p-16">
          <SectionHeading eyebrow="Get Started" title="Already have an elevator that needs attention?" align="center" />
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link href="/contact" className="btn-primary">
              Request Service <ArrowRight size={16} />
            </Link>
            <a href="tel:+919348325155" className="btn-outline">
              Call for Emergency Support
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
