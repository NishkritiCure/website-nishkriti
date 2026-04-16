import Link from "next/link";
import { Logo } from "@/components/brand/Logo";

export function Footer() {
  return (
    <footer className="border-t border-border bg-deep/50">
      <div className="max-w-7xl mx-auto px-5 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-12">
          {/* Brand */}
          <div className="md:col-span-1">
            <div className="flex items-center gap-3 mb-4">
              <Logo size={24} />
              <span className="font-display text-sm font-semibold tracking-[0.12em] text-white uppercase">
                Nishkriti
              </span>
            </div>
            <p className="text-xs text-ink-muted leading-relaxed">
              Physician-led precision health.<br />
              Not management. Reversal.
            </p>
          </div>

          {/* Links */}
          <div>
            <h4 className="font-mono text-[7px] tracking-[0.3em] uppercase text-spring mb-4">
              Services
            </h4>
            <ul className="space-y-2">
              {["Diabetes Reversal", "Thyroid Optimization", "PCOS Reversal", "Autoimmune Protocols", "Longevity"].map(
                (item) => (
                  <li key={item}>
                    <Link href="/services" className="text-xs text-ink-muted hover:text-cream transition-colors">
                      {item}
                    </Link>
                  </li>
                )
              )}
            </ul>
          </div>

          <div>
            <h4 className="font-mono text-[7px] tracking-[0.3em] uppercase text-spring mb-4">
              Company
            </h4>
            <ul className="space-y-2">
              {[
                { label: "About", href: "/about" },
                { label: "Pricing", href: "/pricing" },
                { label: "Blog", href: "/blog" },
                { label: "Transformations", href: "/transformations" },
                { label: "Contact", href: "/contact" },
              ].map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="text-xs text-ink-muted hover:text-cream transition-colors">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-mono text-[7px] tracking-[0.3em] uppercase text-spring mb-4">
              Free Tools
            </h4>
            <ul className="space-y-2">
              {[
                "Metabolic Age Calculator",
                "BMI Decoder",
                "Hormonal Screener",
                "GLP-1 Screen",
                "Nishkriti Score",
                "Inflammation Index",
              ].map((item) => (
                <li key={item}>
                  <Link href="/free-tools" className="text-xs text-ink-muted hover:text-cream transition-colors">
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Founder quote */}
        <div className="border-t border-border pt-8 mb-8">
          <blockquote className="max-w-xl">
            <p className="font-display text-sm italic text-ink leading-relaxed">
              &ldquo;Medicine should have always been this way — precise, personal, and relentless in pursuit of reversal.&rdquo;
            </p>
            <cite className="block mt-2 font-mono text-[8px] tracking-[0.2em] uppercase text-spring not-italic">
              — Dr. Nishit, Founder
            </cite>
          </blockquote>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-border pt-6 flex flex-col sm:flex-row justify-between items-center gap-3">
          <p className="font-mono text-[7px] tracking-[0.3em] uppercase text-ink-faint">
            &copy; {new Date().getFullYear()} Nishkriti Human Optimization Institute. All rights reserved.
          </p>
          <p className="font-mono text-[6px] tracking-[0.2em] uppercase text-ink-faint">
            All protocols are physician-supervised. Individual results vary.
          </p>
        </div>
      </div>
    </footer>
  );
}
