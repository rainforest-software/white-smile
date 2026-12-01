"use client";

import Image from "next/image";
import { useTranslations } from "next-intl";

type BenefitItem = { title: string; description: string };

export function BenefitsSection() {
  const t = useTranslations("benefits");
  const visual = useTranslations("visual");
  const items = t.raw("items") as BenefitItem[];

  return (
    <section className="bg-cream py-16 md:py-24">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 md:grid-cols-2">
        <div className="text-start">
          <h2 className="font-display text-5xl leading-none text-brand-900 md:text-6xl">
            {visual("benefitsTitle")}
          </h2>
          <ul className="mt-10 space-y-8">
            {items.map((item) => (
              <li key={item.title} className="border-s-2 border-gold-500 ps-5">
                <h3 className="text-lg text-brand-900">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-stone-600">{item.description}</p>
              </li>
            ))}
          </ul>
        </div>
        <figure>
          <div className="relative aspect-[4/5] overflow-hidden">
            <Image
              src="/photos/whitening.jpg"
              alt={visual("alt.whitening")}
              fill
              sizes="(min-width: 768px) 50vw, 100vw"
              className="object-cover object-[center_20%]"
            />
          </div>
          <figcaption className="mt-3 text-start text-xs tracking-wide text-stone-500">
            {visual("illustration")}
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
