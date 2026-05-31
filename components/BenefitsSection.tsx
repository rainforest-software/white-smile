"use client";

import { useTranslations } from "next-intl";

const icons = ["✨", "🛡️", "💎", "🏥"];

type BenefitItem = { title: string; description: string };

export function BenefitsSection() {
  const t = useTranslations("benefits");
  const items = t.raw("items") as BenefitItem[];

  return (
    <section className="py-16 md:py-20">
      <div className="mx-auto max-w-6xl px-4">
        <h2 className="text-center text-3xl font-bold text-slate-900 md:text-4xl">
          {t("title")}
        </h2>
        <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((item, i) => (
            <article
              key={item.title}
              className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm transition hover:shadow-md"
            >
              <span className="text-3xl" aria-hidden="true">{icons[i]}</span>
              <h3 className="mt-4 text-lg font-semibold text-slate-900">
                {item.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                {item.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
