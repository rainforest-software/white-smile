import { getTranslations, setRequestLocale } from "next-intl/server";
import { CTASection } from "@/components/CTASection";
import { PageBanner } from "@/components/PageBanner";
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

  return (
    <>
      <PageBanner
        title={visual("pages.services")}
        subtitle={t("subtitle")}
        alt={visual("alt.hero")}
        caption={visual("illustration")}
      />
      <div className="mx-auto max-w-3xl px-4 py-16 md:py-20">
        <section>
          <h2 className="text-start font-display text-4xl text-brand-900 md:text-5xl">
            {t("implantology.title")}
          </h2>
          <p className="mt-4 text-start leading-relaxed text-stone-600">
            {t("implantology.text")}
          </p>
        </section>

        <section className="mt-14 border-t border-brand-900/10 pt-10">
          <h2 className="text-start font-display text-4xl text-brand-900 md:text-5xl">
            {t("process.title")}
          </h2>
          <ol className="mt-8 list-decimal space-y-4 ps-6 text-brand-900 marker:font-display marker:text-gold-600">
            {processSteps.map((i) => (
              <li key={i} className="ps-2 leading-relaxed">
                {t(`process.steps.${i}`)}
              </li>
            ))}
          </ol>
        </section>

        <section className="mt-14 border-t border-brand-900/10 pt-10">
          <h2 className="text-start font-display text-4xl text-brand-900">
            {t("duration.title")}
          </h2>
          <p className="mt-4 text-start leading-relaxed text-stone-600">{t("duration.text")}</p>
        </section>

        <section className="mt-14 border-t border-brand-900/10 pt-10">
          <h2 className="text-start font-display text-4xl text-brand-900">
            {t("safety.title")}
          </h2>
          <p className="mt-4 text-start leading-relaxed text-stone-600">{t("safety.text")}</p>
        </section>

        <section className="mt-14 border-t border-brand-900/10 pt-10">
          <h2 className="text-start font-display text-4xl text-brand-900">
            {t("results.title")}
          </h2>
          <p className="mt-4 text-start leading-relaxed text-stone-600">{t("results.text")}</p>
        </section>
      </div>
      <CTASection />
    </>
  );
}
