import { Metadata } from 'next'
import BlogListingClient from './BlogListingClient'
import { seoConfig, DEFAULT_OG_IMAGES } from '@/config/seo'
import { JsonLd } from '@/components/common/JsonLd'
import { getAllPosts } from '@/lib/blog'
import { toSchemaDate } from '@/lib/dates'

export const metadata: Metadata = {
  title: seoConfig.pages.blog.title,
  description: seoConfig.pages.blog.description,
  keywords: seoConfig.pages.blog.keywords,
  openGraph: {
    title: seoConfig.pages.blog.title,
    description: seoConfig.pages.blog.description,
    url: seoConfig.pages.blog.canonical,
    type: 'website',
    images: DEFAULT_OG_IMAGES,
  },
  alternates: {
    canonical: seoConfig.pages.blog.canonical,
  },
}

export default async function Page() {
  const posts = await getAllPosts()

  const structuredData = {
    '@context': 'https://schema.org',
    '@graph': [
      // Blog schema
      {
        '@type': 'Blog',
        '@id': 'https://www.itayost.com/blog/#blog',
        name: seoConfig.pages.blog.title,
        description: seoConfig.pages.blog.description,
        url: seoConfig.pages.blog.canonical,
        publisher: {
          '@id': 'https://www.itayost.com/#organization',
        },
        inLanguage: 'he-IL',
      },
      seoConfig.structuredData.breadcrumbs('/blog'),
      {
        '@type': 'CollectionPage',
        '@id': 'https://www.itayost.com/blog/#webpage',
        name: seoConfig.pages.blog.title,
        description: seoConfig.pages.blog.description,
        url: seoConfig.pages.blog.canonical,
        isPartOf: {
          '@id': 'https://www.itayost.com/#website',
        },
      },
      // ItemList schema for blog posts
      {
        '@type': 'ItemList',
        '@id': 'https://www.itayost.com/blog/#itemlist',
        name: 'רשימת מאמרים בבלוג',
        description: 'מאמרים, טיפים וטריקים בנושאי פיתוח תוכנה וטכנולוגיה',
        numberOfItems: posts.length,
        itemListElement: posts.map((post, index) => ({
          '@type': 'ListItem',
          position: index + 1,
          item: {
            '@type': 'BlogPosting',
            '@id': `https://www.itayost.com/blog/${post.slug}`,
            url: `https://www.itayost.com/blog/${post.slug}`,
            name: post.title,
            headline: post.title,
            description: post.description,
            datePublished: toSchemaDate(post.date),
            author: {
              '@type': 'Person',
              name: post.author,
            },
            keywords: post.tags.join(', '),
            articleSection: post.category,
          },
        })),
      },
    ],
  }

  return (
    <>
      <JsonLd data={structuredData} />
      <BlogListingClient posts={posts} />
    </>
  )
}
