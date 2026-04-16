import { readContent } from "@/lib/content";
import { PerLineHeadline } from "@/components/animation/PerLineHeadline";
import { ScrollReveal, StaggerContainer, StaggerItem } from "@/components/animation/ScrollReveal";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About",
  description: "The story behind Nishkriti — why we built a physician-led precision health system focused on reversal, not management.",
};

export default async function AboutPage() {
  const content = await readContent();
  const about = content.about as {
    founderName: string;
    founderCredentials: string;
    founderPhoto: string;
    story: string;
    mission: string;
    values: { title: string; description: string }[];
  };

  return (
    <div className="max-w-7xl mx-auto px-5">
      {/* Hero */}
      <section className="py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <span className="font-mono text-[8px] tracking-[0.3em] uppercase text-spring">
              The Founder
            </span>
            <PerLineHeadline
              lines={["Medicine should have", "always been this way."]}
              as="h1"
              className="font-display text-[clamp(28px,4vw,48px)] font-semibold leading-[1.1] text-white mt-3"
            />
            <ScrollReveal delay={0.3}>
              <div className="mt-3 flex items-center gap-3">
                <span className="font-display text-lg text-white">{about.founderName}</span>
                <span className="px-2 py-0.5 rounded-full bg-spring/10 border border-spring/20 font-mono text-[7px] tracking-[0.15em] uppercase text-spring">
                  {about.founderCredentials}
                </span>
              </div>
            </ScrollReveal>
          </div>

          <ScrollReveal delay={0.2}>
            <div className="w-full aspect-[3/4] max-w-sm mx-auto rounded-2xl bg-gradient-to-b from-forest/50 to-canopy/30 border border-border flex items-center justify-center">
              <span className="font-mono text-[8px] tracking-[0.2em] uppercase text-ink-faint">
                Founder Photo
              </span>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Story */}
      <section className="py-16 border-t border-border">
        <ScrollReveal>
          <span className="font-mono text-[8px] tracking-[0.3em] uppercase text-spring">
            The Story
          </span>
          <h2 className="font-display text-[clamp(20px,3vw,32px)] font-semibold text-white mt-2 mb-6">
            Why Nishkriti exists
          </h2>
          <div className="max-w-2xl">
            <p className="text-ink text-base leading-[1.85]">
              {about.story}
            </p>
          </div>
        </ScrollReveal>
      </section>

      {/* Mission */}
      <section className="py-16 border-t border-border">
        <ScrollReveal>
          <span className="font-mono text-[8px] tracking-[0.3em] uppercase text-spring">
            The Mission
          </span>
          <div className="mt-4 p-6 rounded-2xl bg-spring/[0.03] border border-spring/10 max-w-2xl">
            <p className="font-display text-lg italic text-cream leading-relaxed">
              &ldquo;{about.mission}&rdquo;
            </p>
          </div>
        </ScrollReveal>
      </section>

      {/* Values */}
      <section className="py-16 border-t border-border">
        <ScrollReveal>
          <span className="font-mono text-[8px] tracking-[0.3em] uppercase text-spring">
            Our Principles
          </span>
          <h2 className="font-display text-[clamp(20px,3vw,32px)] font-semibold text-white mt-2 mb-8">
            What we believe
          </h2>
        </ScrollReveal>

        <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {about.values.map((value, i) => (
            <StaggerItem key={i}>
              <div className="p-6 rounded-2xl bg-white/[0.015] border border-border">
                <h3 className="font-display text-lg font-semibold text-white">{value.title}</h3>
                <p className="text-sm text-ink-muted mt-2 leading-relaxed">{value.description}</p>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </section>
    </div>
  );
}
