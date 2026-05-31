import { getTranslations, setRequestLocale } from "next-intl/server";
import { CTASection } from "@/components/CTASection";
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

  return (
    <>
      <div className="mx-auto max-w-4xl px-4 py-16 md:py-20">
        <h1 className="text-4xl font-bold text-slate-900">{t("title")}</h1>
        <p className="mt-4 text-lg text-slate-600">{t("subtitle")}</p>

        <section className="mt-12">
          <h2 className="text-2xl font-semibold text-slate-900">{t("process.title")}</h2>
          <ol className="mt-4 list-decimal space-y-3 ps-6 text-slate-600">
            {processSteps.map((i) => (
              <li key={i}>{t(`process.steps.${i}`)}</li>
            ))}
          </ol>
        </section>

        <section className="mt-12 rounded-2xl bg-brand-50 p-8">
          <h2 className="text-2xl font-semibold text-slate-900">{t("duration.title")}</h2>
          <p className="mt-4 text-slate-600">{t("duration.text")}</p>
        </section>

        <section className="mt-12">
          <h2 className="text-2xl font-semibold text-slate-900">{t("safety.title")}</h2>
          <p className="mt-4 text-slate-600">{t("safety.text")}</p>
        </section>

        <section className="mt-12">
          <h2 className="text-2xl font-semibold text-slate-900">{t("results.title")}</h2>
          <p className="mt-4 text-slate-600">{t("results.text")}</p>
        </section>
      </div>
      <CTASection />
    </>
  );
}
