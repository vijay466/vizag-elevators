import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Target, Eye, Gem } from "lucide-react";
import SectionHeading from "@/components/SectionHeading";
import { company } from "@/data/company";

export const metadata: Metadata = {
  title: "About Us",
  description: `${company.name} has designed, installed, and maintained elevators across Visakhapatnam since ${company.founded}.`,
};

const timeline = [
  { year: "2008", title: "Founded in Akkayyapalem", desc: "Vizag Elevators is established, focused on maintenance and repair for all elevator makes across the city." },
  { year: "2012", title: "In-house installation team", desc: "Expanded from service into full installation, taking on residential and small commercial projects directly." },
  { year: "2016", title: "Institutional projects", desc: "First hospital and multi-storey commercial installations, requiring higher duty-cycle engineering." },
  { year: "2020", title: "Modernisation division", desc: "Began upgrading ageing elevator systems across Visakhapatnam to current control and safety standards." },
  { year: "2024", title: "1,200+ installations", desc: "Crossed 1,200 cumulative installations and maintenance contracts across residential, commercial, and institutional buildings." },
];

export default function AboutPage() {
  return (
    <>
      <section className="border-b border-shaft-line px-5 py-24 lg:px-10">
        <div className="mx-auto max-w-4xl">
          <p className="eyebrow mb-6">About Us · Floor 1</p>
          <h1 className="font-display text-4xl leading-tight text-ivory sm:text-5xl">
            Built in Visakhapatnam, for the buildings of Visakhapatnam.
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-steel-300">
            Since {company.founded}, Vizag Elevators has designed, installed, maintained,
            repaired, and modernised elevators for residential, commercial, industrial, and
            institutional buildings across the city — grown from a maintenance-focused
            workshop into a full-service elevator company with its own installation and
            engineering teams.
          </p>
        </div>
      </section>

      <section className="border-b border-shaft-line px-5 py-24 lg:px-10">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-3">
          <div className="panel-brushed p-8">
            <Eye className="text-brass" size={26} strokeWidth={1.5} />
            <h3 className="mt-5 font-display text-xl text-ivory">Vision</h3>
            <p className="mt-3 text-sm leading-relaxed text-steel-300">
              To make vertical mobility a standard part of how Visakhapatnam builds — as
              taken-for-granted as plumbing or electrical wiring, in homes and institutions alike.
            </p>
          </div>
          <div className="panel-brushed p-8">
            <Target className="text-brass" size={26} strokeWidth={1.5} />
            <h3 className="mt-5 font-display text-xl text-ivory">Mission</h3>
            <p className="mt-3 text-sm leading-relaxed text-steel-300">
              To design, install, and maintain elevators engineered specifically for the
              building they serve — backed by a local team that answers the phone and shows
              up, for the life of the installation.
            </p>
          </div>
          <div className="panel-brushed p-8">
            <Gem className="text-brass" size={26} strokeWidth={1.5} />
            <h3 className="mt-5 font-display text-xl text-ivory">Quality Commitment</h3>
            <p className="mt-3 text-sm leading-relaxed text-steel-300">
              Every installation is site-surveyed, engineered to EN 81-aligned safety
              principles, and followed by a structured maintenance relationship — not a
              one-time sale.
            </p>
          </div>
        </div>
      </section>

      <section className="border-b border-shaft-line bg-shaft-panel px-5 py-24 lg:px-10">
        <div className="mx-auto max-w-7xl">
          <SectionHeading eyebrow="Manufacturing & Installation" title="From site survey to handover" description="Our process is built around getting the engineering right before a single component reaches site." />
          <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { step: "01", title: "Site Survey", desc: "Structural assessment of your shaft, power supply, and building layout." },
              { step: "02", title: "Custom Engineering", desc: "A configuration specified to your building — capacity, drive type, and finish." },
              { step: "03", title: "Installation", desc: "Coordinated on-site assembly by our own trained technicians, not subcontractors." },
              { step: "04", title: "Testing & Handover", desc: "Full safety testing, feature walkthrough, and AMC onboarding." },
            ].map((s) => (
              <div key={s.step} className="panel-brushed p-6">
                <p className="font-mono text-xs text-brass">{s.step}</p>
                <h3 className="mt-4 font-display text-lg text-ivory">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-steel-300">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-b border-shaft-line px-5 py-24 lg:px-10">
        <div className="mx-auto max-w-4xl">
          <SectionHeading eyebrow="Timeline" title="Since 2008" />
          <div className="rail mt-14 space-y-10 pl-8">
            {timeline.map((t) => (
              <div key={t.year} className="relative">
                <span className="absolute -left-8 top-1 flex h-4 w-4 -translate-x-1/2 items-center justify-center rounded-full border border-brass bg-shaft" />
                <p className="font-mono text-sm text-brass">{t.year}</p>
                <h3 className="mt-1 font-display text-lg text-ivory">{t.title}</h3>
                <p className="mt-2 max-w-xl text-sm leading-relaxed text-steel-300">{t.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="px-5 py-24 lg:px-10">
        <div className="mx-auto max-w-4xl panel-brushed p-10 text-center sm:p-16">
          <h2 className="font-display text-3xl text-ivory sm:text-4xl">
            Want to see how we work up close?
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-steel-300">
            Browse recent installations or get in touch to schedule a site survey.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link href="/projects" className="btn-primary">
              View Our Projects <ArrowRight size={16} />
            </Link>
            <Link href="/contact" className="btn-outline">
              Contact Us
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
