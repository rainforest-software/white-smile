import type { MetadataRoute } from "next";
import { BUSINESS } from "@/lib/business";
import { routing } from "@/i18n/routing";

const pages = ["", "/services", "/pricing", "/contact", "/about-business"];

export default function sitemap(): MetadataRoute.Sitemap {
  const entries: MetadataRoute.Sitemap = [];

  for (const locale of routing.locales) {
    for (const page of pages) {
      entries.push({
        url: `${BUSINESS.url}/${locale}${page}`,
        lastModified: new Date(),
        changeFrequency: page === "" ? "weekly" : "monthly",
        priority: page === "" ? 1 : 0.8,
        alternates: {
          languages: Object.fromEntries(
            routing.locales.map((loc) => [loc, `${BUSINESS.url}/${loc}${page}`])
          ),
        },
      });
    }
  }

  return entries;
}
