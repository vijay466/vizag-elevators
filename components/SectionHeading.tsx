type Props = {
  eyebrow: string;
  title: string;
  description?: string;
  align?: "left" | "center";
};

export default function SectionHeading({ eyebrow, title, description, align = "left" }: Props) {
  return (
    <div className={align === "center" ? "mx-auto max-w-2xl text-center" : "max-w-2xl"}>
      <p className="eyebrow mb-4">{eyebrow}</p>
      <h2 className="font-display text-3xl leading-tight text-ivory sm:text-4xl lg:text-5xl">
        {title}
      </h2>
      {description && <p className="mt-4 text-steel-300 leading-relaxed">{description}</p>}
    </div>
  );
}
