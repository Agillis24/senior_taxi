// Jediné místo pro stránky webu a jejich SEO. Používá ho router (App.tsx),
// aktualizace hlavičky při přechodu mezi stránkami i build (scripts/copy-routes.mjs).

import { COMPANY, EMAIL, PHONE } from "./contact";

const DOMAIN = "https://seniortaxiostrava.cz";
const SITE_NAME = "Senior Taxi Ostrava";
const ROBOTS = "index,follow,max-image-preview:large,max-snippet:-1,max-video-preview:-1";

type Page = {
  /** id sekce, na kterou se po otevření stránky odscrolluje */
  sectionId: string | null;
  title: string;
  description: string;
  keywords: string;
};

export const PAGES: Record<string, Page> = {
  "/": {
    sectionId: null,
    title: "Senior Taxi Ostrava | Doprava seniorů pro města a obce",
    description:
      "Zajišťujeme provoz senior taxi pro města, obce a organizace: vozidla, řidiči, dispečink, evidence jízd a měsíční vyúčtování.",
    keywords:
      "senior taxi ostrava, doprava senioru, preprava senioru, senior taxi moravskoslezsky kraj, bezpecna preprava senioru",
  },
  "/pro-mesta-a-obce": {
    sectionId: "pro-mesta-a-obce",
    title: "Pro města a obce | Senior Taxi Ostrava",
    description:
      "Senior taxi pro vaše město nebo obec: rozsah podle potřeb, GPS a elektronická kniha jízd, pravidelný reporting a pojištěná vozidla.",
    keywords:
      "senior taxi pro mesta a obce, provozovatel senior taxi, senior taxi pro obec, doprava senioru pro mesta",
  },
  "/sluzby": {
    sectionId: "sluzby",
    title: "Služby | Senior Taxi Ostrava",
    description:
      "Kam Vás odvezeme: zdravotní péče, úřady, nákupy i sociální aktivity. Senior Taxi Ostrava – bezpečně a v klidu.",
    keywords:
      "sluzby senior taxi, senior doprava k lekari, doprava na urady, doprava na nakupy, socialni doprava senioru",
  },
  "/media": {
    sectionId: "media",
    title: "Média | Senior Taxi Ostrava",
    description:
      "Kde o nás psali: výběr článků a reportáží o Senior Taxi a spolupracujících městech a organizacích.",
    keywords: "media senior taxi, clanky senior taxi, reportaze senior taxi ostrava",
  },
  "/klienti": {
    sectionId: "klienti",
    title: "Partneři | Senior Taxi Ostrava",
    description:
      "Města a organizace, se kterými spolupracujeme. Senior Taxi – důraz na bezpečí, kvalitu a spolehlivost.",
    keywords: "klienti senior taxi, mesta a obce senior taxi, spoluprace senior taxi",
  },
  "/jak-to-funguje": {
    sectionId: "jak-to-funguje",
    title: "Jak to funguje | Senior Taxi Ostrava",
    description:
      "Jak senior taxi funguje: objednání, vyzvednutí, GPS evidence jízd a měsíční fakturace pro instituce.",
    keywords: "jak funguje senior taxi, objednani senior taxi, gps evidence jizd senioru",
  },
  "/kontakt": {
    sectionId: "kontakt",
    title: "Kontakt | Senior Taxi Ostrava",
    description:
      "Chcete senior taxi i u Vás? Napište nám na info@seniortaxiostrava.cz. Odpovíme do 24 hodin.",
    keywords: "kontakt senior taxi ostrava, senior taxi email, poptavka senior taxi",
  },
};

const canonicalUrl = (path: string) => `${DOMAIN}${path}`;

const BUSINESS = {
  "@type": "LocalBusiness",
  "@id": `${DOMAIN}/#business`,
  name: SITE_NAME,
  legalName: COMPANY.name,
  url: `${DOMAIN}/`,
  email: EMAIL,
  telephone: PHONE,
  image: `${DOMAIN}/og.jpg`,
  vatID: COMPANY.dic,
  areaServed: "Moravskoslezský kraj",
  address: {
    "@type": "PostalAddress",
    streetAddress: COMPANY.street,
    postalCode: COMPANY.postalCode,
    addressLocality: COMPANY.city,
    addressCountry: "CZ",
  },
  sameAs: [
    "https://www.facebook.com/profile.php?id=61587700792713",
    "https://www.instagram.com/taxiostrava/",
  ],
};

function structuredData(path: string) {
  const page = PAGES[path];
  const url = canonicalUrl(path);
  const name = page.title.split("|")[0].trim();

  const graph: object[] = [
    BUSINESS,
    {
      "@type": "WebSite",
      "@id": `${DOMAIN}/#website`,
      url: `${DOMAIN}/`,
      name: SITE_NAME,
      inLanguage: "cs-CZ",
      publisher: { "@id": BUSINESS["@id"] },
    },
    {
      "@type": "WebPage",
      "@id": url,
      url,
      name,
      description: page.description,
      inLanguage: "cs-CZ",
      isPartOf: { "@id": `${DOMAIN}/#website` },
    },
  ];

  if (path !== "/") {
    graph.push({
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: SITE_NAME, item: `${DOMAIN}/` },
        { "@type": "ListItem", position: 2, name, item: url },
      ],
    });
  }

  return { "@context": "https://schema.org", "@graph": graph };
}

const escapeAttr = (value: string) =>
  value.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");

/** Obsah <head> závislý na stránce; při buildu se vloží do HTML místo <!--page-head-->. */
export function renderHead(path: string) {
  const page = PAGES[path];
  const title = escapeAttr(page.title);
  const description = escapeAttr(page.description);
  const url = canonicalUrl(path);
  const jsonLd = JSON.stringify(structuredData(path)).replace(/</g, "\\u003c");

  return [
    `<title>${title}</title>`,
    `<meta name="description" content="${description}" />`,
    `<meta name="keywords" content="${escapeAttr(page.keywords)}" />`,
    `<meta name="robots" content="${ROBOTS}" />`,
    `<link rel="canonical" href="${url}" />`,
    `<meta property="og:title" content="${title}" />`,
    `<meta property="og:description" content="${description}" />`,
    `<meta property="og:url" content="${url}" />`,
    `<meta name="twitter:title" content="${title}" />`,
    `<meta name="twitter:description" content="${description}" />`,
    `<script type="application/ld+json">${jsonLd}</script>`,
  ].join("\n    ");
}

/** Při přechodu mezi stránkami bez načtení nového HTML srovná titulek a canonical. */
export function updateHead(path: string) {
  const page = PAGES[path] ?? PAGES["/"];
  document.title = page.title;
  document
    .querySelector('meta[name="description"]')
    ?.setAttribute("content", page.description);
  document
    .querySelector('link[rel="canonical"]')
    ?.setAttribute("href", canonicalUrl(path in PAGES ? path : "/"));
}
