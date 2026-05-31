import { getTranslations, setRequestLocale } from "next-intl/server";
import { CTASection } from "@/components/CTASection";
import { ContactForm } from "@/components/ContactForm";
import { generatePageMetadata, getStaticParams } from "@/lib/seo";
import { type Locale } from "@/lib/business";

export const generateMetadata = async ({
  params,
}: {
  params: Promise<{ locale: string }>;
}) => {
  const { locale } = await params;
  return generatePageMetadata(locale as Locale, "contact");
};

export { getStaticParams as generateStaticParams };

export default async function ContactPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("contactPage");

  return (
    <>
      <div className="mx-auto max-w-6xl px-4 py-16 md:py-20">
        <h1 className="text-4xl font-bold text-slate-900">{t("title")}</h1>
        <p className="mt-4 text-lg text-slate-600">{t("subtitle")}</p>
        <div className="mt-12">
          <ContactForm locale={locale as Locale} />
        </div>
      </div>
      <CTASection />
    </>
  );
}
