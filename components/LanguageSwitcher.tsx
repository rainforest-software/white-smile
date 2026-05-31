"use client";

import { useLocale } from "next-intl";
import { Link, usePathname } from "@/i18n/routing";
import { type Locale } from "@/lib/business";

const localeLabels: Record<Locale, string> = {
  fr: "FR",
  he: "עב",
};

export function LanguageSwitcher() {
  const locale = useLocale() as Locale;
  const pathname = usePathname();

  return (
    <div className="flex items-center gap-1 rounded-full border border-slate-200 bg-white p-1">
      {(["fr", "he"] as Locale[]).map((loc) => (
        <Link
          key={loc}
          href={pathname}
          locale={loc}
          className={`rounded-full px-3 py-1 text-sm font-medium transition-colors ${
            locale === loc
              ? "bg-brand-600 text-white"
              : "text-slate-600 hover:text-brand-600"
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
