"use client";

import { useTranslations } from "next-intl";

export function BeforeAfterSection() {
  const t = useTranslations("beforeAfter");

  return (
    <section className="bg-slate-50 py-16 md:py-20">
      <div className="mx-auto max-w-6xl px-4">
        <h2 className="text-center text-3xl font-bold text-slate-900 md:text-4xl">
          {t("title")}
        </h2>
        <p className="mt-4 text-center text-slate-600">{t("subtitle")}</p>
        <div className="mt-12 grid gap-8 md:grid-cols-3">
          {([0, 1, 2] as const).map((i) => (
            <figure key={i} className="overflow-hidden rounded-2xl bg-white shadow-sm">
              <div className="grid grid-cols-2">
                <div className="flex aspect-square items-center justify-center bg-slate-200">
                  <span className="text-sm font-medium text-slate-500">{t("before")}</span>
                </div>
                <div className="flex aspect-square items-center justify-center bg-brand-100">
                  <span className="text-sm font-medium text-brand-700">{t("after")}</span>
                </div>
              </div>
            </figure>
          ))}
        </div>
        <p className="mt-6 text-center text-xs text-slate-500">{t("disclaimer")}</p>
      </div>
    </section>
  );
}
