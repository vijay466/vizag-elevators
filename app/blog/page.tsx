import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import SectionHeading from "@/components/SectionHeading";
import { blogPosts } from "@/data/blog";
import { formatDate } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Blog",
  description: "Buying guides, maintenance tips, and elevator technology explainers from Vizag Elevators.",
};

export default function BlogPage() {
  return (
    <section className="px-5 py-24 lg:px-10">
      <div className="mx-auto max-w-4xl">
        <p className="eyebrow mb-6">Floor 6</p>
        <SectionHeading
          eyebrow="Blog"
          title="Notes on elevators, from the team that installs them."
        />
        <div className="mt-14 divide-y divide-shaft-line border-y border-shaft-line">
          {blogPosts.map((post) => (
            <Link
              key={post.slug}
              href={`/blog/${post.slug}`}
              className="group flex flex-col gap-3 py-8 focus-ring"
            >
              <div className="flex items-center gap-3 text-xs text-steel-500">
                <span className="eyebrow text-brass">{post.category}</span>
                <span>{formatDate(post.date)}</span>
                <span>·</span>
                <span>{post.readTime}</span>
              </div>
              <div className="flex items-start justify-between gap-4">
                <h2 className="font-display text-2xl text-ivory group-hover:text-brass">
                  {post.title}
                </h2>
                <ArrowUpRight
                  size={20}
                  className="mt-1 shrink-0 text-steel-500 transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-brass"
                />
              </div>
              <p className="max-w-2xl text-sm leading-relaxed text-steel-300">{post.excerpt}</p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
