"use client";

import { useLocale } from "next-intl";
import { Link, usePathname } from "@/i18n/routing";
import { LOCALES, type Locale } from "@/lib/business";

const localeLabels: Record<Locale, string> = {
  fr: "FR",
  en: "EN",
  he: "עב",
};

export function LanguageSwitcher() {
  const locale = useLocale() as Locale;
  const pathname = usePathname();

  return (
    <div className="flex items-center border border-white/25">
      {LOCALES.map((loc) => (
        <Link
          key={loc}
          href={pathname}
          locale={loc}
          className={`px-3 py-1.5 text-[11px] font-semibold uppercase tracking-wider transition-colors ${
            locale === loc
              ? "bg-gold-500 text-brand-950"
              : "text-cream/80 hover:text-cream"
          }`}
          aria-current={locale === loc ? "true" : undefined}
          hrefLang={loc}
        >
          {localeLabels[loc]}
        </Link>
      ))}
    </div>
  );
}
