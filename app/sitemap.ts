import type { MetadataRoute } from "next";
import { routing } from "@/i18n/routing";
import { absoluteLocaleUrl } from "@/lib/seo";

const pages = ["", "/services", "/pricing", "/contact", "/about-business"];

export default function sitemap(): MetadataRoute.Sitemap {
  return routing.locales.flatMap((locale) =>
    pages.map((page) => {
      const languages: Record<string, string> = {};
      for (const loc of routing.locales) {
        languages[loc] = absoluteLocaleUrl(loc, page);
      }
      languages["x-default"] = absoluteLocaleUrl(routing.defaultLocale, page);

      return {
        url: absoluteLocaleUrl(locale, page),
        changeFrequency: page === "" ? "weekly" : "monthly",
        priority: page === "" ? 1 : 0.8,
        alternates: { languages },
      };
    })
  );
}
