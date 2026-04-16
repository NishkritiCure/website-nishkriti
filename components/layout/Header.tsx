"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { LogoFull } from "@/components/brand/Logo";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/pricing", label: "Pricing" },
  { href: "/free-tools", label: "Free Tools" },
  { href: "/blog", label: "Blog" },
  { href: "/transformations", label: "Transformations" },
  { href: "/contact", label: "Contact" },
  { href: "/forge", label: "Forge" },
];

export function Header() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-[100] h-14 bg-background/95 backdrop-blur-xl border-b border-border">
      <div className="max-w-7xl mx-auto h-full flex items-center px-5 gap-2">
        <Link href="/" className="flex-shrink-0 mr-4" onClick={() => setMobileOpen(false)}>
          <LogoFull />
        </Link>

        {/* Desktop nav */}
        <nav className="hidden lg:flex items-center gap-0 overflow-x-auto flex-1">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`h-14 flex items-center px-3 font-mono text-[7px] tracking-[0.18em] uppercase whitespace-nowrap border-b-2 transition-all duration-200 ${
                pathname === link.href
                  ? "text-spring border-spring"
                  : "text-ink-muted border-transparent hover:text-cream"
              }`}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* CTA button */}
        <Link
          href="/contact"
          className="hidden lg:flex items-center gap-2 ml-auto px-4 py-2 bg-teal hover:bg-teal/90 text-deep text-xs font-semibold rounded-lg transition-colors"
        >
          Book Deep Dive
        </Link>

        {/* Mobile hamburger */}
        <button
          className="lg:hidden ml-auto flex flex-col gap-1 p-2"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle menu"
        >
          <span className={`w-5 h-0.5 bg-cream transition-transform ${mobileOpen ? "rotate-45 translate-y-1.5" : ""}`} />
          <span className={`w-5 h-0.5 bg-cream transition-opacity ${mobileOpen ? "opacity-0" : ""}`} />
          <span className={`w-5 h-0.5 bg-cream transition-transform ${mobileOpen ? "-rotate-45 -translate-y-1.5" : ""}`} />
        </button>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <nav className="lg:hidden bg-background/98 backdrop-blur-xl border-b border-border">
          <div className="max-w-7xl mx-auto px-5 py-4 flex flex-col gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className={`py-2.5 px-3 font-mono text-[9px] tracking-[0.15em] uppercase rounded-lg transition-colors ${
                  pathname === link.href
                    ? "text-spring bg-spring/5"
                    : "text-ink-muted hover:text-cream hover:bg-white/[0.02]"
                }`}
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/contact"
              onClick={() => setMobileOpen(false)}
              className="mt-2 text-center py-3 bg-teal hover:bg-teal/90 text-deep text-xs font-semibold rounded-lg transition-colors"
            >
              Book Deep Dive
            </Link>
          </div>
        </nav>
      )}
    </header>
  );
}
