import type { Metadata } from "next";
import SectionHeading from "@/components/SectionHeading";
import { projects } from "@/data/projects";

export const metadata: Metadata = {
  title: "Projects",
  description: "Residential, commercial, and institutional elevator installations by Vizag Elevators across Visakhapatnam.",
};

export default function ProjectsPage() {
  return (
    <section className="px-5 py-24 lg:px-10">
      <div className="mx-auto max-w-7xl">
        <p className="eyebrow mb-6">Floor 4</p>
        <SectionHeading
          eyebrow="Portfolio"
          title="Installed across Visakhapatnam, one building at a time."
          description="A selection of residential, commercial, and institutional projects — each engineered around the specific site."
        />
        <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2">
          {projects.map((p) => (
            <div key={p.slug} className="panel-brushed p-8">
              <div className="flex items-center justify-between">
                <span className="eyebrow text-signal">{p.category}</span>
                <span className="font-mono text-xs text-steel-500">{p.year}</span>
              </div>
              <h3 className="mt-4 font-display text-xl text-ivory">{p.title}</h3>
              <p className="mt-1 text-xs text-steel-500">{p.location}</p>
              <p className="mt-4 text-sm leading-relaxed text-steel-300">{p.summary}</p>
              <ul className="mt-5 flex flex-wrap gap-2">
                {p.scope.map((s) => (
                  <li key={s} className="border border-shaft-line px-3 py-1 text-xs text-steel-300">
                    {s}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
