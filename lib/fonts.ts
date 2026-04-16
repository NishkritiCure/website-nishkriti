import { Lora, DM_Sans, DM_Mono, Noto_Serif_Devanagari } from "next/font/google";

export const lora = Lora({
  subsets: ["latin"],
  variable: "--font-lora",
  display: "swap",
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
});

export const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
  display: "swap",
  weight: ["300", "400", "500", "600", "700"],
});

export const dmMono = DM_Mono({
  subsets: ["latin"],
  variable: "--font-dm-mono",
  display: "swap",
  weight: ["400", "500"],
});

export const notoSerifDevanagari = Noto_Serif_Devanagari({
  subsets: ["devanagari"],
  variable: "--font-noto-serif-devanagari",
  display: "swap",
  weight: ["400", "600", "700"],
});

export const fontVariables = [
  lora.variable,
  dmSans.variable,
  dmMono.variable,
  notoSerifDevanagari.variable,
].join(" ");
