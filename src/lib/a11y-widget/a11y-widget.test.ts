// @vitest-environment jsdom
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { init } from './a11y-widget.esm.js'

let widget: { destroy(): void }

const panel = () => document.querySelector('#opennagish-widget')!.shadowRoot!
const flip = (feature: string) =>
  panel().querySelector<HTMLInputElement>(`[data-toggle="${feature}"]`)!.click()

/** Class writes on the page in the next second. An idle page should have none. */
async function idleClassWrites(): Promise<number> {
  let writes = 0
  const observer = new MutationObserver((records) => (writes += records.length))
  observer.observe(document.body, { subtree: true, attributes: true, attributeFilter: ['class'] })
  await vi.advanceTimersByTimeAsync(1000)
  observer.disconnect()
  return writes
}

beforeEach(() => {
  vi.useFakeTimers()
  localStorage.clear()
  document.body.innerHTML =
    '<a id="link" href="/a">link</a><img id="photo" class="photo" src="/a.jpg" width="200" height="200">'
  widget = init({ lang: 'he' })
})

afterEach(() => {
  widget.destroy()
  vi.useRealTimers()
})

describe('accessibility menu', () => {
  it('keeps the controls of a closed category out of reach until it is opened', () => {
    const category = panel().querySelector('[data-category="media"]')!
    const controls = category.querySelector('.anid-category-content')!
    const header = category.querySelector<HTMLButtonElement>('.anid-category-header')!
    expect(controls.hasAttribute('inert')).toBe(true)

    header.click()
    expect(controls.hasAttribute('inert')).toBe(false)

    header.click()
    expect(controls.hasAttribute('inert')).toBe(true)
  })

  it.each([
    ['linkHighlight', '#link', 'anid-highlight-link'],
    ['hideImages', '#photo', 'anid-hidden-img'],
  ])('%s marks the page once and then leaves it alone', async (feature, target, mark) => {
    flip(feature)
    await vi.advanceTimersByTimeAsync(2000)
    expect(document.querySelector(target)!.classList.contains(mark)).toBe(true)
    expect(await idleClassWrites()).toBe(0)
  })
})
