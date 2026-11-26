// Pakistan marriage guides migrated from marriage.international (see docs/marriage-international-migration.md).
import civilMarriage from "@/content/guides/civil-marriage-service-in-pakistan.json";
import courtProcedure from "@/content/guides/court-marriage-and-marriage-registration-in-pakistan.json";
import nadraMrc from "@/content/guides/marriage-certificates-get-marriage-certificate-online.json";
import nikahKhawan from "@/content/guides/nikah-khuwan-services-in-pakistan.json";
import nameMismatch from "@/content/guides/nikah-nama-mrc-name-mismatch-overseas-pakistanis.json";
import nikahRegistration from "@/content/guides/nikah-registration-services-in-pakistan.json";
import merged from "@/content/merged-sections.json";

const list = [
  courtProcedure,
  nikahRegistration,
  nadraMrc,
  nameMismatch,
  nikahKhawan,
  civilMarriage,
];

export const guidePages = Object.fromEntries(list.map((g) => [g.slug, g]));
export const guideSlugs = list.map((g) => g.slug);
export const guideTitles = Object.fromEntries(
  list.map((g) => [g.slug, g.shortTitle]),
);

// Extra sections merged into existing E-Marriages service pages, keyed by slug.
export const mergedSections = Object.fromEntries(
  Object.entries(merged).map(([slug, v]) => [slug, v.sections]),
);
