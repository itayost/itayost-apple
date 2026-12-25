import { MetadataRoute } from 'next'
import { getAllPosts } from '@/lib/blog'
import { getAllGuides } from '@/lib/guides'
import { portfolioData } from '@/data/portfolio'
import { getAllServices } from '@/data/services'

// lastmod only where the page carries a real date of its last significant change
// (posts, guides, services). Google uses lastmod only when it is consistently
// accurate, so pages without such a date omit it instead of claiming the build
// time (docs/google-search-central/crawling-indexing/sitemaps/build-sitemap.md).
// Only HTML pages are listed: rss.xml and the llms files are not search results.
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = 'https://www.itayost.com'
  const services = getAllServices()

  // Main static pages
  const pages: MetadataRoute.Sitemap = [
    {
      url: baseUrl,
      changeFrequency: 'weekly',
      priority: 1.0,
    },
    {
      url: `${baseUrl}/services`,
      changeFrequency: 'monthly',
      priority: 0.9,
    },
    // Service landing pages (with real lastUpdated dates)
    ...services.map(service => ({
      url: `${baseUrl}/services/${service.slug}`,
      ...(service.lastUpdated ? { lastModified: new Date(service.lastUpdated) } : {}),
      changeFrequency: 'monthly' as const,
      priority: 0.85,
    })),
    {
      url: `${baseUrl}/portfolio`,
      changeFrequency: 'weekly',
      priority: 0.8,
    },
    {
      url: `${baseUrl}/about`,
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    {
      url: `${baseUrl}/contact`,
      changeFrequency: 'yearly',
      priority: 0.8,
    },
    {
      url: `${baseUrl}/blog`,
      changeFrequency: 'weekly',
      priority: 0.7,
    },
    {
      url: `${baseUrl}/guides`,
      changeFrequency: 'weekly',
      priority: 0.7,
    },
    {
      url: `${baseUrl}/faq`,
      changeFrequency: 'monthly',
      priority: 0.6,
    },
    {
      url: `${baseUrl}/clients`,
      changeFrequency: 'monthly',
      priority: 0.6,
    },
    {
      url: `${baseUrl}/terms`,
      changeFrequency: 'yearly',
      priority: 0.3,
    },
    {
      url: `${baseUrl}/accessibility`,
      lastModified: currentDate,
      changeFrequency: 'yearly',
      priority: 0.3,
    },
    {
      url: `${baseUrl}/privacy-policy`,
      changeFrequency: 'yearly',
      priority: 0.3,
    },
  ]

  // Add pillar guide pages with real dates (higher priority than posts:
  // these are the evergreen anchor pages of the topic clusters)
  const guides = await getAllGuides()
  const guidePages: MetadataRoute.Sitemap = guides.map(guide => ({
    url: `${baseUrl}/guides/${guide.slug}`,
    lastModified: new Date(guide.lastUpdated || guide.date),
    changeFrequency: 'monthly' as const,
    priority: 0.8,
  }))
  pages.push(...guidePages)

  // Add dynamic blog posts with real dates
  const posts = await getAllPosts()
  const blogPages: MetadataRoute.Sitemap = posts.map(post => ({
    url: `${baseUrl}/blog/${post.slug}`,
    lastModified: new Date(post.lastUpdated || post.date),
    changeFrequency: 'monthly' as const,
    priority: 0.6,
  }))
  pages.push(...blogPages)

  // Add portfolio project pages
  const portfolioPages: MetadataRoute.Sitemap = portfolioData.map(project => ({
    url: `${baseUrl}/portfolio/${project.slug}`,
    changeFrequency: 'monthly' as const,
    priority: 0.7,
  }))
  pages.push(...portfolioPages)

  return pages
}