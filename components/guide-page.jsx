import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, ChevronDown, Globe2, Mail } from "lucide-react";
import { SiteFooter, SiteHeader } from "./site-shell";
import { ContentSections } from "./content-blocks";
import { CONTACT_EMAIL, SITE_URL, organization } from "@/lib/brand";

export default function GuidePage({ page, relatedPages }) {
  const url = `${SITE_URL}/${page.slug}`;
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        name: page.title,
        description: page.description,
        url,
        publisher: organization,
      },
      {
        "@type": "Service",
        name: page.shortTitle,
        description: page.description,
        provider: organization,
        areaServed: "Pakistan",
      },
      {
        "@type": "FAQPage",
        mainEntity: page.faqs.map(([question, answer]) => ({
          "@type": "Question",
          name: question,
          acceptedAnswer: { "@type": "Answer", text: answer },
        })),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
          {
            "@type": "ListItem",
            position: 2,
            name: "Our Services",
            item: `${SITE_URL}/our-services`,
          },
          { "@type": "ListItem", position: 3, name: page.shortTitle, item: url },
        ],
      },
    ],
  };
  const heroImage = page.slug.includes("court")
    ? "/images/pages/court-marriage-international.webp"
    : page.slug.startsWith("nikah-khuwan") || page.slug.startsWith("nikah-registration")
      ? "/images/pages/online-nikah-international.webp"
      : "/images/pages/marriage-documentation-international.webp";
  const mailto = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(
    page.shortTitle,
  )}`;

  return (
    <div className="bg-ivory text-navy">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <SiteHeader />
      <main>
        <section className="relative overflow-hidden bg-navy px-6 pb-24 pt-36 lg:px-10 lg:pb-28 lg:pt-44">
          <Image
            src={heroImage}
            alt={page.shortTitle}
            fill
            priority
            sizes="100vw"
            className="object-cover object-center opacity-25"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-navy via-navy/90 to-navy/50" />
          <div className="relative mx-auto max-w-7xl">
            <nav
              aria-label="Breadcrumb"
              className="mb-10 flex flex-wrap items-center gap-2 text-xs text-white/45"
            >
              <Link href="/" className="hover:text-champagne">
                Home
              </Link>
              <span>/</span>
              <Link href="/our-services" className="hover:text-champagne">
                Our Services
              </Link>
              <span>/</span>
              <span>{page.shortTitle}</span>
            </nav>
            <div className="grid items-end gap-12 lg:grid-cols-[1.2fr_0.8fr]">
              <div>
                <p className="mb-7 flex items-center gap-3 text-xs uppercase tracking-[0.25em] text-champagne">
                  <span className="h-px w-10 bg-champagne" />
                  {page.eyebrow}
                </p>
                <h1 className="max-w-4xl font-serif text-4xl leading-[1.05] tracking-[-0.04em] text-white sm:text-5xl lg:text-6xl">
                  {page.heading}
                </h1>
                <p className="mt-8 max-w-2xl text-lg leading-8 text-white/65">
                  {page.lead}
                </p>
                <div className="mt-10 flex flex-wrap gap-4">
                  <a
                    href="#enquire"
                    className="inline-flex items-center gap-3 rounded-full bg-champagne px-6 py-3.5 text-sm font-medium text-navy transition hover:bg-white"
                  >
                    Discuss Your Case <ArrowUpRight className="size-4" />
                  </a>
                  <a
                    href="#guide"
                    className="inline-flex items-center gap-3 rounded-full border border-white/25 px-6 py-3.5 text-sm text-white transition hover:border-champagne hover:text-champagne"
                  >
                    Read the guide
                  </a>
                </div>
              </div>
              <aside className="rounded-2xl border border-white/15 bg-white/[0.06] p-7 text-sm leading-6 text-white/70 backdrop-blur-sm">
                <p className="text-xs uppercase tracking-[0.2em] text-champagne">
                  Before you start
                </p>
                <p className="mt-5">{page.cta}</p>
              </aside>
            </div>
          </div>
        </section>

        <article id="guide" className="px-6 py-20 lg:px-10 lg:py-28">
          <div className="mx-auto max-w-3xl">
            <ContentSections sections={page.sections} />
          </div>
        </article>

        <section className="bg-white px-6 py-24 lg:px-10 lg:py-28">
          <div className="mx-auto max-w-4xl">
            <div className="text-center">
              <p className="mb-5 text-xs uppercase tracking-[0.24em] text-champagne">
                Questions, answered carefully
              </p>
              <h2 className="font-serif text-4xl leading-[1.08] tracking-[-0.03em] md:text-5xl">
                Frequently asked questions
              </h2>
            </div>
            <div className="mt-14 divide-y divide-navy/15 border-y border-navy/15">
              {page.faqs.map(([question, answer]) => (
                <details key={question} className="group">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-6 font-serif text-xl marker:content-none">
                    <span>{question}</span>
                    <ChevronDown className="size-5 shrink-0 text-champagne transition group-open:rotate-180" />
                  </summary>
                  <p className="max-w-3xl pb-7 pr-10 text-sm leading-7 text-navy/60">
                    {answer}
                  </p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-[#e9e4d9] px-6 py-20 lg:px-10">
          <div className="mx-auto max-w-7xl">
            <p className="mb-6 text-xs uppercase tracking-[0.24em] text-champagne">
              Continue your research
            </p>
            <div className="grid gap-px overflow-hidden rounded-2xl bg-navy/10 md:grid-cols-2 lg:grid-cols-4">
              {page.related.map((slug) => (
                <Link
                  key={slug}
                  href={`/${slug}`}
                  className="group bg-[#e9e4d9] p-7 transition hover:bg-white"
                >
                  <Globe2 className="size-5 text-champagne" />
                  <h3 className="mt-8 font-serif text-2xl">
                    {relatedPages[slug] || slug}
                  </h3>
                  <span className="mt-5 inline-flex items-center gap-2 text-xs uppercase tracking-[0.15em] text-navy/55">
                    Read more <ArrowUpRight className="size-4 text-champagne" />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <section id="enquire" className="bg-navy px-6 py-24 lg:px-10 lg:py-32">
          <div className="mx-auto max-w-5xl text-center">
            <p className="mb-6 text-xs uppercase tracking-[0.24em] text-champagne">
              Begin with a conversation
            </p>
            <h2 className="font-serif text-5xl leading-[1.04] tracking-[-0.04em] text-white md:text-6xl">
              Send us your documents
              <br />
              <em className="font-light text-champagne">for a case review.</em>
            </h2>
            <p className="mx-auto mt-7 max-w-xl text-base leading-7 text-white/60">
              Tell us where both parties live, their nationalities and how the
              marriage documents will be used. Fees are explained after the
              review.
            </p>
            <a
              href={mailto}
              className="mt-10 inline-flex items-center gap-3 rounded-full bg-champagne px-7 py-4 text-sm font-medium text-navy transition hover:bg-white"
            >
              Email {CONTACT_EMAIL} <Mail className="size-4" />
            </a>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
