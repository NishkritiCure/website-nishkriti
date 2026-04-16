import { readContent } from "@/lib/content";
import Link from "next/link";
import { PerLineHeadline } from "@/components/animation/PerLineHeadline";
import { ScrollReveal, StaggerContainer, StaggerItem } from "@/components/animation/ScrollReveal";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Free Tools",
  description: "Clinical-grade health calculators — Metabolic Age, BMI Decoder, Hormonal Screener, GLP-1 Screen, Nishkriti Score, and Inflammation Index. No sign-up required.",
};

export default async function FreeToolsPage() {
  const content = await readContent();
  const tools = content.freeTools as {
    headline: string;
    subheadline: string;
    calculators: { slug: string; name: string; description: string; icon: string }[];
  };

  return (
    <div className="max-w-7xl mx-auto px-5">
      <section className="py-20 text-center">
        <PerLineHeadline
          lines={["Free health calculators.", "Built by physicians."]}
          as="h1"
          className="font-display text-[clamp(28px,4vw,48px)] font-semibold leading-[1.1] text-white"
        />
        <ScrollReveal delay={0.3}>
          <p className="mt-6 text-ink text-base leading-relaxed max-w-lg mx-auto">
            {tools.subheadline}
          </p>
        </ScrollReveal>
      </section>

      <section className="pb-20">
        <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {tools.calculators.map((calc) => (
            <StaggerItem key={calc.slug}>
              <Link
                href={`/free-tools/${calc.slug}`}
                className="block p-6 rounded-2xl bg-white/[0.015] border border-border hover:border-spring/20 transition-all hover:translate-y-[-2px] group"
              >
                <span className="font-mono text-[7px] tracking-[0.2em] uppercase text-spring/60">
                  Free Tool
                </span>
                <h3 className="font-display text-lg font-semibold text-white mt-2 group-hover:text-spring transition-colors">
                  {calc.name}
                </h3>
                <p className="text-sm text-ink-muted mt-2 leading-relaxed">
                  {calc.description}
                </p>
                <span className="inline-flex items-center gap-1 mt-4 font-mono text-[8px] tracking-[0.15em] uppercase text-spring">
                  Calculate →
                </span>
              </Link>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </section>
    </div>
  );
}
