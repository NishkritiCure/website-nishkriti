import { promises as fs } from "fs";
import path from "path";

const CONTENT_PATH = path.join(process.cwd(), "content", "site-content.json");

export type SiteContent = {
  global: {
    whatsappNumber: string;
    tagline: string;
    disclaimer: string;
    siteName: string;
    siteDescription: string;
  };
  home: Record<string, unknown>;
  about: Record<string, unknown>;
  services: Record<string, unknown>;
  pricing: Record<string, unknown>;
  freeTools: Record<string, unknown>;
  blog: Record<string, unknown>;
  transformations: Record<string, unknown>;
  contact: Record<string, unknown>;
  forge: Record<string, unknown>;
};

let cachedContent: SiteContent | null = null;
let cacheTime = 0;
const CACHE_TTL = 5000; // 5 seconds in dev, effectively permanent in prod after revalidate

export async function readContent(): Promise<SiteContent> {
  const now = Date.now();
  if (cachedContent && now - cacheTime < CACHE_TTL) {
    return cachedContent;
  }

  const raw = await fs.readFile(CONTENT_PATH, "utf-8");
  cachedContent = JSON.parse(raw) as SiteContent;
  cacheTime = now;
  return cachedContent;
}

export async function writeContent(content: SiteContent): Promise<void> {
  await fs.writeFile(CONTENT_PATH, JSON.stringify(content, null, 2), "utf-8");
  cachedContent = content;
  cacheTime = Date.now();
}

export function getWhatsAppUrl(
  number: string,
  message: string = ""
): string {
  const cleanNumber = number.replace(/\D/g, "");
  const encoded = encodeURIComponent(message);
  return `https://wa.me/${cleanNumber}${message ? `?text=${encoded}` : ""}`;
}
