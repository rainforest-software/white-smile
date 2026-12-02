import { BUSINESS } from "@/lib/business";

export function GET() {
  const body = {
    "@context": "https://schema.org",
    "@type": ["LocalBusiness", "DentalClinic"],
    "@id": `${BUSINESS.url}/#business`,
    name: BUSINESS.gbpName,
    url: BUSINESS.url,
    telephone: BUSINESS.phone,
    logo: `${BUSINESS.url}/logo.svg`,
    address: {
      "@type": "PostalAddress",
      streetAddress: BUSINESS.address.street,
      addressLocality: BUSINESS.address.city,
      addressCountry: BUSINESS.address.country,
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: BUSINESS.geo.latitude,
      longitude: BUSINESS.geo.longitude,
    },
    services: BUSINESS.services.map((service) => ({
      name: service.nameFr,
      nameEn: service.nameEn,
      nameHe: service.nameHe,
      description: service.descriptionFr,
      descriptionEn: service.descriptionEn,
      descriptionHe: service.descriptionHe,
    })),
    contactPoint: {
      "@type": "ContactPoint",
      telephone: BUSINESS.phone,
      availableLanguage: ["French", "Hebrew", "English"],
    },
  };

  return Response.json(body);
}
