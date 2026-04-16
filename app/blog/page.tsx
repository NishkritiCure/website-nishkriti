"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { PerLineHeadline } from "@/components/animation/PerLineHeadline";
import { ScrollReveal, StaggerContainer, StaggerItem } from "@/components/animation/ScrollReveal";

type Article = {
  slug: string;
  title: string;
  category: string;
  excerpt: string;
  date: string;
  readTime: string;
};

export default function BlogPage() {
  const [articles, setArticles] = useState<Article[]>([]);
  const [activeCategory, setActiveCategory] = useState("All");
  const [categories, setCategories] = useState<string[]>([]);

  useEffect(() => {
    fetch("/api/content")
      .then((r) => r.json())
      .then((data) => {
        const arts = data.blog?.articles || [];
        setArticles(arts);
        const cats = ["All", ...Array.from(new Set(arts.map((a: Article) => a.category))) as string[]];
        setCategories(cats);
      });
  }, []);

  const filtered = activeCategory === "All" ? articles : articles.filter((a) => a.category === activeCategory);

  return (
    <div className="max-w-7xl mx-auto px-5">
      <section className="py-20">
        <PerLineHeadline
          lines={["Clinical insights.", "Physician-written."]}
          as="h1"
          className="font-display text-[clamp(28px,4vw,48px)] font-semibold leading-[1.1] text-white"
        />
        <ScrollReveal delay={0.3}>
          <p className="mt-6 text-ink text-base leading-relaxed max-w-lg">
            Evidence-based articles on disease reversal, biomarker optimization, and precision health.
          </p>
        </ScrollReveal>

        {/* Category filter */}
        <div className="mt-8 flex flex-wrap gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-3 py-1.5 rounded-full font-mono text-[8px] tracking-[0.15em] uppercase transition-colors ${
                activeCategory === cat
                  ? "bg-spring/10 border border-spring/20 text-spring"
                  : "bg-white/[0.02] border border-border text-ink-muted hover:text-cream"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </section>

      <section className="pb-20">
        <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map((article) => (
            <StaggerItem key={article.slug}>
              <Link
                href={`/blog/${article.slug}`}
                className="block p-6 rounded-2xl bg-white/[0.015] border border-border hover:border-spring/20 transition-all hover:translate-y-[-2px] group"
              >
                <div className="flex items-center gap-2 mb-3">
                  <span className="px-2 py-0.5 rounded-full bg-spring/8 border border-spring/12 font-mono text-[6px] tracking-[0.15em] uppercase text-spring">
                    {article.category}
                  </span>
                  <span className="font-mono text-[7px] text-ink-faint">{article.readTime}</span>
                </div>
                <h3 className="font-display text-lg font-semibold text-white group-hover:text-spring transition-colors leading-tight">
                  {article.title}
                </h3>
                <p className="text-sm text-ink-muted mt-2 leading-relaxed">
                  {article.excerpt}
                </p>
                <span className="inline-flex items-center gap-1 mt-4 font-mono text-[8px] tracking-[0.15em] uppercase text-spring/60 group-hover:text-spring transition-colors">
                  Read →
                </span>
              </Link>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </section>
    </div>
  );
}
