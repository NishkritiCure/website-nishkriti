import { readContent } from "@/lib/content";
import { PerLineHeadline } from "@/components/animation/PerLineHeadline";
import { ScrollReveal, StaggerContainer, StaggerItem } from "@/components/animation/ScrollReveal";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Transformations",
  description: "Documented reversals — real patients, real biomarkers, physician-supervised protocols. Results that speak in numbers.",
};

type Story = {
  id: string;
  name: string;
  age: number;
  condition: string;
  plan: string;
  duration: string;
  summary: string;
  biomarkers: { name: string; before: string; after: string; unit: string }[];
};

export default async function TransformationsPage() {
  const content = await readContent();
  const data = content.transformations as {
    headline: string;
    subheadline: string;
    disclaimer: string;
    stories: Story[];
  };

  return (
    <div className="max-w-7xl mx-auto px-5">
      <section className="py-20">
        <PerLineHeadline
          lines={["Documented reversals.", "Not testimonials."]}
          as="h1"
          className="font-display text-[clamp(28px,4vw,48px)] font-semibold leading-[1.1] text-white"
        />
        <ScrollReveal delay={0.3}>
          <p className="mt-6 text-ink text-base leading-relaxed max-w-2xl">
            {data.subheadline}
          </p>
        </ScrollReveal>
      </section>

      {/* Disclaimer */}
      <ScrollReveal>
        <div className="p-4 rounded-xl bg-rose/[0.03] border border-rose/10 mb-10">
          <p className="font-mono text-[8px] tracking-[0.1em] text-rose/70 leading-relaxed">
            {data.disclaimer}
          </p>
        </div>
      </ScrollReveal>

      {/* Stories */}
      <section className="pb-20 space-y-8">
        {data.stories.map((story, idx) => (
          <ScrollReveal key={story.id} delay={idx * 0.1}>
            <div className="p-8 rounded-2xl bg-white/[0.015] border border-border">
              <div className="flex flex-wrap items-center gap-3 mb-4">
                <span className="font-mono text-[7px] tracking-[0.2em] uppercase text-spring">
                  {story.condition}
                </span>
                <span className="px-2 py-0.5 rounded-full bg-spring/8 border border-spring/12 font-mono text-[6px] tracking-[0.15em] uppercase text-spring/70">
                  {story.plan} Plan
                </span>
                <span className="font-mono text-[7px] text-ink-faint">
                  {story.name}, {story.age} &middot; {story.duration}
                </span>
              </div>

              <p className="text-sm text-ink leading-relaxed mb-6">{story.summary}</p>

              {/* Biomarker grid */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                {story.biomarkers.map((bm) => (
                  <div key={bm.name} className="p-3 rounded-xl bg-white/[0.02] border border-border">
                    <span className="font-mono text-[6px] tracking-[0.15em] uppercase text-spring/60 block mb-2">
                      {bm.name}
                    </span>
                    <div className="flex items-center gap-2">
                      <div className="text-center">
                        <span className="font-mono text-[6px] text-ink-faint block">Before</span>
                        <span className="font-mono text-sm text-rose">{bm.before}</span>
                      </div>
                      <span className="text-spring text-xs">→</span>
                      <div className="text-center">
                        <span className="font-mono text-[6px] text-ink-faint block">After</span>
                        <span className="font-mono text-sm text-spring">{bm.after}</span>
                      </div>
                    </div>
                    {bm.unit && <span className="font-mono text-[5px] text-ink-faint block mt-1">{bm.unit}</span>}
                  </div>
                ))}
              </div>
            </div>
          </ScrollReveal>
        ))}
      </section>

      {/* CTA */}
      <section className="pb-20 text-center">
        <ScrollReveal>
          <h2 className="font-display text-[clamp(20px,3vw,32px)] font-semibold text-white">
            Your reversal starts here.
          </h2>
          <a href="/contact" className="inline-flex items-center gap-2 mt-6 px-8 py-4 bg-teal hover:bg-teal/90 text-deep font-semibold text-sm rounded-xl transition-colors">
            Book Deep Dive — ₹2,999
          </a>
        </ScrollReveal>
      </section>
    </div>
  );
}
