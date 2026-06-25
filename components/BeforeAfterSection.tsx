"use client";

import { useTranslations } from "next-intl";

export function BeforeAfterSection() {
  const t = useTranslations("beforeAfter");

  return (
    <section className="bg-white py-16 md:py-20">
      <div className="mx-auto max-w-6xl px-4">
        <div className="text-center">
          <span className="text-[11px] font-semibold uppercase tracking-[0.25em] text-gold-600">
            Résultats
          </span>
          <h2 className="mt-3 font-display text-3xl font-bold text-brand-900 md:text-4xl">
            {t("title")}
          </h2>
          <p className="mt-4 text-stone-500">{t("subtitle")}</p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {([0, 1, 2] as const).map((i) => (
            <figure key={i} className="overflow-hidden border border-stone-200 bg-cream">
              <div className="grid grid-cols-2">
                <div className="flex aspect-square flex-col items-center justify-center gap-2 bg-stone-100 p-4">
                  <span className="text-[10px] font-semibold uppercase tracking-widest text-stone-400">
                    {t("before")}
                  </span>
                  <div className="h-10 w-10 rounded-full border-2 border-dashed border-stone-300" />
                </div>
                <div className="flex aspect-square flex-col items-center justify-center gap-2 bg-brand-50 p-4">
                  <span className="text-[10px] font-semibold uppercase tracking-widest text-brand-400">
                    {t("after")}
                  </span>
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gold-100">
                    <svg className="h-5 w-5 text-gold-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09z" />
                    </svg>
                  </div>
                </div>
              </div>
              <figcaption className="border-t border-stone-200 px-4 py-2.5 text-xs text-stone-400">
                Patient #{i + 1}
              </figcaption>
            </figure>
          ))}
        </div>

        <p className="mt-6 text-center text-xs text-stone-400">{t("disclaimer")}</p>
      </div>
    </section>
  );
}
