# marriage.international → e-marriages.com migration

marriage.international is being allowed to expire. Its logo and unique content were moved to
e-marriages.com in November 2026. This table maps every URL in the marriage.international sitemap
(and every page in its `content/` and `legacy/pages.json`) to an action, for setting up 301 redirects later.

Moved pages keep their original slug (without the trailing slash), so the redirect is
`https://marriage.international/<slug>/` → `https://e-marriages.com/<slug>`.

## Logo

| Source asset | Used on e-marriages.com as |
| --- | --- |
| `public/logo.png` (512×512) | `public/images/brand/e-marriages-logo.png`: header and footer logo (44px, alt "E-Marriages logo"), default Open Graph image, Organization schema logo |
| `app/icon.png` (256×256) | `app/icon.png` favicon (replaces `public/icon.svg`, `icon-light-32x32.png`, `icon-dark-32x32.png`) |
| `app/apple-icon.png` (180×180) | `app/apple-icon.png` (replaces `public/apple-icon.png`) |

## Page mapping

| Source URL | Action | Target / reason |
| --- | --- | --- |
| https://marriage.international/ | Redirect to home | https://e-marriages.com/ |
| https://marriage.international/about-us/ | Redirect | https://e-marriages.com/about |
| https://marriage.international/contact-us/ | Redirect | https://e-marriages.com/contact |
| https://marriage.international/civil-marriage-service-in-pakistan/ | Moved | https://e-marriages.com/civil-marriage-service-in-pakistan |
| https://marriage.international/court-marriage-and-marriage-registration-in-pakistan/ | Moved | https://e-marriages.com/court-marriage-and-marriage-registration-in-pakistan |
| https://marriage.international/marriage-certificates-get-marriage-certificate-online/ | Moved | https://e-marriages.com/marriage-certificates-get-marriage-certificate-online |
| https://marriage.international/nikah-khuwan-services-in-pakistan/ | Moved | https://e-marriages.com/nikah-khuwan-services-in-pakistan |
| https://marriage.international/nikah-nama-mrc-name-mismatch-overseas-pakistanis/ | Moved | https://e-marriages.com/nikah-nama-mrc-name-mismatch-overseas-pakistanis |
| https://marriage.international/nikah-registration-services-in-pakistan/ | Moved | https://e-marriages.com/nikah-registration-services-in-pakistan |
| https://marriage.international/registration-of-marriage-and-nikah-services-in-pakistan/ | Merged | https://e-marriages.com/nikah-registration-services-in-pakistan (added: "Already married?" situations table, NADRA still shows single / NICOP update, marriages performed outside Pakistan, NICOP and POC, three FAQs) |
| https://marriage.international/marriage-certificate-online-marriage-online-and-marriage-registration-assistance/ | Merged | https://e-marriages.com/marriage-certificates-get-marriage-certificate-online (added: what can be done remotely table, fresh copies of an existing MRC, verifying a certificate and warning signs, decorative-certificate FAQ) |
| https://marriage.international/court-marriage/ | Merged | https://e-marriages.com/court-marriage (same topic already covered; added: preparing before you travel, common misconceptions) |
| https://marriage.international/online-nikah-service-in-pakistan/ | Merged | https://e-marriages.com/online-nikah (same topic already covered; added: roles at a proxy Nikah table and wali note, common mistakes) |
| https://marriage.international/marriage-registration-services-in-pakistan/ | Merged | https://e-marriages.com/marriage-registration (same topic already covered; added: why registration matters abroad, registration laws by community table) |
| https://marriage.international/marriage-documentatin-certificates-pakistani-and-international-use/ | Merged | https://e-marriages.com/marriage-documentation (same topic already covered; added: which Pakistani marriage records are accepted abroad, common rejection reasons). MOFA attestation service material not carried over. |
| https://marriage.international/mofa-digital-attestation-marriage-certificates-pakistan/ | Skipped | MOFA digital attestation service is not offered (owner instruction). Suggested 301: https://e-marriages.com/marriage-documentation |
| https://marriage.international/legal-services-in-pakistan-for-overseas-pakistanis-and-foreign-nationals/ | Skipped | General legal services (property, inheritance, court representation) fall outside e-marriages.com's marriage-only scope. Suggested 301: https://e-marriages.com/our-services, or a network legal site if the owner prefers |
| https://marriage.international/property-legal-services-in-pakistan-for-overseas-owners/ | Skipped | Property law is outside e-marriages.com's marriage scope. Suggested 301: https://e-marriages.com/ or a network legal site, owner to decide |
| https://marriage.international/inheritance-and-succession-matters-in-pakistan-for-overseas-pakistanis/ | Skipped | Inheritance and succession are outside e-marriages.com's marriage scope. Suggested 301: https://e-marriages.com/ or a network legal site, owner to decide |

## Editorial changes applied to moved and merged content

- "Marriage International" branding replaced with E-Marriages. Contact is the site's existing email, hello@e-marriages.com. The source WhatsApp/phone number was removed and no phone or `tel:` links were added (e-marriages.com currently publishes no WhatsApp number).
- Offers of MOFA attestation or apostille as a service were removed. Factual statements that a foreign authority may require attestation or an apostille were kept.
- Minimum-age statements now give the law only: 18 for both parties in Punjab (2026), Sindh (2013) and Islamabad Capital Territory (2025).
- No government fee figures, timelines, guarantees, reviewer names or statistics. "Cost/price" wording changed to "fees". "Our office" changed to "a lawyer's office" (e-marriages.com publishes no address).
- No links to other network sites.
