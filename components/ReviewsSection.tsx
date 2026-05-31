"use client";

import { useTranslations } from "next-intl";

type ReviewItem = { name: string; text: string; rating: number };

export function ReviewsSection() {
  const t = useTranslations("reviews");
  const items = t.raw("items") as ReviewItem[];

  return (
    <section className="py-16 md:py-20">
      <div className="mx-auto max-w-6xl px-4">
        <h2 className="text-center text-3xl font-bold text-slate-900 md:text-4xl">
          {t("title")}
        </h2>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {items.map((item) => (
            <blockquote
              key={item.name}
              className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm"
            >
              <div className="flex gap-1 text-amber-400" aria-label={`${item.rating} stars`}>
                {Array.from({ length: item.rating }).map((_, star) => (
                  <span key={star}>★</span>
                ))}
              </div>
              <p className="mt-4 text-slate-600">&ldquo;{item.text}&rdquo;</p>
              <footer className="mt-4 font-semibold text-slate-900">
                — {item.name}
              </footer>
            </blockquote>
          ))}
        </div>
      </div>
    </section>
  );
}
