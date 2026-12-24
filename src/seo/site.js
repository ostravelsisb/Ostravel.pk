// Single source of truth for domain + business details (canonicals, sitemap,
// structured data). If the live domain changes, change SITE_URL here only.
export const SITE_URL = "https://www.ostravel.pk";
export const SITE_NAME = "OS Travels & Tours";
export const DEFAULT_IMAGE = `${SITE_URL}/images/og-default.jpg`;

export const BUSINESS = {
  phone: "+92512120700",
  mobile: "+923335542877",
  email: "info@ostravels.com",
  streetAddress: "Office # 3, Aaly Plaza, Fazal-e-Haq Road, Block E, G-6/2, Blue Area",
  facebook: "https://www.facebook.com/osconsultants01",
};

const ORG_ID = `${SITE_URL}/#organization`;
const WEBSITE_ID = `${SITE_URL}/#website`;
export const ORG_REF = { "@id": ORG_ID };
export const WEBSITE_REF = { "@id": WEBSITE_ID };

export const organizationSchema = {
  "@type": "TravelAgency",
  "@id": ORG_ID,
  name: SITE_NAME,
  alternateName: ["O.S Travel & Tours", "OS Travels", "OS Travels Islamabad"],
  url: `${SITE_URL}/`,
  logo: `${SITE_URL}/images/logo-ostravels.png`,
  image: DEFAULT_IMAGE,
  description:
    "Travel agency in Blue Area, Islamabad, offering visa file processing, e-visas, Umrah packages, flight and hotel booking and travel insurance.",
  telephone: BUSINESS.phone,
  email: BUSINESS.email,
  foundingDate: "2009",
  address: {
    "@type": "PostalAddress",
    streetAddress: BUSINESS.streetAddress,
    addressLocality: "Islamabad",
    addressRegion: "Islamabad Capital Territory",
    postalCode: "44000",
    addressCountry: "PK",
  },
  geo: { "@type": "GeoCoordinates", latitude: 33.7178385, longitude: 73.0733661 },
  openingHoursSpecification: {
    "@type": "OpeningHoursSpecification",
    dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
    opens: "10:00",
    closes: "19:00",
  },
  areaServed: { "@type": "Country", name: "Pakistan" },
  contactPoint: [
    { "@type": "ContactPoint", telephone: BUSINESS.phone, contactType: "customer service", areaServed: "PK", availableLanguage: ["en", "ur"] },
    { "@type": "ContactPoint", telephone: BUSINESS.mobile, contactType: "customer service", areaServed: "PK", availableLanguage: ["en", "ur"] },
  ],
  sameAs: [BUSINESS.facebook],
};

export const websiteSchema = {
  "@type": "WebSite",
  "@id": WEBSITE_ID,
  url: `${SITE_URL}/`,
  name: SITE_NAME,
  alternateName: "OS Travels",
  inLanguage: "en-PK",
  publisher: ORG_REF,
};

// Account / checkout / admin screens: never prerendered, always noindex.
export const PRIVATE_PATHS = [
  "/admin", "/subadmin", "/dashboard", "/login", "/signup", "/purchase",
  "/paypage", "/payment-return", "/bookingconfirmation", "/apply-visa",
  "/visa-payment", "/umrah-payment", "/visa-confirmation",
];
export const isPrivatePath = (pathname) =>
  PRIVATE_PATHS.some((p) => pathname === p || pathname.startsWith(`${p}/`));

// Static public pages: rendered to HTML at build time and listed in the sitemap.
export const PUBLIC_PAGES = [
  "/", "/visas", "/fileprocessing", "/haj", "/about", "/contact",
  "/reviews", "/blog", "/privacy-policy", "/terms-of-service",
];
