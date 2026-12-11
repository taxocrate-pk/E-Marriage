/** @type {import('next').NextConfig} */
const nextConfig = {
  typescript: {
    ignoreBuildErrors: true,
  },
  async redirects() {
    return [
      // 11 Dec 2026 (owner): marriage.international is live again. The six guides copied from it
      // 301 back to their original URLs there (see docs/marriage-international-migration.md).
      ...[
        'civil-marriage-service-in-pakistan',
        'court-marriage-and-marriage-registration-in-pakistan',
        'marriage-certificates-get-marriage-certificate-online',
        'nikah-khuwan-services-in-pakistan',
        'nikah-nama-mrc-name-mismatch-overseas-pakistanis',
        'nikah-registration-services-in-pakistan',
      ].map((slug) => ({
        source: `/${slug}`,
        has: [{ type: 'host', value: 'e-marriages.com' }],
        destination: `https://marriage.international/${slug}/`,
        permanent: true,
      })),
      { source: '/court-marriage-services-in-pakistan', destination: '/court-marriage-in-pakistan', permanent: true },
      { source: '/ourt-marriage-in-procedure-islamabad-rawalpindi-fees-cost', destination: '/court-marriage-in-pakistan', permanent: true },
      { source: '/court-marriage-process-in-lahore-fees-cost-and-requirements', destination: '/court-marriage-in-pakistan', permanent: true },
      { source: '/contact-us', destination: '/contact', permanent: true },
      { source: '/about-us', destination: '/about', permanent: true },
      { source: '/international-marriage-usa', destination: '/services/online-nikah/united-states', permanent: true },
      { source: '/international-marriage-uk', destination: '/services/online-nikah/united-kingdom', permanent: true },
      { source: '/international-marriage-canada', destination: '/services/online-nikah/canada', permanent: true },
      { source: '/international-marriage-europe', destination: '/services/online-nikah/europe', permanent: true },
      { source: '/international-marriage-countries', destination: '/international-marriage', permanent: true },
      { source: '/international-marriage-services', destination: '/international-marriage', permanent: true },
      { source: '/jewish-marriage', destination: '/interfaith-marriage-in-pakistan', permanent: true },
      { source: '/marriage-by-religion', destination: '/interfaith-marriage-in-pakistan', permanent: true },
      { source: '/civil-interfaith-marriage', destination: '/interfaith-marriage-in-pakistan', permanent: true },
      // DNA 3.0 consolidation (30 Nov 2026): templated city and country pages folded into their hubs.
      { source: '/court-marriage-in-karachi', destination: '/court-marriage-in-pakistan', permanent: true },
      { source: '/court-marriage-in-lahore', destination: '/court-marriage-in-pakistan', permanent: true },
      { source: '/court-marriage-in-islamabad', destination: '/court-marriage-in-pakistan', permanent: true },
      { source: '/court-marriage-in-rawalpindi', destination: '/court-marriage-in-pakistan', permanent: true },
      { source: '/countries/:country(united-kingdom|united-states|canada|europe|australia|uae-middle-east|pakistan)', destination: '/services/online-nikah/:country', permanent: true },
      { source: '/countries', destination: '/international-marriage', permanent: true },
    ];
  },
  images: {
    unoptimized: true,
  },
}

export default nextConfig
