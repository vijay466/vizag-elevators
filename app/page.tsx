import Link from "next/link";
import dynamic from "next/dynamic";
import { ArrowRight, ShieldCheck, Gauge, Wrench, Clock, Users } from "lucide-react";
import SectionHeading from "@/components/SectionHeading";
import ProductCard from "@/components/ProductCard";
import SafetyCard from "@/components/SafetyCard";
import StatCounter from "@/components/StatCounter";
import TestimonialCarousel from "@/components/TestimonialCarousel";
import { products } from "@/data/products";
import { projects } from "@/data/projects";
import { stats, company } from "@/data/company";

const Hero3D = dynamic(() => import("@/components/Hero3D"), { ssr: false });

export default function Home() {
  return (
    <>
      {/* HERO */}
      <section className="relative flex min-h-[92vh] items-center overflow-hidden border-b border-shaft-line">
        <Hero3D />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-shaft via-transparent to-shaft/40" />
        <div className="relative mx-auto w-full max-w-7xl px-5 lg:px-10">
          <div className="max-w-2xl">
            <p className="eyebrow mb-6 animate-rise">Vizag Elevators · Est. {company.founded} · Visakhapatnam</p>
            <h1 className="animate-rise font-display text-4xl leading-[1.05] text-ivory sm:text-6xl" style={{ animationDelay: "0.1s" }}>
              Elevating Spaces with <span className="text-brass">Innovation</span> &amp; Precision
            </h1>
            <p className="mt-6 max-w-lg animate-rise text-lg leading-relaxed text-steel-300" style={{ animationDelay: "0.2s" }}>
              Premium elevators designed, manufactured, installed, and maintained with
              uncompromising safety, reliability, and elegance — for homes and buildings
              across Visakhapatnam.
            </p>
            <div className="mt-10 flex flex-wrap gap-4 animate-rise" style={{ animationDelay: "0.3s" }}>
              <Link href="/contact" className="btn-primary">
                Request Free Consultation <ArrowRight size={16} />
              </Link>
              <Link href="/products" className="btn-outline">
                Explore Products
              </Link>
            </div>
          </div>
        </div>
        <div className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-steel-500 sm:flex">
          <span className="eyebrow">Scroll</span>
          <span className="h-10 w-px bg-gradient-to-b from-steel-500 to-transparent" />
        </div>
      </section>

      {/* OVERVIEW */}
      <section className="border-b border-shaft-line px-5 py-24 lg:px-10">
        <div className="mx-auto grid max-w-7xl gap-16 lg:grid-cols-[1fr_1.2fr]">
          <SectionHeading
            eyebrow="Since 2008"
            title="A local engineering company, held to an international standard."
            description="Vizag Elevators designs, manufactures, installs, and maintains elevators for residential, commercial, industrial, and institutional buildings — headquartered in Akkayyapalem, serving Visakhapatnam directly rather than through a distant franchise network."
          />
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-4 lg:grid-cols-2">
            {stats.map((s) => (
              <StatCounter key={s.label} value={s.value} suffix={s.suffix} label={s.label} />
            ))}
          </div>
        </div>
      </section>

      {/* PRODUCT CATEGORIES */}
      <section className="border-b border-shaft-line px-5 py-24 lg:px-10">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <SectionHeading
              eyebrow="What We Build"
              title="Nine elevator categories. One engineering standard."
            />
            <Link href="/products" className="btn-outline w-fit">
              View all products <ArrowRight size={16} />
            </Link>
          </div>
          <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {products.slice(0, 6).map((p, i) => (
              <ProductCard key={p.slug} product={p} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="border-b border-shaft-line bg-shaft-panel px-5 py-24 lg:px-10">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="Why Vizag Elevators"
            title="What a local, in-house engineering team gets you"
            align="left"
          />
          <div className="mt-14 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { icon: Users, title: "In-House Engineers", desc: "Not a reseller network — our own team surveys, installs, and services every unit." },
              { icon: Wrench, title: "Custom-Fitted Solutions", desc: "Every shaft is different. We design around your building, not a fixed catalogue." },
              { icon: Clock, title: "On-Time Installation", desc: "Clear timelines from site survey to handover, communicated up front." },
              { icon: ShieldCheck, title: "24/7 Emergency Support", desc: "A local service team that answers — not a call centre in another city." },
            ].map((f) => (
              <div key={f.title}>
                <f.icon className="text-brass" size={26} strokeWidth={1.5} />
                <h3 className="mt-4 font-display text-lg text-ivory">{f.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-steel-300">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TECHNOLOGY */}
      <section className="border-b border-shaft-line px-5 py-24 lg:px-10">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="Engineering"
            title="Every component, chosen for the load it will carry for decades."
            description="From gearless traction motors to redundant braking systems, each part is specified against the building it serves — not the cheapest available substitute."
          />
          <div className="mt-14 grid grid-cols-2 gap-px overflow-hidden border border-shaft-line sm:grid-cols-4">
            {[
              { label: "Traction Motor", detail: "Gearless, energy-regenerative" },
              { label: "Cabin Frame", detail: "Reinforced steel, brushed finish" },
              { label: "Safety Brake", detail: "Dual redundant, EN 81 aligned" },
              { label: "Controller", detail: "Microprocessor-based logic" },
              { label: "Door Mechanism", detail: "Anti-crush sensor array" },
              { label: "Guide Rails", detail: "Precision-milled steel" },
              { label: "Backup Power", detail: "Auto-changeover on outage" },
              { label: "Rescue Device", detail: "Automatic floor-levelling descent" },
            ].map((c) => (
              <div key={c.label} className="bg-shaft-panel p-6">
                <p className="font-display text-sm text-brass">{c.label}</p>
                <p className="mt-2 text-xs text-steel-500">{c.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SAFETY */}
      <section className="border-b border-shaft-line bg-shaft-panel px-5 py-24 lg:px-10">
        <div className="mx-auto max-w-7xl">
          <SectionHeading eyebrow="Safety" title="Safety isn't a feature. It's the baseline." />
          <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            <SafetyCard icon={ShieldCheck} title="Automatic Rescue Device" description="Brings the cabin to the nearest floor and opens doors automatically during a power outage." />
            <SafetyCard icon={Gauge} title="Overload Protection" description="Prevents cabin movement and alerts occupants if load capacity is exceeded." />
            <SafetyCard icon={Wrench} title="Dual Emergency Brakes" description="Independent redundant braking systems engineered to EN 81 principles." />
            <SafetyCard icon={Clock} title="24/7 Emergency Line" description="A direct line to our service team, not an automated queue, for any in-cabin emergency." />
          </div>
        </div>
      </section>

      {/* PROJECTS PREVIEW */}
      <section className="border-b border-shaft-line px-5 py-24 lg:px-10">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <SectionHeading eyebrow="Recent Work" title="Installed across Visakhapatnam" />
            <Link href="/projects" className="btn-outline w-fit">
              View all projects <ArrowRight size={16} />
            </Link>
          </div>
          <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {projects.slice(0, 3).map((p) => (
              <div key={p.slug} className="panel-brushed p-7">
                <p className="eyebrow text-signal">{p.category} · {p.year}</p>
                <h3 className="mt-4 font-display text-lg text-ivory">{p.title}</h3>
                <p className="mt-1 text-xs text-steel-500">{p.location}</p>
                <p className="mt-4 text-sm leading-relaxed text-steel-300">{p.summary}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="border-b border-shaft-line bg-shaft-panel px-5 py-24 lg:px-10">
        <SectionHeading eyebrow="Client Voices" title="What Visakhapatnam says" align="center" />
        <div className="mt-14">
          <TestimonialCarousel />
        </div>
      </section>

      {/* FAQ */}
      <section className="border-b border-shaft-line px-5 py-24 lg:px-10">
        <div className="mx-auto max-w-3xl">
          <SectionHeading eyebrow="FAQ" title="Common questions" align="center" />
          <div className="mt-14 divide-y divide-shaft-line border-y border-shaft-line">
            {[
              { q: "How long does a home elevator installation take?", a: "Most home elevator installations are completed within 2–4 weeks of finalising the design, depending on whether it's a retrofit into an existing stairwell or a new-construction shaft." },
              { q: "Do I need a machine room?", a: "Not necessarily. Our MRL (Machine-Room-Less) and hydraulic ranges are designed to fit within the shaft itself for most residential applications — our team confirms this during the site survey." },
              { q: "What does the Annual Maintenance Contract cover?", a: "Scheduled preventive visits, safety system checks, priority breakdown response, and genuine replacement parts. Details are scoped to your specific elevator model." },
              { q: "Can you retrofit an elevator into an older building?", a: "Yes — a large share of our work is retrofitting elevators into existing residential and institutional buildings across Visakhapatnam. Our customised elevator range exists specifically for this." },
            ].map((f) => (
              <details key={f.q} className="group py-6">
                <summary className="flex cursor-pointer items-center justify-between font-display text-ivory focus-ring">
                  {f.q}
                  <span className="ml-4 text-brass transition-transform group-open:rotate-45">+</span>
                </summary>
                <p className="mt-4 text-sm leading-relaxed text-steel-300">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT CTA */}
      <section className="px-5 py-24 lg:px-10">
        <div className="mx-auto max-w-4xl panel-brushed p-10 text-center sm:p-16">
          <h2 className="font-display text-3xl text-ivory sm:text-4xl">
            Ready to move between floors, effortlessly?
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-steel-300">
            Tell us about your building and we&apos;ll schedule a free site survey — no
            obligation, just an accurate plan for your space.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link href="/contact" className="btn-primary">
              Request Free Consultation <ArrowRight size={16} />
            </Link>
            <a href={`tel:${company.phonesRaw[0]}`} className="btn-outline">
              Call {company.phones[0]}
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
