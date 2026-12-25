
import { Metadata } from 'next'
import AccessibilityPage from './AccessibilityPage'
import { seoConfig } from '@/config/seo'
import { JsonLd } from '@/components/common/JsonLd'

export const metadata: Metadata = {
  title: seoConfig.pages.accessibility.title,
  description: seoConfig.pages.accessibility.description,
  keywords: seoConfig.pages.accessibility.keywords,
  openGraph: {
    title: seoConfig.pages.accessibility.title,
    description: seoConfig.pages.accessibility.description,
    url: seoConfig.pages.accessibility.canonical,
    type: 'website',
  },
  alternates: {
    canonical: seoConfig.pages.accessibility.canonical,
  },
}

export default function Page() {
  const structuredData = {
    '@context': 'https://schema.org',
    '@graph': [
      seoConfig.structuredData.organization,
      seoConfig.structuredData.breadcrumbs('/accessibility'),
      {
        '@type': 'WebPage',
        '@id': 'https://www.itayost.com/accessibility/#webpage',
        name: seoConfig.pages.accessibility.title,
        description: seoConfig.pages.accessibility.description,
        url: seoConfig.pages.accessibility.canonical,
        isPartOf: {
          '@id': 'https://www.itayost.com/#website',
        },
      },
    ],
  }

  return (
    <>
      <JsonLd data={structuredData} />
      <AccessibilityPage />
    </>
  )
}
