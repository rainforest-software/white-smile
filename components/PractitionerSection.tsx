"use client";

import Image from "next/image";
import { useTranslations } from "next-intl";

export function PractitionerSection() {
  const about = useTranslations("aboutPage");
  const faq = useTranslations("faq");
  const visual = useTranslations("visual");

  return (
    <section className="bg-brand-950 text-cream">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 py-16 md:grid-cols-2 md:py-24">
        <figure>
          <div className="relative aspect-[4/3] overflow-hidden">
            <Image
              src="/photos/clinic.jpg"
              alt={visual("alt.clinic")}
              fill
              sizes="(min-width: 768px) 50vw, 100vw"
              className="object-cover"
            />
          </div>
          <figcaption className="mt-3 text-start text-xs tracking-wide text-cream/50">
            {visual("illustration")}
          </figcaption>
        </figure>
        <div className="text-start">
          <h2 className="font-display text-5xl leading-none text-cream md:text-6xl">
            {faq("items.3.q")}
          </h2>
          <p className="mt-6 text-base leading-relaxed text-cream/85">{faq("items.3.a")}</p>
          <p className="mt-4 text-base leading-relaxed text-cream/75">
            {about("who.lead")} {about("who.rest")}
          </p>
        </div>
      </div>
    </section>
  );
}
