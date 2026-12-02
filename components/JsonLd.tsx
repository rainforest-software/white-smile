import { BUSINESS, type Locale } from "@/lib/business";

const CLINIC_COPY: Record<
  Locale,
  { description: string; jobTitle: string; catalog: string }
> = {
  fr: {
    description: BUSINESS.description,
    jobTitle: "Chirurgien-dentiste",
    catalog: "Services du cabinet dentaire",
  },
  en: {
    description: BUSINESS.descriptionEn,
    jobTitle: "Dentist",
    catalog: "Dental clinic services",
  },
  he: {
    description: BUSINESS.descriptionHe,
    jobTitle: "רופא שיניים",
    catalog: "שירותי מרפאת שיניים",
  },
};

export function JsonLd({ locale }: { locale: Locale }) {
  const name = BUSINESS.gbpName;
  const copy = CLINIC_COPY[locale];

  const schema = {
    "@context": "https://schema.org",
    "@type": ["LocalBusiness", "DentalClinic"],
    "@id": `${BUSINESS.url}/#business`,
    name,
    alternateName: [
      BUSINESS.nameBrand,
      BUSINESS.nameFr,
      BUSINESS.nameEn,
      BUSINESS.nameHe,
      `@${BUSINESS.instagramHandle}`,
      "Blanchiment dentaire Jérusalem",
    ],
    description: copy.description,
    url: BUSINESS.url,
    telephone: BUSINESS.phone,
    priceRange: BUSINESS.priceRange,
    logo: `${BUSINESS.url}/logo.svg`,
    address: {
      "@type": "PostalAddress",
      streetAddress: BUSINESS.address.street,
      addressLocality: BUSINESS.address.city,
      addressRegion: BUSINESS.address.region,
      addressCountry: BUSINESS.address.country,
      description: BUSINESS.address.neighborhood,
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: BUSINESS.geo.latitude,
      longitude: BUSINESS.geo.longitude,
    },
    employee: {
      "@type": "Person",
      name: BUSINESS.practitioner,
      jobTitle: copy.jobTitle,
    },
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: copy.catalog,
      itemListElement: BUSINESS.services.map((service, index) => ({
        "@type": "Offer",
        position: index + 1,
        itemOffered: {
          "@type": "Service",
          name: { fr: service.nameFr, en: service.nameEn, he: service.nameHe }[locale],
          description: {
            fr: service.descriptionFr,
            en: service.descriptionEn,
            he: service.descriptionHe,
          }[locale],
          areaServed: {
            "@type": "City",
            name: "Jerusalem",
          },
        },
      })),
    },
    sameAs: [
      BUSINESS.social.instagram,
      BUSINESS.social.googleBusiness,
      BUSINESS.social.googleMaps,
    ],
    areaServed: {
      "@type": "City",
      name: "Jerusalem",
    },
    knowsAbout: [
      "implantology",
      "implantologie",
      "השתלות שיניים",
      "teeth whitening",
      "blanchiment dentaire",
      "blanchiment des dents",
      "הלבנת שיניים",
      "dental cleaning",
      "nettoyage dentaire",
      "dental aesthetics",
      "Mochava Guermanit",
      "German Colony Jerusalem",
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
