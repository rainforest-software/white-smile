import { getTranslations, setRequestLocale } from "next-intl/server";
import { CTASection } from "@/components/CTASection";
import { ContactForm } from "@/components/ContactForm";
import { PageBanner } from "@/components/PageBanner";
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
  const visual = await getTranslations("visual");

  return (
    <>
      <PageBanner
        title={visual("pages.contact")}
        subtitle={t("subtitle")}
        alt={visual("alt.hero")}
        caption={visual("illustration")}
      />
      <div className="mx-auto max-w-6xl px-4 py-16 md:py-20">
        <ContactForm locale={locale as Locale} />
      </div>
      <CTASection />
    </>
  );
}
