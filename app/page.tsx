import { readContent } from "@/lib/content";
import { PerLineHeadline } from "@/components/animation/PerLineHeadline";
import { ScrollReveal, StaggerContainer, StaggerItem } from "@/components/animation/ScrollReveal";
import { CounterStat } from "@/components/animation/CounterStat";
import { Marquee } from "@/components/animation/Marquee";

export default async function HomePage() {
  const content = await readContent();
  const home = content.home as {
    credentialBar: string[];
    hero: { headline: string[]; subheadline: string; ctaText: string; ctaPrice: string };
    stats: { number: string; label: string }[];
    biomarkerChips: { label: string; value: string; trend: string }[];
    marqueeItems: string[];
    trustIcons: string[];
    theGap: {
      left: { number: string; label: string; description: string };
      right: { number: string; label: string; description: string };
    };
    marketScale: { number: string; label: string }[];
    protocolSteps: { step: number; title: string; description: string }[];
    archetypes: { id: string; title: string; tagline: string; description: string; conditions: string[] }[];
    collective: { centre: string; specialists: string[] };
    instagramPosts: { type: string; title: string; category: string }[];
    finalCta: { headline: string; subheadline: string; ctaText: string };
  };

  return (
    <>
      {/* ── Credential Bar ── */}
      <div className="bg-forest/30 border-b border-border">
        <div className="max-w-7xl mx-auto px-5 py-2.5 flex items-center justify-center gap-6 overflow-x-auto">
          {home.credentialBar.map((item, i) => (
            <span key={i} className="font-mono text-[7px] tracking-[0.2em] uppercase text-spring/70 whitespace-nowrap flex items-center gap-2">
              {i > 0 && <span className="w-1 h-1 rounded-full bg-spring/20" />}
              {item}
            </span>
          ))}
        </div>
      </div>

      {/* ── Hero ── */}
      <section className="relative min-h-[90vh] flex items-center overflow-hidden">
        <div className="max-w-7xl mx-auto px-5 py-20 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left: headline */}
          <div>
            <PerLineHeadline
              lines={home.hero.headline}
              className="font-display text-[clamp(28px,4.5vw,56px)] font-semibold leading-[1.1] text-white"
            />
            <ScrollReveal delay={0.4}>
              <p className="mt-6 text-ink text-base leading-relaxed max-w-lg">
                {home.hero.subheadline}
              </p>
            </ScrollReveal>
            <ScrollReveal delay={0.6}>
              <div className="mt-8 flex items-center gap-4">
                <a
                  href="/contact"
                  className="inline-flex items-center gap-2 px-6 py-3.5 bg-teal hover:bg-teal/90 text-deep font-semibold text-sm rounded-xl transition-colors"
                >
                  {home.hero.ctaText}
                </a>
                <span className="font-mono text-xs text-ink-muted">{home.hero.ctaPrice}</span>
              </div>
            </ScrollReveal>

            {/* Stats row */}
            <ScrollReveal delay={0.8}>
              <div className="mt-10 grid grid-cols-2 sm:grid-cols-4 gap-4">
                {home.stats.map((stat, i) => (
                  <div key={i} className="text-center">
                    <div className="font-display text-2xl font-semibold text-spring">
                      <CounterStat
                        target={parseInt(stat.number.replace(/\D/g, ""))}
                        suffix={stat.number.replace(/\d/g, "")}
                      />
                    </div>
                    <div className="font-mono text-[7px] tracking-[0.15em] uppercase text-ink-muted mt-1">
                      {stat.label}
                    </div>
                  </div>
                ))}
              </div>
            </ScrollReveal>
          </div>

          {/* Right: floating biomarker chips + doctor photo area */}
          <div className="relative h-[500px] hidden lg:block">
            {/* Doctor photo placeholder */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-72 h-96 rounded-2xl bg-gradient-to-b from-forest/50 to-canopy/30 border border-border flex items-center justify-center">
                <span className="font-mono text-[8px] tracking-[0.2em] uppercase text-ink-faint">
                  Your Photo Here
                </span>
              </div>
            </div>

            {/* Floating biomarker chips */}
            {home.biomarkerChips.map((chip, i) => {
              const positions = [
                { top: "5%", right: "0%" },
                { top: "20%", left: "0%" },
                { top: "40%", right: "-5%" },
                { bottom: "30%", left: "-5%" },
                { bottom: "10%", right: "5%" },
                { top: "60%", left: "5%" },
              ];
              const pos = positions[i % positions.length];
              return (
                <div
                  key={i}
                  className="absolute px-3 py-2 bg-white/[0.03] backdrop-blur-sm border border-border rounded-lg"
                  style={{
                    ...pos,
                    animation: `orb-drift ${6 + i * 1.5}s ease-in-out infinite`,
                    animationDelay: `${i * -1.2}s`,
                  }}
                >
                  <div className="font-mono text-[6px] tracking-[0.15em] uppercase text-spring/60">
                    {chip.label}
                  </div>
                  <div className="font-mono text-xs text-white font-medium">
                    {chip.value}
                    <span className={`ml-1 text-[8px] ${
                      chip.trend === "down" ? "text-spring" :
                      chip.trend === "up" ? "text-spring" :
                      "text-ink-muted"
                    }`}>
                      {chip.trend === "down" ? "↓" : chip.trend === "up" ? "↑" : "→"}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── Marquee ── */}
      <section className="py-6 border-y border-border">
        <Marquee items={home.marqueeItems} />
      </section>

      {/* ── Trust Icons ── */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-5">
          <StaggerContainer className="flex flex-wrap justify-center gap-6">
            {home.trustIcons.map((icon, i) => (
              <StaggerItem key={i}>
                <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/[0.02] border border-border">
                  <span className="w-2 h-2 rounded-full bg-spring/30" />
                  <span className="font-mono text-[8px] tracking-[0.15em] uppercase text-ink-muted">
                    {icon}
                  </span>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* ── The Gap ── */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-5">
          <ScrollReveal>
            <div className="text-center mb-12">
              <span className="font-mono text-[8px] tracking-[0.3em] uppercase text-spring">
                The Gap
              </span>
              <h2 className="font-display text-[clamp(20px,3vw,36px)] font-semibold text-white mt-2">
                The difference between managing and reversing
              </h2>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <ScrollReveal>
              <div className="p-8 rounded-2xl bg-white/[0.015] border border-border text-center">
                <div className="font-display text-[80px] font-semibold text-ink-faint leading-none">
                  {home.theGap.left.number}
                </div>
                <div className="font-mono text-[9px] tracking-[0.2em] uppercase text-ink-muted mt-2">
                  {home.theGap.left.label}
                </div>
                <p className="text-sm text-ink-muted mt-4 leading-relaxed max-w-sm mx-auto">
                  {home.theGap.left.description}
                </p>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={0.15}>
              <div className="p-8 rounded-2xl bg-spring/[0.03] border border-spring/10 text-center">
                <div className="font-display text-[80px] font-semibold text-spring leading-none">
                  {home.theGap.right.number}
                </div>
                <div className="font-mono text-[9px] tracking-[0.2em] uppercase text-spring mt-2">
                  {home.theGap.right.label}
                </div>
                <p className="text-sm text-ink mt-4 leading-relaxed max-w-sm mx-auto">
                  {home.theGap.right.description}
                </p>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* ── Market Scale ── */}
      <section className="py-20 bg-forest/10">
        <div className="max-w-7xl mx-auto px-5">
          <ScrollReveal>
            <div className="text-center mb-12">
              <span className="font-mono text-[8px] tracking-[0.3em] uppercase text-spring">
                The Scale
              </span>
              <h2 className="font-display text-[clamp(20px,3vw,36px)] font-semibold text-white mt-2">
                The crisis no one is solving
              </h2>
            </div>
          </ScrollReveal>

          <StaggerContainer className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {home.marketScale.map((stat, i) => (
              <StaggerItem key={i}>
                <div className="text-center p-6 rounded-2xl bg-white/[0.015] border border-border">
                  <div className="font-display text-[clamp(28px,4vw,48px)] font-semibold text-spring leading-none">
                    {stat.number === "0" ? (
                      <span className="text-rose">{stat.number}</span>
                    ) : (
                      <CounterStat
                        target={parseInt(stat.number.replace(/\D/g, ""))}
                        suffix={stat.number.replace(/\d/g, "")}
                      />
                    )}
                  </div>
                  <div className="font-mono text-[8px] tracking-[0.15em] uppercase text-ink-muted mt-2">
                    {stat.label}
                  </div>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* ── Protocol Loop ── */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-5">
          <ScrollReveal>
            <div className="text-center mb-14">
              <span className="font-mono text-[8px] tracking-[0.3em] uppercase text-spring">
                The Protocol
              </span>
              <h2 className="font-display text-[clamp(20px,3vw,36px)] font-semibold text-white mt-2">
                Seven steps. One system. Continuous reversal.
              </h2>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
            {/* Steps */}
            <div className="relative">
              {/* Connecting line */}
              <div className="absolute left-[22px] top-[44px] bottom-[44px] w-px bg-gradient-to-b from-spring to-spring/5" />

              <StaggerContainer className="space-y-3" staggerDelay={0.08}>
                {home.protocolSteps.map((step) => (
                  <StaggerItem key={step.step}>
                    <div className="flex gap-4 items-start relative">
                      <div className="w-[44px] h-[44px] rounded-full border border-spring/20 bg-spring/5 flex items-center justify-center flex-shrink-0 z-10">
                        <span className="font-display text-lg text-spring">{step.step}</span>
                      </div>
                      <div className="flex-1 p-4 rounded-xl bg-white/[0.015] border border-border">
                        <h3 className="font-display text-base font-semibold text-white">{step.title}</h3>
                        <p className="text-xs text-ink-muted mt-1 leading-relaxed">{step.description}</p>
                      </div>
                    </div>
                  </StaggerItem>
                ))}
              </StaggerContainer>
            </div>

            {/* WhatsApp mockup */}
            <ScrollReveal delay={0.3}>
              <div className="rounded-2xl border border-border overflow-hidden bg-white/[0.01] max-w-sm mx-auto lg:mx-0">
                <div className="h-10 bg-emerald/10 flex items-center px-4 gap-2 border-b border-border">
                  <div className="w-6 h-6 rounded-full bg-spring/20 flex items-center justify-center">
                    <span className="text-[8px] text-spring">N</span>
                  </div>
                  <span className="font-mono text-[8px] tracking-[0.1em] text-spring">Nishkriti Health</span>
                </div>
                <div className="p-4 space-y-3">
                  <div className="max-w-[80%] px-3 py-2 rounded-lg rounded-tl-sm bg-white/[0.04] border border-border text-xs text-ink leading-relaxed">
                    Hi! Your Deep Dive results are ready. Your HbA1c is 7.8% — we can work on reversing this. Ready to see your protocol?
                  </div>
                  <div className="max-w-[60%] ml-auto px-3 py-2 rounded-lg rounded-tr-sm bg-emerald/20 border border-spring/15 text-xs text-cream leading-relaxed">
                    Yes, let&apos;s start.
                  </div>
                  <div className="max-w-[85%] px-3 py-2 rounded-lg rounded-tl-sm bg-white/[0.04] border border-border text-xs text-ink leading-relaxed">
                    Your Reset protocol is live. Nutrition plan, supplement schedule, and first checkpoint in 14 days. Everything adapts as your biomarkers change.
                  </div>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* ── Patient Archetypes ── */}
      <section className="py-20 bg-forest/10">
        <div className="max-w-7xl mx-auto px-5">
          <ScrollReveal>
            <div className="text-center mb-12">
              <span className="font-mono text-[8px] tracking-[0.3em] uppercase text-spring">
                Who We Treat
              </span>
              <h2 className="font-display text-[clamp(20px,3vw,36px)] font-semibold text-white mt-2">
                Four patients. Four protocols. One system.
              </h2>
            </div>
          </ScrollReveal>

          <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 gap-4" staggerDelay={0.1}>
            {home.archetypes.map((archetype) => (
              <StaggerItem key={archetype.id}>
                <div className="p-6 rounded-2xl bg-white/[0.015] border border-border hover:border-border-hover transition-colors group">
                  <span className="font-mono text-[7px] tracking-[0.2em] uppercase text-spring">
                    {archetype.tagline}
                  </span>
                  <h3 className="font-display text-xl font-semibold text-white mt-2">
                    {archetype.title}
                  </h3>
                  <p className="text-sm text-ink-muted mt-2 leading-relaxed">
                    {archetype.description}
                  </p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {archetype.conditions.map((cond) => (
                      <span key={cond} className="px-2 py-1 rounded-full bg-spring/5 border border-spring/10 font-mono text-[7px] tracking-[0.1em] uppercase text-spring/70">
                        {cond}
                      </span>
                    ))}
                  </div>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* ── The Collective ── */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-5">
          <ScrollReveal>
            <div className="text-center mb-16">
              <span className="font-mono text-[8px] tracking-[0.3em] uppercase text-spring">
                The Collective
              </span>
              <h2 className="font-display text-[clamp(20px,3vw,36px)] font-semibold text-white mt-2">
                One physician. Eight specialists. Your protocol.
              </h2>
            </div>
          </ScrollReveal>

          <ScrollReveal>
            <div className="relative max-w-lg mx-auto aspect-square">
              {/* Centre */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-24 h-24 rounded-full bg-spring/10 border-2 border-spring/30 flex flex-col items-center justify-center z-10">
                <div className="w-3 h-3 rounded-full bg-spring mb-1 animate-pulse" />
                <span className="font-mono text-[7px] tracking-[0.15em] uppercase text-spring">
                  {home.collective.centre}
                </span>
              </div>

              {/* Orbital ring */}
              <div className="absolute inset-8 rounded-full border border-spring/5 animate-[spin_60s_linear_infinite]" />

              {/* Specialists */}
              {home.collective.specialists.map((spec, i) => {
                const angle = (i / home.collective.specialists.length) * 2 * Math.PI - Math.PI / 2;
                const radius = 42;
                const x = 50 + radius * Math.cos(angle);
                const y = 50 + radius * Math.sin(angle);
                return (
                  <div
                    key={spec}
                    className="absolute w-16 h-16 -ml-8 -mt-8 rounded-full bg-white/[0.03] border border-border flex flex-col items-center justify-center"
                    style={{ left: `${x}%`, top: `${y}%` }}
                  >
                    {spec === "Rheumatologist" || spec === "Cardiologist" ? (
                      <div className="w-2 h-2 mb-1">
                        <svg viewBox="0 0 10 10" className="w-full h-full">
                          <line x1="5" y1="2" x2="5" y2="8" stroke="#6B1D1D" strokeWidth="1.5" />
                          <line x1="2" y1="5" x2="8" y2="5" stroke="#6B1D1D" strokeWidth="1.5" />
                        </svg>
                      </div>
                    ) : (
                      <div className="w-2 h-2 rounded-full bg-spring/30 mb-1" />
                    )}
                    <span className="font-mono text-[5px] tracking-[0.1em] uppercase text-ink-muted text-center leading-tight px-1">
                      {spec}
                    </span>
                  </div>
                );
              })}
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* ── Instagram Posts ── */}
      <section className="py-16 bg-forest/10">
        <div className="max-w-7xl mx-auto px-5">
          <ScrollReveal>
            <div className="text-center mb-10">
              <span className="font-mono text-[8px] tracking-[0.3em] uppercase text-spring">
                From Our Feed
              </span>
            </div>
          </ScrollReveal>

          <StaggerContainer className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {home.instagramPosts.map((post, i) => (
              <StaggerItem key={i}>
                <div className="aspect-square rounded-2xl bg-white/[0.015] border border-border flex flex-col items-center justify-center p-6 text-center">
                  <span className="font-mono text-[7px] tracking-[0.15em] uppercase text-spring/60 mb-3">
                    {post.type} &middot; {post.category}
                  </span>
                  <h3 className="font-display text-base font-semibold text-white leading-tight">
                    {post.title}
                  </h3>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* ── Final CTA ── */}
      <section className="py-24 relative overflow-hidden">
        {/* GROW YOUNGER watermark */}
        <div
          className="absolute inset-0 flex items-center justify-center pointer-events-none select-none"
          aria-hidden="true"
          style={{ animation: "watermark-drift 20s ease-in-out infinite" }}
        >
          <span className="font-display text-[clamp(80px,15vw,200px)] font-bold text-white/[0.02] uppercase whitespace-nowrap">
            Grow Younger
          </span>
        </div>

        <div className="max-w-3xl mx-auto px-5 text-center relative z-10">
          <ScrollReveal>
            <h2 className="font-display text-[clamp(24px,4vw,48px)] font-semibold text-white leading-tight">
              {home.finalCta.headline}
            </h2>
            <p className="mt-4 text-ink text-base leading-relaxed max-w-lg mx-auto">
              {home.finalCta.subheadline}
            </p>
            <a
              href="/contact"
              className="inline-flex items-center gap-2 mt-8 px-8 py-4 bg-teal hover:bg-teal/90 text-deep font-semibold text-sm rounded-xl transition-colors"
            >
              {home.finalCta.ctaText}
            </a>
          </ScrollReveal>
        </div>
      </section>
    </>
  );
}
