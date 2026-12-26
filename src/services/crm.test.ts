import { afterEach, describe, expect, it, vi } from 'vitest'
import { CRMLeadSchema, submitHomepageContactForm } from './crm'

// The relay forwards what the schema keeps, so the visit's tags must survive it to reach the hub.
describe('CRMLeadSchema', () => {
  it('keeps the attribution for the Lead’s Origin', () => {
    const attribution = { last: { source: 'instagram', content: 'p1', landingPage: '/links', at: '2026-10-29T09:00:00.000Z' } }
    expect(CRMLeadSchema.parse({ name: 'דנה', phone: '0501234567', attribution }).attribution).toEqual(attribution)
  })

  it('takes a Lead without one', () => {
    expect(CRMLeadSchema.parse({ name: 'דנה', phone: '0501234567' }).attribution).toBeUndefined()
  })
})

describe('active contact form submission', () => {
  afterEach(() => vi.unstubAllGlobals())

  it('maps and validates the form before sending it to the lead relay', async () => {
    const fetcher = vi.fn<typeof fetch>().mockResolvedValue(Response.json({ success: true }))
    vi.stubGlobal('fetch', fetcher)

    const result = await submitHomepageContactForm({
      name: 'דנה',
      phone: '050-1234567',
      email: 'dana@example.test',
      subject: 'CRM',
      message: '  פרטים נוספים  ',
    })

    expect(result).toEqual({ success: true })
    expect(fetcher).toHaveBeenCalledOnce()
    const [url, init] = fetcher.mock.calls[0]!
    expect(url).toBe('/api/leads')
    expect(init?.method).toBe('POST')
    expect(JSON.parse(init?.body as string)).toEqual({
      name: 'דנה', phone: '0501234567', email: 'dana@example.test',
      projectType: 'CRM', notes: 'פרטים נוספים', source: 'WEBSITE',
    })
  })

  it('rejects an invalid phone without calling the relay', async () => {
    const fetcher = vi.fn<typeof fetch>()
    vi.stubGlobal('fetch', fetcher)

    const result = await submitHomepageContactForm({ name: 'דנה', phone: '123' })
    expect(result.success).toBe(false)
    expect(fetcher).not.toHaveBeenCalled()
  })

  it('keeps HTML error responses out of the form', async () => {
    vi.stubGlobal('fetch', vi.fn<typeof fetch>().mockResolvedValue(
      new Response('<html>upstream error</html>', { status: 502 }),
    ))

    const result = await submitHomepageContactForm({ name: 'דנה', phone: '0501234567' })
    expect(result.success).toBe(false)
    expect(result.error).not.toContain('<html>')
    expect(result.error).toBeTruthy()
  })
})
