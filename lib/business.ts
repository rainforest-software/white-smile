export const BUSINESS = {
  name: "White Smile Dental Clinic",
  nameFr: "Cabinet dentaire à Jérusalem",
  nameHe: "מרפאת שיניים בירושלים",
  nameBrand: "White Smile",
  instagramHandle: "_white___smile_",
  practitioner: "Dr Chiche",
  practitionerHe: "ד\"ר Chiche",
  description:
    "Cabinet dentaire à la colonie allemande, Jérusalem. Le Dr Chiche et son assistante dentaire. Spécialisé en implantologie, blanchiment, nettoyage et esthétique dentaire. Rendez-vous : 054-2064625.",
  descriptionHe:
    "מרפאת שיניים במושבה הגרמנית, ירושלים. ד\"ר Chiche והסייעת. התמחות בהשתלות שיניים, הלבנה, ניקוי ואסתטיקה דנטלית. לתור: 054-2064625.",
  url: "https://white-smile-tau.vercel.app",
  phone: "+972-54-206-4625",
  phoneDisplay: "054-2064625",
  whatsapp: "+972542064625",
  address: {
    street: "11 Wyndham Deedes St",
    streetHe: "וינדהם דידס 11",
    neighborhood: "Mochava Guermanit",
    neighborhoodHe: "המושבה הגרמנית",
    area: "German Colony",
    city: "Jerusalem",
    region: "Jerusalem District",
    country: "IL",
    countryName: "Israel",
  },
  geo: {
    latitude: 31.7636697,
    longitude: 35.2213271,
  },
  appointmentNote: {
    fr: "Sur rendez-vous — 054-2064625",
    he: "בתיאום מראש — 054-2064625",
  },
  priceRange: "₪₪",
  services: [
    {
      id: "implant",
      nameFr: "Implantologie",
      nameHe: "השתלות שיניים",
      descriptionFr:
        "Le cabinet est spécialisé en implantologie. Le Dr Chiche vous reçoit pour le bilan, la pose des implants et le suivi, dans un cadre prévu pour ce soin.",
      descriptionHe:
        "המרפאה מתמחה בהשתלות שיניים. ד\"ר Chiche מקבל לייעוץ, להתקנת שתלים ולמעקב, במסגרת המתאימה לטיפול הזה.",
    },
    {
      id: "whitening",
      nameFr: "Blanchiment dentaire",
      nameHe: "הלבנת שיניים",
      descriptionFr:
        "Le blanchiment laser professionnel se déroule en deux séances, avec un gel à usage professionnel.",
      descriptionHe:
        "הלבנת הלייזר המקצועית נערכת בשתי פגישות, עם ג'ל לשימוש מקצועי.",
    },
    {
      id: "cleaning",
      nameFr: "Nettoyage dentaire",
      nameHe: "ניקוי שיניים",
      descriptionFr: "Nettoyage dentaire, au cabinet.",
      descriptionHe: "ניקוי שיניים, במרפאה.",
    },
    {
      id: "aesthetic",
      nameFr: "Esthétique dentaire",
      nameHe: "אסתטיקה דנטלית",
      descriptionFr: "Esthétique dentaire, au cabinet.",
      descriptionHe: "אסתטיקה דנטלית, במרפאה.",
    },
  ],
  gbpName: "White Smile Dental Clinic",
  googleKgmid: "/g/11p2dq6rpv",
  social: {
    googleMaps:
      "https://www.google.com/maps/search/?api=1&query=White+Smile+Dental+Clinic+11+Wyndham+Deedes+Jerusalem",
    googleBusiness: "https://www.google.com/search?kgmid=/g/11p2dq6rpv",
    instagram: "https://www.instagram.com/_white___smile_/",
  },
  instagramStats: {
    posts: 30,
    followers: 105,
  },
} as const;

export const LOCALES = ["fr", "he"] as const;
export type Locale = (typeof LOCALES)[number];

export const DEFAULT_LOCALE: Locale = "fr";

export function getWhatsAppUrl(message: string): string {
  return `https://wa.me/${BUSINESS.whatsapp.replace(/\D/g, "")}?text=${encodeURIComponent(message)}`;
}

export function getTelUrl(): string {
  return `tel:${BUSINESS.phone}`;
}

export function getBusinessName(locale: Locale): string {
  const names: Record<Locale, string> = {
    fr: BUSINESS.gbpName,
    he: BUSINESS.gbpName,
  };
  return names[locale];
}

export function getFullAddress(locale: Locale): string {
  if (locale === "he") {
    return `${BUSINESS.address.streetHe}, ירושלים, ישראל`;
  }
  return `${BUSINESS.address.street}, Jérusalem, Israël`;
}

export function getFullAddressWithNeighborhood(locale: Locale): string {
  if (locale === "he") {
    return `${BUSINESS.address.streetHe}, ${BUSINESS.address.neighborhoodHe}, ירושלים`;
  }
  return `${BUSINESS.address.street}, ${BUSINESS.address.neighborhood}, Jérusalem`;
}
