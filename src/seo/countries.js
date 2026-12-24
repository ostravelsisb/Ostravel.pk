import { SITE_URL, ORG_REF } from "./site";

// Some Firestore names are stored without spaces ("SouthKorea"); fix for display.
const DISPLAY_NAMES = {
  czechrepublic: "Czech Republic",
  "south-africa": "South Africa",
  "south-korea": "South Korea",
  "sri-lanka": "Sri Lanka",
  "united-kingdom": "UK",
  "united-states": "USA",
};
export const displayName = (slug, name) => DISPLAY_NAMES[slug] || name || slug;

export const REGIONS = [
  { key: "schengen", label: "Schengen visas", slugs: ["austria", "belgium", "bulgaria", "czechrepublic", "denmark", "estonia", "finland", "france", "germany", "greece", "hungary", "italy", "lithuania", "netherlands", "norway", "poland", "portugal", "romania", "spain", "switzerland"] },
  { key: "global", label: "UK, USA, Canada and more", slugs: ["united-kingdom", "united-states", "canada", "australia", "ireland", "south-africa"] },
  { key: "asia", label: "Asia and Middle East visas", slugs: ["malaysia", "thailand", "indonesia", "vietnam", "singapore", "cambodia", "philippines", "china", "japan", "south-korea", "sri-lanka", "nepal", "maldives", "uae", "qatar", "bahrain", "turkey", "azerbaijan", "kazakhstan", "tajikistan"] },
  { key: "africa", label: "Africa visas", slugs: ["egypt", "morocco", "ethiopia", "kenya", "uganda", "zambia"] },
];
const titleCase = (slug) => slug.replace(/-/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());
export const slugName = (slug) => (slug === "uae" ? "UAE" : DISPLAY_NAMES[slug] || titleCase(slug));
export const regionOf = (slug) => REGIONS.find((r) => r.slugs.includes(slug));

export function relatedCountries(slug, limit = 8) {
  const region = regionOf(slug);
  if (!region) return [];
  // Rotate so every page in a region links to different neighbours.
  const i = region.slugs.indexOf(slug);
  return [...region.slugs.slice(i + 1), ...region.slugs.slice(0, i)].slice(0, limit);
}

// A country with no document list is a placeholder, not a page worth indexing.
export const isThin = (c) => !(c.visaCards || []).some((v) => v.documents?.length);

export const visaFee = (v) =>
  v.totalFee || [v.feeNormal, v.feeUrgent].filter(Boolean).join(" / ") || "Ask us for the current fee";

const isInfoValue = (s) => s && !/^(varies|tbd|as per)/i.test(s);

export function countrySeo(slug, country) {
  const name = displayName(slug, country.name);
  const cards = country.visaCards || [];
  const main = cards.find((v) => !/not available/i.test(v.title)) || cards[0] || {};
  const inbound = slug === "pakistan";
  const docs = main.documents?.length || 0;
  const hasFee = !!(main.totalFee || main.feeNormal);

  const title = inbound ? "Pakistan Tourist Visa & Tours for Foreigners" : `${name} Visa from Pakistan: Fee & Documents`;
  const heading = inbound ? "Pakistan Visa for Foreign Visitors" : `${name} Visa from Pakistan`;
  const subheading = inbound ? "E-visa requirements for travellers coming to Pakistan" : "Visa requirements for Pakistani citizens";

  const available = cards.filter((v) => !/not available/i.test(v.title));
  const several = available.length > 1;
  const short = (s) => s.replace(/\s*-?\s*\([^)]*\)/g, "").trim();

  const who = inbound ? "Pakistan visa for foreign visitors" : `${name} visa for Pakistani citizens`;
  const facts = several
    ? "visa types, fees, processing times"
    : [
        hasFee && `fee ${short(main.totalFee || main.feeNormal)}`,
        isInfoValue(main.processingTime) && `processing ${short(main.processingTime)}`,
      ].filter(Boolean).join(", ");
  let description = `${who}: ${facts ? `${facts}, ` : ""}documents checklist and embassy details.`;
  const cta = " Apply with OS Travels, Islamabad.";
  if (description.length + cta.length <= 160) description += cta;

  const lead = [
    several
      ? `${inbound ? "Foreign visitors to Pakistan" : `Pakistani citizens travelling to ${name}`} have ${available.length} options: ${available
          .map((v) => `${v.title}${v.category && available.some((o) => o !== v && o.title === v.title) ? ` (${v.validity})` : ""}, ${visaFee(v)}`)
          .join("; ")}.`
      : inbound
        ? `Foreign visitors to Pakistan can apply for the ${main.title}.`
        : `Pakistani citizens can get the ${main.title} with help from OS Travels & Tours in Islamabad.`,
    !several && hasFee && `The listed fee is ${visaFee(main)}.`,
    !several && isInfoValue(main.processingTime) && `Processing time: ${main.processingTime}.`,
    !several && isInfoValue(main.stay) && `Permitted stay: ${main.stay}.`,
    !several && docs > 0 && `You need ${docs} documents, listed below.`,
    several && "Compare processing times and stay in the table, then check the documents list for each type.",
    "The embassy or immigration authority makes the final decision.",
  ].filter(Boolean).join(" ");

  const schema = {
    "@type": "Service",
    "@id": `${SITE_URL}/visa/${slug}#service`,
    name: inbound ? "Pakistan visa assistance" : `${name} visa assistance`,
    serviceType: "Visa application assistance",
    provider: ORG_REF,
    areaServed: { "@type": "Country", name: "Pakistan" },
    url: `${SITE_URL}/visa/${slug}`,
  };
  return { name, title, heading, subheading, description, lead, schema, inbound };
}
