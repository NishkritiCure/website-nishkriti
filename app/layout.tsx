import type { Metadata } from "next";
import { fontVariables } from "@/lib/fonts";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { ScrollProgress } from "@/components/layout/ScrollProgress";
import { AmbientOrbs } from "@/components/layout/AmbientOrbs";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Nishkriti — Physician-Led Precision Health",
    template: "%s | Nishkriti",
  },
  description:
    "Nishkriti Human Optimization Institute — Physician-led precision health protocols for disease reversal, longevity, and human performance. 412 biomarkers. 8+ specialists. One protocol.",
  keywords: [
    "precision health",
    "disease reversal",
    "diabetes reversal",
    "thyroid optimization",
    "PCOS reversal",
    "longevity",
    "biomarker tracking",
    "physician-led health",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${fontVariables} h-full`}>
      <body className="min-h-full flex flex-col antialiased">
        <ScrollProgress />
        <AmbientOrbs />
        <Header />
        <main className="flex-1 relative z-[1] pt-14">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
