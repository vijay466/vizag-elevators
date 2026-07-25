import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { blogPosts } from "@/data/blog";
import { formatDate } from "@/lib/utils";

export function generateStaticParams() {
  return blogPosts.map((p) => ({ slug: p.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const post = blogPosts.find((p) => p.slug === params.slug);
  if (!post) return {};
  return { title: post.title, description: post.excerpt };
}

export default function BlogPostPage({ params }: { params: { slug: string } }) {
  const post = blogPosts.find((p) => p.slug === params.slug);
  if (!post) notFound();

  return (
    <article className="px-5 py-24 lg:px-10">
      <div className="mx-auto max-w-2xl">
        <Link href="/blog" className="inline-flex items-center gap-2 text-sm text-steel-500 hover:text-brass focus-ring">
          <ArrowLeft size={15} /> Back to Blog
        </Link>
        <div className="mt-8 flex items-center gap-3 text-xs text-steel-500">
          <span className="eyebrow text-brass">{post.category}</span>
          <span>{formatDate(post.date)}</span>
          <span>·</span>
          <span>{post.readTime}</span>
        </div>
        <h1 className="mt-4 font-display text-3xl leading-tight text-ivory sm:text-4xl">
          {post.title}
        </h1>
        <div className="mt-10 space-y-6">
          {post.body.map((para, i) => (
            <p key={i} className="text-steel-300 leading-relaxed">
              {para}
            </p>
          ))}
        </div>
      </div>
    </article>
  );
}
