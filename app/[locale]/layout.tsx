import { NextIntlClientProvider } from "next-intl";
import { getMessages, setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { routing } from "@/i18n/routing";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { StickyCTA } from "@/components/StickyCTA";
import { JsonLd } from "@/components/JsonLd";
import { type Locale } from "@/lib/business";
import { Cormorant_Garamond, Frank_Ruhl_Libre, Heebo, Inter } from "next/font/google";
import "../globals.css";

const heebo = Heebo({
  subsets: ["hebrew", "latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-heebo",
  // "block" prevents the flash of fallback font (FOUT) that causes
  // different rendering on iOS vs Android while the webfont loads
  display: "block",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-inter",
  display: "block",
});

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-cormorant",
  display: "block",
});

const frankRuhl = Frank_Ruhl_Libre({
  subsets: ["hebrew", "latin"],
  weight: ["400", "500", "700"],
  variable: "--font-frank",
  display: "block",
});

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  if (!routing.locales.includes(locale as Locale)) {
    notFound();
  }

  setRequestLocale(locale);
  const messages = await getMessages();

  const fontClass = locale === "he" ? heebo.className : inter.className;

  return (
    <html lang={locale} dir={locale === "he" ? "rtl" : "ltr"} className={`${heebo.variable} ${inter.variable} ${cormorant.variable} ${frankRuhl.variable}`}>
      <head>
        <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
        <link rel="icon" href="/favicon.ico" sizes="32x32" />
        <link rel="apple-touch-icon" href="/favicon.svg" />
        <link rel="alternate" type="text/plain" href="/llms.txt" title="LLM Information" />
        <link rel="alternate" type="application/json" href="/structured-data.json" title="Structured Data" />
      </head>
      <body className={`min-h-screen bg-cream pb-20 md:pb-0 ${fontClass}`}>
        <NextIntlClientProvider messages={messages}>
          <JsonLd locale={locale as Locale} />
          <Header />
          <main>{children}</main>
          <Footer locale={locale as Locale} />
          <StickyCTA />
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
