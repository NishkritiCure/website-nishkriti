import { readContent } from "@/lib/content";
import { PerLineHeadline } from "@/components/animation/PerLineHeadline";
import { ScrollReveal, StaggerContainer, StaggerItem } from "@/components/animation/ScrollReveal";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Pricing",
  description: "Nishkriti pricing — Deep Dive consultation (₹2,999) and four monthly plans from Reset (₹7,999) to Bespoke (₹74,999).",
};

export default async function PricingPage() {
  const content = await readContent();
  const pricing = content.pricing as {
    deepDive: { name: string; price: string; type: string; description: string; includes: string[] };
    plans: {
      id: string;
      name: string;
      outcome: string;
      price: string;
      period: string;
      annualPrice?: string;
      popular?: boolean;
      description: string;
      features: string[];
      conditions: string[];
    }[];
  };

  const planColors: Record<string, { border: string; glow: string; text: string }> = {
    reset: { border: "border-spring/15", glow: "from-spring/5", text: "text-spring" },
    reverse: { border: "border-teal/20", glow: "from-teal/8", text: "text-teal" },
    renew: { border: "border-champagne/20", glow: "from-champagne/5", text: "text-champagne" },
    bespoke: { border: "border-glow/15", glow: "from-glow/5", text: "text-glow" },
  };

  return (
    <div className="max-w-7xl mx-auto px-5">
      {/* Hero */}
      <section className="py-20 text-center">
        <PerLineHeadline
          lines={["Precision health.", "Priced for reversal."]}
          as="h1"
          className="font-display text-[clamp(28px,4vw,48px)] font-semibold leading-[1.1] text-white"
        />
        <ScrollReveal delay={0.3}>
          <p className="mt-6 text-ink text-base leading-relaxed max-w-lg mx-auto">
            Every plan starts with a Deep Dive. Every plan adapts to your biology.
          </p>
        </ScrollReveal>
      </section>

      {/* Deep Dive */}
      <section className="py-10">
        <ScrollReveal>
          <div className="max-w-2xl mx-auto p-8 rounded-2xl bg-spring/[0.03] border border-spring/15 text-center">
            <span className="font-mono text-[8px] tracking-[0.3em] uppercase text-spring">
              Start Here
            </span>
            <h2 className="font-display text-3xl font-semibold text-white mt-2">
              {pricing.deepDive.name}
            </h2>
            <p className="text-sm text-ink-muted mt-2 leading-relaxed max-w-md mx-auto">
              {pricing.deepDive.description}
            </p>
            <div className="mt-4">
              <span className="font-display text-4xl font-semibold text-spring">{pricing.deepDive.price}</span>
              <span className="font-mono text-xs text-ink-muted ml-2">one-time</span>
            </div>
            <ul className="mt-6 space-y-2 text-left max-w-sm mx-auto">
              {pricing.deepDive.includes.map((item) => (
                <li key={item} className="flex items-start gap-2 text-sm text-ink">
                  <span className="text-spring mt-0.5">→</span>
                  {item}
                </li>
              ))}
            </ul>
            <a
              href="/contact"
              className="inline-flex items-center gap-2 mt-8 px-8 py-3.5 bg-teal hover:bg-teal/90 text-deep font-semibold text-sm rounded-xl transition-colors"
            >
              Book Deep Dive
            </a>
          </div>
        </ScrollReveal>
      </section>

      {/* Monthly Plans */}
      <section className="py-16">
        <ScrollReveal>
          <div className="text-center mb-10">
            <span className="font-mono text-[8px] tracking-[0.3em] uppercase text-spring">
              Monthly Plans
            </span>
            <h2 className="font-display text-[clamp(20px,3vw,32px)] font-semibold text-white mt-2">
              Choose your protocol
            </h2>
          </div>
        </ScrollReveal>

        <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4" staggerDelay={0.1}>
          {pricing.plans.map((plan) => {
            const colors = planColors[plan.id] || planColors.reset;
            return (
              <StaggerItem key={plan.id}>
                <div className={`relative p-6 rounded-2xl bg-white/[0.015] border ${colors.border} hover:translate-y-[-3px] transition-all duration-300 flex flex-col h-full`}>
                  {/* Glow */}
                  <div className={`absolute -top-20 -right-20 w-40 h-40 rounded-full bg-gradient-to-br ${colors.glow} to-transparent blur-3xl pointer-events-none`} />

                  {plan.popular && (
                    <span className="inline-flex self-start px-2 py-0.5 rounded-full bg-teal/10 border border-teal/20 font-mono text-[6px] tracking-[0.2em] uppercase text-teal mb-3">
                      Most Popular
                    </span>
                  )}

                  <span className={`font-mono text-[7px] tracking-[0.2em] uppercase ${colors.text}`}>
                    {plan.outcome}
                  </span>
                  <h3 className="font-display text-2xl font-semibold text-white mt-1">
                    {plan.name}
                  </h3>

                  <div className="mt-3">
                    <span className={`font-display text-3xl font-semibold ${colors.text}`}>{plan.price}</span>
                    <span className="font-mono text-[8px] text-ink-muted ml-1">/{plan.period.replace("per ", "")}</span>
                  </div>
                  {plan.annualPrice && (
                    <span className="font-mono text-[8px] text-ink-faint mt-0.5">
                      {plan.annualPrice} (2 months free)
                    </span>
                  )}

                  <p className="text-xs text-ink-muted mt-4 leading-relaxed italic border-l-2 border-spring/15 pl-3">
                    {plan.description}
                  </p>

                  <ul className="mt-4 space-y-2 flex-1">
                    {plan.features.map((f) => (
                      <li key={f} className="flex items-start gap-2 text-xs text-ink">
                        <span className={`${colors.text} mt-0.5`}>→</span>
                        {f}
                      </li>
                    ))}
                  </ul>

                  <div className="mt-4 pt-4 border-t border-border">
                    <div className="flex flex-wrap gap-1.5">
                      {plan.conditions.map((c) => (
                        <span key={c} className="px-1.5 py-0.5 rounded bg-white/[0.03] font-mono text-[6px] text-ink-muted">
                          {c}
                        </span>
                      ))}
                    </div>
                  </div>

                  <a
                    href="/contact"
                    className={`mt-4 block text-center py-2.5 rounded-lg border font-mono text-[9px] tracking-[0.1em] uppercase transition-colors ${
                      plan.popular
                        ? "bg-teal text-deep border-teal hover:bg-teal/90"
                        : `border-spring/15 ${colors.text} hover:bg-spring/5`
                    }`}
                  >
                    Get Started
                  </a>
                </div>
              </StaggerItem>
            );
          })}
        </StaggerContainer>
      </section>

      {/* Disclaimer */}
      <section className="py-10">
        <div className="max-w-2xl mx-auto text-center">
          <p className="font-mono text-[8px] tracking-[0.1em] text-ink-faint leading-relaxed">
            All protocols are physician-supervised. Prices are exclusive of lab and diagnostic costs.
            Annual plans save 2 months. Individual results vary based on condition severity and protocol adherence.
          </p>
        </div>
      </section>
    </div>
  );
}
