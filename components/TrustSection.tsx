"use client";

import { useTranslations } from "next-intl";

export function TrustSection() {
  const t = useTranslations("trust");
  const items = t.raw("items") as string[];

  return (
    <section className="py-16 md:py-20">
      <div className="mx-auto max-w-6xl px-4">
        <h2 className="text-center text-3xl font-bold text-slate-900 md:text-4xl">
          {t("title")}
        </h2>
        <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((item) => (
            <li
              key={item}
              className="flex items-center gap-3 rounded-xl border border-brand-100 bg-brand-50 px-5 py-4"
            >
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-brand-600 text-sm text-white">
                ✓
              </span>
              <span className="font-medium text-slate-800">{item}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
