import { describe, test, expect, vi, afterEach } from 'vitest'
import sitemap from './sitemap'

const FAR_FUTURE = new Date('2099-01-01T00:00:00Z')

afterEach(() => {
  vi.useRealTimers()
})

describe('sitemap', () => {
  test('no entry claims the build time as its lastmod', async () => {
    // Arrange: any date taken from "now" would equal the faked clock.
    vi.useFakeTimers({ toFake: ['Date'] })
    vi.setSystemTime(FAR_FUTURE)

    // Act
    const entries = await sitemap()

    // Assert
    const fromBuildTime = entries
      .filter(entry => entry.lastModified !== undefined)
      .filter(entry => new Date(entry.lastModified as string | Date).getTime() >= FAR_FUTURE.getTime())
      .map(entry => entry.url)
    expect(fromBuildTime).toEqual([])
  })

  test('lists only HTML pages', async () => {
    // Arrange
    const entries = await sitemap()

    // Act
    const nonPages = entries.map(entry => entry.url).filter(url => /\.(txt|xml)$/.test(url))

    // Assert
    expect(nonPages).toEqual([])
  })

  test('posts and guides keep their content dates', async () => {
    // Arrange
    const entries = await sitemap()

    // Act
    const undated = entries
      .filter(entry => /\/(blog|guides)\/[^/]+$/.test(entry.url))
      .filter(entry => entry.lastModified === undefined)
      .map(entry => entry.url)

    // Assert
    expect(undated).toEqual([])
  })
})
