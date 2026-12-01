import { getTranslations, setRequestLocale } from "next-intl/server";
import { CTASection } from "@/components/CTASection";
import { FaqSection } from "@/components/FaqSection";
import { PageBanner } from "@/components/PageBanner";
import { getPageCitation } from "@/lib/citations";
import { generatePageMetadata, getStaticParams } from "@/lib/seo";
import { type Locale } from "@/lib/business";

export const generateMetadata = async ({
  params,
}: {
  params: Promise<{ locale: string }>;
}) => {
  const { locale } = await params;
  return generatePageMetadata(locale as Locale, "services");
};

export { getStaticParams as generateStaticParams };

const processSteps = [0, 1, 2, 3, 4] as const;

export default async function ServicesPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("servicesPage");
  const visual = await getTranslations("visual");
  const faq = await getTranslations("faq");
  const citation = getPageCitation(locale as Locale, "services");
  const [implantology, whitening, cleaning, aesthetic] = citation.anchors;

  return (
    <>
      <PageBanner
        title={visual("pages.services")}
        subtitle={citation.shortAnswer}
        alt={visual("alt.hero")}
        caption={visual("illustration")}
      />
      <div className="mx-auto max-w-3xl px-4 py-16 md:py-20">
        <section id={implantology.id} className="scroll-mt-24">
          <h2 className="text-start font-display text-4xl text-brand-900 md:text-5xl">
            {implantology.question}
          </h2>
          <p className="mt-4 text-start leading-relaxed text-stone-600">{implantology.answer}</p>
        </section>

        <section id={whitening.id} className="mt-14 scroll-mt-24 border-t border-brand-900/10 pt-10">
          <h2 className="text-start font-display text-4xl text-brand-900 md:text-5xl">
            {whitening.question}
          </h2>
          <p className="mt-4 text-start leading-relaxed text-stone-600">{whitening.answer}</p>
          <h3 className="mt-10 text-start font-display text-3xl text-brand-900">{t("process.title")}</h3>
          <ol className="mt-6 list-decimal space-y-4 ps-6 text-brand-900 marker:font-display marker:text-gold-600">
            {processSteps.map((i) => (
              <li key={i} className="ps-2 leading-relaxed">
                {t(`process.steps.${i}`)}
              </li>
            ))}
          </ol>
          <h3 className="mt-10 text-start font-display text-3xl text-brand-900">{t("safety.title")}</h3>
          <p className="mt-4 text-start leading-relaxed text-stone-600">{t("safety.text")}</p>
          <h3 className="mt-10 text-start font-display text-3xl text-brand-900">{t("results.title")}</h3>
          <p className="mt-4 text-start leading-relaxed text-stone-600">{t("results.text")}</p>
        </section>

        <section id={cleaning.id} className="mt-14 scroll-mt-24 border-t border-brand-900/10 pt-10">
          <h2 className="text-start font-display text-4xl text-brand-900">
            {cleaning.question}
          </h2>
          <p className="mt-4 text-start leading-relaxed text-stone-600">{cleaning.answer}</p>
        </section>

        <section id={aesthetic.id} className="mt-14 scroll-mt-24 border-t border-brand-900/10 pt-10">
          <h2 className="text-start font-display text-4xl text-brand-900">
            {aesthetic.question}
          </h2>
          <p className="mt-4 text-start leading-relaxed text-stone-600">{aesthetic.answer}</p>
        </section>
      </div>
      <FaqSection title={faq("title")} items={citation.pairs} />
      <CTASection />
    </>
  );
}
