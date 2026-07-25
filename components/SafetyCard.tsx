import type { LucideIcon } from "lucide-react";

export default function SafetyCard({
  icon: Icon,
  title,
  description,
}: {
  icon: LucideIcon;
  title: string;
  description: string;
}) {
  return (
    <div className="group panel-brushed p-6 transition-colors hover:border-signal">
      <Icon className="text-signal" size={26} strokeWidth={1.5} />
      <h3 className="mt-4 font-display text-lg text-ivory">{title}</h3>
      <p className="mt-2 text-sm leading-relaxed text-steel-300">{description}</p>
    </div>
  );
}
