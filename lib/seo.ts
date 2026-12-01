import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { BUSINESS, type Locale } from "@/lib/business";
import { routing } from "@/i18n/routing";

type PageKey = "home" | "services" | "pricing" | "contact" | "about";

const PAGE_PATHS: Record<PageKey, string> = {
  home: "",
  services: "/services",
  pricing: "/pricing",
  contact: "/contact",
  about: "/about-business",
};

export async function generatePageMetadata(
  locale: Locale,
  page: PageKey
): Promise<Metadata> {
  const t = await getTranslations({ locale, namespace: "metadata" });
  const title = t(`${page}.title`);
  const description = t(`${page}.description`);
  const path = PAGE_PATHS[page];
  const url = `${BUSINESS.url}/${locale}${path}`;

  const languages: Record<string, string> = {};
  for (const loc of routing.locales) {
    languages[loc] = `${BUSINESS.url}/${loc}${path}`;
  }
  languages["x-default"] = `${BUSINESS.url}/${routing.defaultLocale}${path}`;

  return {
    title,
    description,
    metadataBase: new URL(BUSINESS.url),
    alternates: {
      canonical: url,
      languages,
    },
    openGraph: {
      title,
      description,
      url,
      siteName: BUSINESS.name,
      locale: locale === "fr" ? "fr_FR" : "he_IL",
      type: "website",
      images: [
        {
          url: "/photos/hero.jpg",
          width: 1200,
          height: 630,
          alt: locale === "he" ? "חיוך באור רך" : "Sourire en lumière douce",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: ["/photos/hero.jpg"],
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
    keywords: [
      "implantologie Jérusalem",
      "השתלות שיניים בירושלים",
      "blanchiment dentaire Jérusalem",
      "blanchiment des dents Jérusalem",
      "teeth whitening Jerusalem",
      "הלבנת שיניים בירושלים",
      "cabinet dentaire Jérusalem",
      "colonie allemande Jérusalem",
      "Mochava Guermanit",
      "Dr Chiche",
      "White Smile",
      "_white___smile_",
    ],
  };
}

export function getStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}
