import type { Metadata } from "next";
import Image from "next/image";
import SectionHeading from "@/components/SectionHeading";
import { readManifest, type GalleryItem } from "@/lib/storage";

export const metadata: Metadata = {
  title: "Gallery",
  description: "A look at Vizag Elevators' engineering — cabins, control systems, and installations across Visakhapatnam.",
};

export const dynamic = "force-dynamic";

const placeholderTiles = [
  { label: "Cabin Interiors", note: "Brushed steel & warm wood finishes", size: "lg" },
  { label: "Control Panels", note: "Microprocessor-based logic boards", size: "sm" },
  { label: "Glass Capsules", note: "Panoramic laminated glass cabins", size: "sm" },
  { label: "Guide Rails", note: "Precision-milled steel rail systems", size: "md" },
  { label: "Site Installation", note: "On-site assembly & commissioning", size: "md" },
  { label: "Safety Systems", note: "Dual redundant braking assemblies", size: "sm" },
  { label: "Door Mechanisms", note: "Anti-crush sensor arrays", size: "sm" },
  { label: "Finished Handover", note: "Tested, certified, and delivered", size: "lg" },
];

const sizeClasses: Record<string, string> = {
  lg: "sm:col-span-2 sm:row-span-2 aspect-square sm:aspect-auto",
  md: "aspect-square",
  sm: "aspect-square",
};

export default async function GalleryPage() {
  const uploaded = await readManifest<GalleryItem[]>("gallery", []);

  return (
    <section className="px-5 py-24 lg:px-10">
      <div className="mx-auto max-w-7xl">
        <p className="eyebrow mb-6">Floor 5</p>
        <SectionHeading
          eyebrow="Gallery"
          title="A visual index of the engineering"
          description={
            uploaded.length > 0
              ? "Photography from our installations and workshop."
              : "Photography from active sites is being added as installations complete — in the meantime, here's what each category represents."
          }
        />

        {uploaded.length > 0 ? (
          <div className="mt-14 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {uploaded.map((item) => (
              <div
                key={item.id}
                className="group relative aspect-square overflow-hidden border border-shaft-line"
              >
                <Image
                  src={item.url}
                  alt={item.caption || item.category}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  unoptimized
                  sizes="(max-width: 640px) 50vw, 25vw"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-shaft/90 to-transparent p-3 opacity-0 transition-opacity group-hover:opacity-100">
                  <p className="text-xs text-ivory">{item.caption || item.category}</p>
                  <p className="text-[0.65rem] text-steel-500">{item.category}</p>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="mt-14 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {placeholderTiles.map((t, i) => (
              <div
                key={t.label}
                className={`group relative flex flex-col justify-end overflow-hidden border border-shaft-line p-5 ${sizeClasses[t.size]}`}
                style={{
                  background:
                    i % 3 === 0
                      ? "linear-gradient(150deg, #111827 0%, #0b0e14 60%, #1e2530 100%)"
                      : i % 3 === 1
                      ? "linear-gradient(150deg, #0b0e14 0%, #1a1408 100%)"
                      : "linear-gradient(150deg, #0b0e14 0%, #071a20 100%)",
                }}
              >
                <span className="absolute right-4 top-4 font-mono text-xs text-steel-700">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div
                  className="absolute inset-0 opacity-[0.06] transition-opacity group-hover:opacity-[0.12]"
                  style={{
                    backgroundImage:
                      "repeating-linear-gradient(90deg, #f4f1e9 0px, #f4f1e9 1px, transparent 1px, transparent 24px)",
                  }}
                />
                <p className="relative font-display text-lg text-ivory">{t.label}</p>
                <p className="relative mt-1 text-xs text-steel-500">{t.note}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
