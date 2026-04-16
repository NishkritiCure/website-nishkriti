import { readContent } from "@/lib/content";
import { PerLineHeadline } from "@/components/animation/PerLineHeadline";
import { ScrollReveal, StaggerContainer, StaggerItem } from "@/components/animation/ScrollReveal";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Services",
  description: "Precision health protocols for diabetes reversal, thyroid optimization, PCOS reversal, autoimmune conditions, and longevity — tracked across 412 biomarkers.",
};

export default async function ServicesPage() {
  const content = await readContent();
  const services = content.services as {
    headline: string;
    subheadline: string;
    biomarkerCategories: { name: string; count: number; examples: string[] }[];
    conditions: string[];
  };
  const archetypes = (content.home as { archetypes: { id: string; title: string; tagline: string; description: string; conditions: string[] }[] }).archetypes;

  return (
    <div className="max-w-7xl mx-auto px-5">
      {/* Hero */}
      <section className="py-20">
        <PerLineHeadline
          lines={["Precision health protocols", "for every condition."]}
          as="h1"
          className="font-display text-[clamp(28px,4vw,48px)] font-semibold leading-[1.1] text-white"
        />
        <ScrollReveal delay={0.3}>
          <p className="mt-6 text-ink text-base leading-relaxed max-w-2xl">
            {services.subheadline}
          </p>
        </ScrollReveal>
      </section>

      {/* Patient Archetypes */}
      <section className="py-16 border-t border-border">
        <ScrollReveal>
          <span className="font-mono text-[8px] tracking-[0.3em] uppercase text-spring">
            Patient Archetypes
          </span>
          <h2 className="font-display text-[clamp(20px,3vw,32px)] font-semibold text-white mt-2 mb-8">
            Four patients. Four protocols.
          </h2>
        </ScrollReveal>

        <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {archetypes.map((arch) => (
            <StaggerItem key={arch.id}>
              <div className="p-6 rounded-2xl bg-white/[0.015] border border-border hover:border-border-hover transition-colors">
                <span className="font-mono text-[7px] tracking-[0.2em] uppercase text-spring">
                  {arch.tagline}
                </span>
                <h3 className="font-display text-xl font-semibold text-white mt-2">{arch.title}</h3>
                <p className="text-sm text-ink-muted mt-2 leading-relaxed">{arch.description}</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {arch.conditions.map((c) => (
                    <span key={c} className="px-2 py-1 rounded-full bg-spring/5 border border-spring/10 font-mono text-[7px] tracking-[0.1em] uppercase text-spring/70">
                      {c}
                    </span>
                  ))}
                </div>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </section>

      {/* 412 Biomarkers */}
      <section className="py-16 border-t border-border">
        <ScrollReveal>
          <span className="font-mono text-[8px] tracking-[0.3em] uppercase text-spring">
            The 412-Biomarker Framework
          </span>
          <h2 className="font-display text-[clamp(20px,3vw,32px)] font-semibold text-white mt-2 mb-8">
            What we track
          </h2>
        </ScrollReveal>

        <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {services.biomarkerCategories.map((cat) => (
            <StaggerItem key={cat.name}>
              <div className="p-5 rounded-2xl bg-white/[0.015] border border-border">
                <div className="flex items-baseline justify-between mb-3">
                  <h3 className="font-mono text-[8px] tracking-[0.15em] uppercase text-spring">{cat.name}</h3>
                  <span className="font-display text-lg font-semibold text-spring/60">{cat.count}</span>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {cat.examples.map((ex) => (
                    <span key={ex} className="px-2 py-0.5 rounded bg-white/[0.03] font-mono text-[7px] text-ink-muted">
                      {ex}
                    </span>
                  ))}
                </div>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>

        <ScrollReveal>
          <div className="mt-6 text-center">
            <span className="font-mono text-xs text-ink-muted">
              Total: <span className="text-spring font-semibold">412</span> biomarkers across 8 panels
            </span>
          </div>
        </ScrollReveal>
      </section>

      {/* Conditions */}
      <section className="py-16 border-t border-border">
        <ScrollReveal>
          <span className="font-mono text-[8px] tracking-[0.3em] uppercase text-spring">
            Conditions We Treat
          </span>
          <h2 className="font-display text-[clamp(20px,3vw,32px)] font-semibold text-white mt-2 mb-8">
            Reversal protocols for
          </h2>
        </ScrollReveal>

        <StaggerContainer className="flex flex-wrap gap-3">
          {services.conditions.map((cond) => (
            <StaggerItem key={cond}>
              <div className="px-4 py-2.5 rounded-xl bg-white/[0.015] border border-border font-mono text-[9px] tracking-[0.1em] uppercase text-ink hover:text-spring hover:border-spring/20 transition-colors">
                {cond}
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </section>

      {/* CTA */}
      <section className="py-16 border-t border-border text-center">
        <ScrollReveal>
          <h2 className="font-display text-[clamp(20px,3vw,32px)] font-semibold text-white">
            Ready to start your reversal?
          </h2>
          <p className="mt-3 text-ink-muted text-sm">
            Book a Deep Dive consultation. 412 biomarkers. One physician. One protocol.
          </p>
          <a
            href="/contact"
            className="inline-flex items-center gap-2 mt-6 px-6 py-3.5 bg-teal hover:bg-teal/90 text-deep font-semibold text-sm rounded-xl transition-colors"
          >
            Book Deep Dive — ₹2,999
          </a>
        </ScrollReveal>
      </section>
    </div>
  );
}
