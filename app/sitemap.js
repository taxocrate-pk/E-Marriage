import { slugs } from "@/lib/page-data";
import { serviceCountryRoutes } from "@/lib/service-country-data";

export default function sitemap() {
  const now = new Date();
  return [
    {
      url: "https://e-marriages.com",
      lastModified: now,
      changeFrequency: "weekly",
      priority: 1,
    },
    ...slugs.map((slug) => ({
      url: `https://e-marriages.com/${slug}`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.8,
    })),
    // Guides copied from marriage.international now 301 back there (11 Dec 2026), so they are left out.
    ...serviceCountryRoutes.map(({ service, country }) => ({
      url: `https://e-marriages.com/services/${service}/${country}`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.9,
    })),
    ...[
      "our-services",
      "blog",
      "about",
      "contact",
      "privacy-policy",
      "terms",
      "legal-disclaimer",
    ].map((slug) => ({
      url: `https://e-marriages.com/${slug}`,
      lastModified: now,
      changeFrequency: slug === "blog" ? "weekly" : "yearly",
      priority: slug === "our-services" ? 0.9 : 0.5,
    })),
  ];
}
