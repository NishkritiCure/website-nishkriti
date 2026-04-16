import { readContent } from "@/lib/content";
import { PerLineHeadline } from "@/components/animation/PerLineHeadline";
import { ScrollReveal, StaggerContainer, StaggerItem } from "@/components/animation/ScrollReveal";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Forge — Performance",
  description: "The performance arm of Nishkriti. Physician-led protocols for athletes, executives, and peak human performance.",
};

export default async function ForgePage() {
  const content = await readContent();
  const forge = content.forge as {
    headline: string;
    tagline: string;
    subheadline: string;
    plans: {
      id: string;
      name: string;
      price: string;
      period: string;
      description: string;
      features: string[];
    }[];
  };

  return (
    <div className="max-w-7xl mx-auto px-5">
      {/* Hero */}
      <section className="py-24 text-center">
        <span className="font-mono text-[9px] tracking-[0.4em] uppercase text-spring/40">
          Nishkriti
        </span>
        <PerLineHeadline
          lines={["Forge."]}
          as="h1"
          className="font-display text-[clamp(48px,8vw,100px)] font-semibold leading-none text-white mt-2"
        />
        <ScrollReveal delay={0.3}>
          <p className="font-mono text-sm tracking-[0.15em] uppercase text-spring/60 mt-4">
            {forge.tagline}
          </p>
          <p className="mt-6 text-ink text-base leading-relaxed max-w-xl mx-auto">
            {forge.subheadline}
          </p>
        </ScrollReveal>
      </section>

      {/* Plans */}
      <section className="pb-24">
        <StaggerContainer className="grid grid-cols-1 md:grid-cols-3 gap-4" staggerDelay={0.12}>
          {forge.plans.map((plan, i) => {
            const intensities = [
              { border: "border-spring/10", accent: "text-spring" },
              { border: "border-teal/15", accent: "text-teal" },
              { border: "border-champagne/15", accent: "text-champagne" },
            ];
            const style = intensities[i];
            return (
              <StaggerItem key={plan.id}>
                <div className={`p-6 rounded-2xl bg-white/[0.01] border ${style.border} hover:translate-y-[-3px] transition-all duration-300 flex flex-col h-full`}>
                  <span className={`font-mono text-[7px] tracking-[0.2em] uppercase ${style.accent}`}>
                    {plan.description}
                  </span>
                  <h3 className="font-display text-2xl font-semibold text-white mt-2">
                    {plan.name}
                  </h3>
                  <div className="mt-3">
                    <span className={`font-display text-3xl font-semibold ${style.accent}`}>{plan.price}</span>
                    <span className="font-mono text-[8px] text-ink-muted ml-1">/{plan.period.replace("per ", "")}</span>
                  </div>

                  <ul className="mt-5 space-y-2 flex-1">
                    {plan.features.map((f) => (
                      <li key={f} className="flex items-start gap-2 text-xs text-ink">
                        <span className={`${style.accent} mt-0.5`}>→</span>
                        {f}
                      </li>
                    ))}
                  </ul>

                  <a
                    href="/contact"
                    className={`mt-5 block text-center py-2.5 rounded-lg border ${style.border} ${style.accent} font-mono text-[9px] tracking-[0.1em] uppercase hover:bg-white/[0.02] transition-colors`}
                  >
                    Get Started
                  </a>
                </div>
              </StaggerItem>
            );
          })}
        </StaggerContainer>
      </section>

      {/* CTA */}
      <section className="pb-24 text-center">
        <ScrollReveal>
          <h2 className="font-display text-[clamp(20px,3vw,36px)] font-semibold text-white">
            Built for those who refuse normal.
          </h2>
          <p className="mt-3 text-ink-muted text-sm max-w-md mx-auto">
            Physician-led performance protocols. Real biomarkers. Real optimization.
          </p>
          <a href="/contact" className="inline-flex items-center gap-2 mt-6 px-8 py-4 bg-teal hover:bg-teal/90 text-deep font-semibold text-sm rounded-xl transition-colors">
            Start Forge Consultation
          </a>
        </ScrollReveal>
      </section>
    </div>
  );
}
