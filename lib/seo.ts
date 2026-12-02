import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { BUSINESS, type Locale } from "@/lib/business";
import { routing } from "@/i18n/routing";

export type PageKey = "home" | "services" | "pricing" | "contact" | "about";

export const PAGE_PATHS: Record<PageKey, string> = {
  home: "",
  services: "/services",
  pricing: "/pricing",
  contact: "/contact",
  about: "/about-business",
};

const OPEN_GRAPH_LOCALES: Record<Locale, string> = {
  fr: "fr_FR",
  en: "en_US",
  he: "he_IL",
};

const MIRROR_PATHS: Record<PageKey, string> = {
  home: "/index.md",
  services: "/services.md",
  pricing: "/pricing.md",
  contact: "/contact.md",
  about: "/about-business.md",
};

/** Absolute URL on BUSINESS.url: `/{locale}/` or `/{locale}{path}/`, one trailing slash. */
export function absoluteLocaleUrl(locale: string, path = ""): string {
  const trimmed = path.replace(/\/+$/, "");
  const suffix = trimmed === "" ? "" : trimmed.startsWith("/") ? trimmed : `/${trimmed}`;
  return `${BUSINESS.url}/${locale}${suffix}/`;
}

/** Plain-text mirror of a public page, with the trailing slash Next already applies. */
export function absoluteMirrorUrl(locale: string, page: PageKey): string {
  return absoluteLocaleUrl(locale, MIRROR_PATHS[page]);
}

export async function generatePageMetadata(
  locale: Locale,
  page: PageKey
): Promise<Metadata> {
  const t = await getTranslations({ locale, namespace: "metadata" });
  const title = t(`${page}.title`);
  const description = t(`${page}.description`);
  const path = PAGE_PATHS[page];
  const url = absoluteLocaleUrl(locale, path);

  const languages: Record<string, string> = {};
  for (const loc of routing.locales) {
    languages[loc] = absoluteLocaleUrl(loc, path);
  }
  languages["x-default"] = absoluteLocaleUrl(routing.defaultLocale, path);

  return {
    title,
    description,
    metadataBase: new URL(BUSINESS.url),
    alternates: {
      canonical: url,
      languages,
      types: {
        "text/plain": absoluteMirrorUrl(locale, page),
      },
    },
    openGraph: {
      title,
      description,
      url,
      siteName: BUSINESS.name,
      locale: OPEN_GRAPH_LOCALES[locale],
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-video-preview": -1,
        "max-image-preview": "large",
        "max-snippet": -1,
      },
    },
  };
}

export function getStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}
