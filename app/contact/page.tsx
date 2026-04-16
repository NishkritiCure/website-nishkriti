"use client";

import { useState } from "react";
import { PerLineHeadline } from "@/components/animation/PerLineHeadline";
import { ScrollReveal } from "@/components/animation/ScrollReveal";

const topics = [
  "Deep Dive Consultation",
  "Diabetes Reversal",
  "Thyroid Optimization",
  "PCOS Reversal",
  "Autoimmune Conditions",
  "Longevity & Optimization",
  "Forge (Performance)",
  "General Inquiry",
];

export default function ContactPage() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [topic, setTopic] = useState(topics[0]);

  const whatsappNumber = "91XXXXXXXXXX";

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const message = `Hi, I'm ${name}.\nPhone: ${phone}\nI'm interested in: ${topic}`;
    const url = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
    window.open(url, "_blank");
  }

  return (
    <div className="max-w-7xl mx-auto px-5">
      <section className="py-20">
        <div className="max-w-xl mx-auto">
          <PerLineHeadline
            lines={["Start your reversal."]}
            as="h1"
            className="font-display text-[clamp(28px,4vw,48px)] font-semibold leading-[1.1] text-white text-center"
          />
          <ScrollReveal delay={0.2}>
            <p className="mt-4 text-ink-muted text-sm text-center">
              Three fields. One conversation. We&apos;ll take it from there.
            </p>
          </ScrollReveal>

          <ScrollReveal delay={0.3}>
            <form onSubmit={handleSubmit} className="mt-10 space-y-5">
              <div>
                <label className="font-mono text-[8px] tracking-[0.2em] uppercase text-spring block mb-2">
                  Your Name
                </label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                  className="w-full px-4 py-3 rounded-xl bg-white/[0.02] border border-border focus:border-spring/30 focus:outline-none text-cream text-sm placeholder:text-ink-faint transition-colors"
                  placeholder="Dr. Sharma"
                />
              </div>

              <div>
                <label className="font-mono text-[8px] tracking-[0.2em] uppercase text-spring block mb-2">
                  Phone Number
                </label>
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  required
                  className="w-full px-4 py-3 rounded-xl bg-white/[0.02] border border-border focus:border-spring/30 focus:outline-none text-cream text-sm placeholder:text-ink-faint transition-colors"
                  placeholder="+91 98765 43210"
                />
              </div>

              <div>
                <label className="font-mono text-[8px] tracking-[0.2em] uppercase text-spring block mb-2">
                  I&apos;m Interested In
                </label>
                <select
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl bg-white/[0.02] border border-border focus:border-spring/30 focus:outline-none text-cream text-sm transition-colors appearance-none"
                >
                  {topics.map((t) => (
                    <option key={t} value={t} className="bg-deep text-cream">
                      {t}
                    </option>
                  ))}
                </select>
              </div>

              <button
                type="submit"
                className="w-full py-3.5 bg-teal hover:bg-teal/90 text-deep font-semibold text-sm rounded-xl transition-colors flex items-center justify-center gap-2"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
                  <path d="M12 0C5.373 0 0 5.373 0 12c0 2.625.846 5.059 2.284 7.034L.789 23.492a.5.5 0 00.611.611l4.458-1.495A11.96 11.96 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 22c-2.316 0-4.47-.764-6.206-2.054l-.434-.332-3.092 1.037 1.037-3.092-.332-.434A9.96 9.96 0 012 12C2 6.477 6.477 2 12 2s10 4.477 10 10-4.477 10-10 10z" />
                </svg>
                Start WhatsApp Conversation
              </button>
            </form>
          </ScrollReveal>

          <ScrollReveal delay={0.5}>
            <p className="mt-8 text-center font-mono text-[7px] tracking-[0.1em] text-ink-faint leading-relaxed">
              We collect your name, phone, and topic only. No health data is collected until proper consent is in place.
              All consultations are physician-supervised.
            </p>
          </ScrollReveal>
        </div>
      </section>
    </div>
  );
}
