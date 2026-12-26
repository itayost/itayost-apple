import fs from 'fs'
import path from 'path'
import matter from 'gray-matter'
import { describe, test, expect } from 'vitest'
import { getAllPosts } from './blog'
import { getAllGuides } from './guides'
import { categoryServiceMap } from '@/config/categoryServices'
import { clusters } from '@/config/clusters'
import { servicesData } from '@/data/services'
import {
  seoConfig,
  SITE_TITLE_SUFFIX,
  SERP_TITLE_MAX,
  META_DESCRIPTION_MIN,
  META_DESCRIPTION_MAX,
} from '@/config/seo'

// Snippet standard: the rendered <title> must fit Google's display budget
// and descriptions must be substantial but untruncated.
//
// Legacy posts that predate the standard are grandfathered below. The list is
// a ratchet: a slug may only be removed (by fixing its frontmatter), never
// added. New content must comply from day one.
const LEGACY_LONG_TITLES = [
  'app-store-upload-guide-2025',
  'building-online-store-israel-complete-guide',
  'contact-forms-best-practices-conversion',
  'custom-crm-vs-monday-hubspot-2026',
  'custom-website-vs-wix-squarespace-2026',
  'ecommerce-platform-comparison-israel-2025',
  'mobile-first-design-importance-2025',
  'nextjs-vs-wordpress-2025',
  'react-native-vs-native-2025',
  'react-vs-wordpress-2024',
  'seo-basics-small-business-israel',
  'website-speed-optimization-guide',
]

// Static pages that predate the standard, same ratchet rules as above.
// 'home' additionally double-brands (its title starts with the brand AND the
// layout template appends the suffix) — fixing it is a content decision.
const LEGACY_LONG_PAGE_TITLES = ['home', 'web-development', 'landing-pages']

const renderedTitleLength = (seoTitle: string) =>
  seoTitle.length + SITE_TITLE_SUFFIX.length

// Service routes that actually have a page.tsx under src/app/services/.
// /services/custom-software and /services/applications are empty dirs that 404.
const VALID_SERVICE_SLUGS = [
  'web-development',
  'mobile-apps',
  'crm-systems',
  'ecommerce',
  'landing-pages',
  'ui-ux-design',
  'automations',
]

const readMarkdownFiles = (dir: string) => {
  const abs = path.join(process.cwd(), dir)
  return fs
    .readdirSync(abs)
    .filter(f => f.endsWith('.md') && f !== 'README.md')
    .map(f => {
      const { data, content } = matter(fs.readFileSync(path.join(abs, f), 'utf8'))
      return { slug: f.replace(/\.md$/, ''), data, body: content }
    })
}

const serviceLinksIn = (body: string) =>
  Array.from(body.matchAll(/\]\(\/services\/([a-z-]+)/g)).flatMap(m =>
    m[1] ? [m[1]] : []
  )

describe('content snippet invariants', () => {
  test('every non-legacy blog post renders a title within the SERP budget', async () => {
    // Arrange
    const posts = await getAllPosts()
    const enforced = posts.filter(p => !LEGACY_LONG_TITLES.includes(p.slug))

    // Act
    const violations = enforced
      .filter(p => renderedTitleLength(p.metaTitle || p.title) > SERP_TITLE_MAX)
      .map(p => `${p.slug} (${renderedTitleLength(p.metaTitle || p.title)})`)

    // Assert
    expect(violations).toEqual([])
  })

  test('every blog post description is within the meta description range', async () => {
    // Arrange
    const posts = await getAllPosts()

    // Act
    const violations = posts
      .filter(
        p =>
          p.description.length < META_DESCRIPTION_MIN ||
          p.description.length > META_DESCRIPTION_MAX
      )
      .map(p => `${p.slug} (${p.description.length})`)

    // Assert
    expect(violations).toEqual([])
  })

  test('every guide renders a title and description within budget', async () => {
    // Arrange
    const guides = await getAllGuides()

    // Act
    const titleViolations = guides
      .filter(g => renderedTitleLength(g.metaTitle || g.title) > SERP_TITLE_MAX)
      .map(g => g.slug)
    const descViolations = guides
      .filter(
        g =>
          g.description.length < META_DESCRIPTION_MIN ||
          g.description.length > META_DESCRIPTION_MAX
      )
      .map(g => g.slug)

    // Assert
    expect(titleViolations).toEqual([])
    expect(descViolations).toEqual([])
  })

  test('every non-legacy seoConfig page renders a title within the SERP budget', () => {
    // Arrange
    const pages = Object.entries(seoConfig.pages).filter(
      ([slug]) => !LEGACY_LONG_PAGE_TITLES.includes(slug)
    )

    // Act
    const violations = pages
      .filter(([, page]) => renderedTitleLength(page.title) > SERP_TITLE_MAX)
      .map(([slug, page]) => `${slug} (${renderedTitleLength(page.title)})`)

    // Assert
    expect(violations).toEqual([])
  })

  test('every seoConfig page description is within the meta description range', () => {
    // Arrange
    const pages = Object.entries(seoConfig.pages)

    // Act
    const violations = pages
      .filter(
        ([, page]) =>
          page.description.length < META_DESCRIPTION_MIN ||
          page.description.length > META_DESCRIPTION_MAX
      )
      .map(([slug, page]) => `${slug} (${page.description.length})`)

    // Assert
    expect(violations).toEqual([])
  })

  test('ratchet: every grandfathered page slug still violates, so fixed pages leave the list', () => {
    // Arrange
    const pages = seoConfig.pages as Record<string, { title: string }>

    // Act
    const fixedButStillListed = LEGACY_LONG_PAGE_TITLES.filter(slug => {
      const page = pages[slug]
      if (!page) return true // removed pages must leave the list too
      return renderedTitleLength(page.title) <= SERP_TITLE_MAX
    })

    // Assert
    expect(fixedButStillListed).toEqual([])
  })

  test('every category used in content resolves to a specific service mapping', () => {
    // Arrange
    const files = [...readMarkdownFiles('content/blog'), ...readMarkdownFiles('content/guides')]

    // Act
    const unmapped = files
      .filter(f => f.data.category && !categoryServiceMap[f.data.category])
      .map(f => `${f.slug} (${f.data.category})`)

    // Assert
    expect(unmapped).toEqual([])
  })

  test('every /services link in content points to a real service route', () => {
    // Arrange
    const files = [...readMarkdownFiles('content/blog'), ...readMarkdownFiles('content/guides')]

    // Act
    const broken = files.flatMap(f =>
      serviceLinksIn(f.body)
        .filter(slug => !VALID_SERVICE_SLUGS.includes(slug))
        .map(slug => `${f.slug} -> /services/${slug}`)
    )

    // Assert
    expect(broken).toEqual([])
  })

  test('every cluster-member post links to at least one service page in its body', () => {
    // Arrange
    const posts = readMarkdownFiles('content/blog')
    const memberSlugs = Array.from(new Set(clusters.flatMap(c => c.memberSlugs)))

    // Act
    const missing = memberSlugs.filter(slug => {
      const post = posts.find(p => p.slug === slug)
      return !post || serviceLinksIn(post.body).length === 0
    })

    // Assert
    expect(missing).toEqual([])
  })

  test('ratchet: every grandfathered slug still violates, so fixed posts leave the list', async () => {
    // Arrange
    const posts = await getAllPosts()

    // Act
    const fixedButStillListed = LEGACY_LONG_TITLES.filter(slug => {
      const post = posts.find(p => p.slug === slug)
      if (!post) return true // deleted posts must leave the list too
      return renderedTitleLength(post.metaTitle || post.title) <= SERP_TITLE_MAX
    })

    // Assert
    expect(fixedButStillListed).toEqual([])
  })
})

// Figures retired in November 2026 because no current primary source backs
// them (seo-strategy/statistics-bank.json holds the replacements). The list names the
// claim or the source it leaned on, so a copy-paste from an old draft fails here.
const RETIRED_CLAIMS: { label: string; pattern: RegExp }[] = [
  { label: 'Nucleus 2014 $8.71 CRM ROI', pattern: /8\.71/ },
  { label: 'untraceable "29% more sales" CRM lift', pattern: /29%\**\s*במכירות|מכירות ב-\**29%/ },
  { label: 'untraceable "34% productivity" CRM lift', pattern: /34%\**\s*בפרודוקטיביות/ },
  { label: 'unverified "47-55% of CRM projects fail"', pattern: /47%?-55%/ },
  { label: '"-4.42% conversion per second" (not in Portent\'s current study)', pattern: /4\.42%/ },
  { label: 'manual vs automated "0.01-0.04%" error rate (vendor blogs)', pattern: /0\.01%?-0\.04%/ },
  { label: '"74% leave HubSpot within a year" (vendor claim)', pattern: /74% מהעסקים/ },
  { label: 'Forrester "$1 in UX returns $100"', pattern: /מחזיר \$100/ },
  { label: 'Gartner "$5,600 per minute" downtime', pattern: /\$5,600/ },
  { label: 'NN/g "80% of AI sites share a structure" (no source)', pattern: /80% מאתרי/ },
  { label: 'SEJ "62% of AI sites fail SEO" (no source)', pattern: /62% (מאתרי|נכשלים)/ },
  { label: '"95% fewer hack attempts after React" (no source)', pattern: /95% ירידה בניסיונות/ },
  ...['Tinyform', 'HashStudioz', 'Binmile', 'ContentPowered', 'FirstPageSage', 'Grand View Research',
    'EngageBay', 'Kissflow', 'SOASTA'].map(name => ({
    label: `untraceable source "${name}"`,
    pattern: new RegExp(name),
  })),
]

const contentAndServiceSources = () => [
  ...[...readMarkdownFiles('content/blog'), ...readMarkdownFiles('content/guides')].flatMap(f =>
    ((f.data.sources ?? []) as { url: string }[]).map(s => ({ where: f.slug, url: s.url }))
  ),
  ...servicesData.flatMap(s => (s.sources ?? []).map(src => ({ where: `service:${s.slug}`, url: src.url }))),
]

describe('content statistic invariants', () => {
  test('every cited source links to the study itself, not a site homepage', () => {
    // Arrange
    const sources = contentAndServiceSources()

    // Act
    const homepageOnly = sources
      .filter(({ url }) => ['', '/'].includes(new URL(url).pathname))
      .map(({ where, url }) => `${where}: ${url}`)

    // Assert
    expect(sources.length).toBeGreaterThan(0)
    expect(homepageOnly).toEqual([])
  })

  test('no retired statistic appears in content or service copy', () => {
    // Arrange
    const texts = [
      ...[...readMarkdownFiles('content/blog'), ...readMarkdownFiles('content/guides')].map(f => ({
        where: f.slug,
        text: JSON.stringify(f.data) + f.body,
      })),
      ...servicesData.map(s => ({ where: `service:${s.slug}`, text: JSON.stringify(s) })),
    ]

    // Act
    const hits = texts.flatMap(({ where, text }) =>
      RETIRED_CLAIMS.filter(c => c.pattern.test(text)).map(c => `${where}: ${c.label}`)
    )

    // Assert
    expect(hits).toEqual([])
  })
})
