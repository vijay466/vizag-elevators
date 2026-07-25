import Link from "next/link";

export default function NotFound() {
  return (
    <section className="flex min-h-[70vh] flex-col items-center justify-center px-5 text-center">
      <p className="eyebrow mb-4">Floor Not Found</p>
      <h1 className="font-display text-6xl text-brass">404</h1>
      <p className="mt-4 max-w-md text-steel-300">
        This floor doesn&apos;t exist. The panel below can take you somewhere that does.
      </p>
      <Link href="/" className="btn-primary mt-8">
        Return to Ground Floor
      </Link>
    </section>
  );
}
