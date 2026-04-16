import { readContent } from "@/lib/content";
import Link from "next/link";
import { ScrollReveal } from "@/components/animation/ScrollReveal";
import type { Metadata } from "next";

type Article = {
  slug: string;
  title: string;
  category: string;
  excerpt: string;
  date: string;
  readTime: string;
  content: string;
};

export async function generateStaticParams() {
  const content = await readContent();
  const articles = (content.blog as { articles: Article[] }).articles;
  return articles.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const content = await readContent();
  const article = (content.blog as { articles: Article[] }).articles.find((a) => a.slug === slug);
  return {
    title: article?.title || "Blog",
    description: article?.excerpt,
  };
}

export default async function BlogArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const content = await readContent();
  const articles = (content.blog as { articles: Article[] }).articles;
  const article = articles.find((a) => a.slug === slug);

  if (!article) {
    return (
      <div className="max-w-7xl mx-auto px-5 py-20 text-center">
        <h1 className="font-display text-2xl text-white">Article not found</h1>
        <Link href="/blog" className="text-spring text-sm mt-4 inline-block">← Back to Blog</Link>
      </div>
    );
  }

  const paragraphs = article.content.split("\n\n");

  return (
    <div className="max-w-2xl mx-auto px-5 py-20">
      <Link href="/blog" className="font-mono text-[8px] tracking-[0.15em] uppercase text-spring/60 hover:text-spring transition-colors">
        ← Blog
      </Link>

      <ScrollReveal>
        <div className="mt-6">
          <div className="flex items-center gap-2 mb-4">
            <span className="px-2 py-0.5 rounded-full bg-spring/8 border border-spring/12 font-mono text-[6px] tracking-[0.15em] uppercase text-spring">
              {article.category}
            </span>
            <span className="font-mono text-[7px] text-ink-faint">{article.readTime}</span>
            <span className="font-mono text-[7px] text-ink-faint">&middot; {article.date}</span>
          </div>
          <h1 className="font-display text-[clamp(24px,3.5vw,40px)] font-semibold text-white leading-tight">
            {article.title}
          </h1>
          <p className="mt-3 text-ink-muted text-base italic">{article.excerpt}</p>
        </div>
      </ScrollReveal>

      <hr className="border-border my-8" />

      <article className="space-y-5">
        {paragraphs.map((p, i) => (
          <ScrollReveal key={i} delay={0.05 * i}>
            <p className="text-ink text-[15px] leading-[1.85]">{p}</p>
          </ScrollReveal>
        ))}
      </article>

      <hr className="border-border my-10" />

      <ScrollReveal>
        <div className="text-center">
          <p className="text-sm text-ink-muted mb-4">
            Want a comprehensive assessment based on your biomarkers?
          </p>
          <a href="/contact" className="inline-flex items-center gap-2 px-6 py-3 bg-teal hover:bg-teal/90 text-deep font-semibold text-sm rounded-xl transition-colors">
            Book Deep Dive — ₹2,999
          </a>
        </div>
      </ScrollReveal>

      <div className="mt-8 p-4 rounded-xl bg-white/[0.01] border border-border">
        <p className="font-mono text-[7px] tracking-[0.1em] text-ink-faint leading-relaxed">
          This article is for educational purposes only and does not constitute medical advice.
          All protocols referenced are physician-supervised. Individual results vary.
        </p>
      </div>
    </div>
  );
}
