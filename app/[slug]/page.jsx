import { notFound } from 'next/navigation'
import ServicePage from '@/components/service-page'
import GuidePage from '@/components/guide-page'
import { pages, slugs, relatedPages } from '@/lib/page-data'
import { guidePages, guideSlugs } from '@/lib/guide-pages'
import { ogLogo } from '@/lib/brand'

export function generateStaticParams() {
  return [...slugs, ...guideSlugs].map(slug => ({ slug }))
}

export async function generateMetadata({ params }) {
  const { slug } = await params
  const guide = guidePages[slug]
  if (guide) {
    return {
      title: guide.title,
      description: guide.description,
      alternates: { canonical: `https://e-marriages.com/${slug}` },
      openGraph: { title: guide.title, description: guide.description, url: `https://e-marriages.com/${slug}`, type: 'article', images: [ogLogo] },
    }
  }
  const page = pages[slug]
  if (!page) return {}
  return {
    title: page.title,
    description: page.description,
    keywords: [page.shortTitle, `${page.shortTitle} services`, `${page.shortTitle} international`, 'E-Marriages'],
    alternates: { canonical: `https://e-marriages.com/${slug}` },
    openGraph: { title: page.title, description: page.description, url: `https://e-marriages.com/${slug}`, type: 'website', images: [ogLogo] },
  }
}

export default async function Page({ params }) {
  const { slug } = await params
  const guide = guidePages[slug]
  if (guide) return <GuidePage page={guide} relatedPages={relatedPages} />
  const page = pages[slug]
  if (!page) notFound()
  return <ServicePage page={page} />
}
