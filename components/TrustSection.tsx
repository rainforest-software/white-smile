"use client";

import { useTranslations } from "next-intl";

export function TrustSection() {
  const t = useTranslations("trust");
  const items = t.raw("items") as string[];

  return (
    <section className="bg-cream-dark py-16 md:py-20">
      <div className="mx-auto max-w-6xl px-4">
        <div className="text-center">
          <span className="text-[11px] font-semibold uppercase tracking-[0.25em] text-gold-600">Garanties</span>
          <h2 className="mt-3 font-display text-3xl font-bold text-brand-900 md:text-4xl">
            {t("title")}
          </h2>
        </div>
        <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((item) => (
            <li
              key={item}
              className="flex items-start gap-3 border border-stone-200/80 bg-white p-5 shadow-sm"
            >
              <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center" aria-hidden="true">
                <svg className="h-4 w-4 text-gold-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                </svg>
              </span>
              <span className="text-sm font-medium text-stone-800">{item}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
