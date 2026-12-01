import { getTranslations, setRequestLocale } from "next-intl/server";
import { CTASection } from "@/components/CTASection";
import { FaqSection } from "@/components/FaqSection";
import { PageBanner } from "@/components/PageBanner";
import { getPageCitation } from "@/lib/citations";
import { getWhatsAppUrl, type Locale } from "@/lib/business";
import { generatePageMetadata, getStaticParams } from "@/lib/seo";

export const generateMetadata = async ({
  params,
}: {
  params: Promise<{ locale: string }>;
}) => {
  const { locale } = await params;
  return generatePageMetadata(locale as Locale, "pricing");
};

export { getStaticParams as generateStaticParams };

const offers = [
  { key: "laser" as const, features: 3 },
  { key: "maintenance" as const, features: 3 },
];

export default async function PricingPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("pricingPage");
  const tWa = await getTranslations("whatsapp");
  const visual = await getTranslations("visual");
  const faq = await getTranslations("faq");
  const citation = getPageCitation(locale as Locale, "pricing");

  return (
    <>
      <PageBanner
        title={visual("pages.pricing")}
        subtitle={citation.shortAnswer}
        alt={visual("alt.hero")}
        caption={visual("illustration")}
      />
      <div className="mx-auto max-w-6xl px-4 py-16 md:py-20">
        <div className="mx-auto grid max-w-4xl gap-6 md:grid-cols-2">
          {offers.map(({ key, features }) => (
            <article
              key={key}
              className="flex flex-col border border-gold-500 bg-white p-8"
            >
              <h2 className="font-display text-4xl text-brand-900">
                {t(`packages.${key}.name`)}
              </h2>
              <p className="mt-3 font-display text-2xl text-gold-700">
                {t(`packages.${key}.price`)}
              </p>
              <ul className="mt-6 flex-1 space-y-3 text-sm text-stone-600">
                {Array.from({ length: features }, (_, i) => (
                  <li key={i} className="flex gap-2">
                    <span className="text-gold-600" aria-hidden="true">
                      —
                    </span>
                    {t(`packages.${key}.features.${i}`)}
                  </li>
                ))}
              </ul>
              <a
                href={getWhatsAppUrl(
                  `${tWa("defaultMessage")} — ${t(`packages.${key}.name`)}`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-8 block bg-gold-500 py-3 text-center font-ui text-sm tracking-[0.14em] text-brand-950 transition hover:bg-gold-400"
              >
                {t("bookPackage")}
              </a>
            </article>
          ))}
        </div>
      </div>
      <FaqSection title={faq("title")} items={citation.pairs} />
      <CTASection />
    </>
  );
}
