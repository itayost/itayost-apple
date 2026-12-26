import { z } from 'zod'
import { visitAttribution } from '@/lib/attribution'

// CRM API Schema based on the actual CRM endpoint
export const CRMLeadSchema = z.object({
  name: z.string().min(1, 'נא להזין שם'),
  phone: z.string().min(1, 'נא להזין מספר טלפון').transform(val => val.replace(/[-\s]/g, '')).refine(
    val => /^[0-9]{9,10}$/.test(val),
    'מספר טלפון חייב להיות 9-10 ספרות'
  ),
  email: z.string().email('אימייל לא תקין').optional().nullable(),
  company: z.string().optional(),
  projectType: z.string().optional(),
  estimatedBudget: z.number().optional(),
  notes: z.string().optional(),
  source: z.enum(['WEBSITE', 'PHONE', 'WHATSAPP', 'REFERRAL', 'OTHER']).default('WEBSITE'),
  // The visit's tags for the Lead's Origin (src/lib/attribution.ts); the hub validates them, and a
  // malformed one never costs the Lead.
  attribution: z.unknown().optional(),
})

export type CRMLead = z.infer<typeof CRMLeadSchema>

// Homepage Contact Section Form Schema
const HomepageContactFormSchema = z.object({
  name: z.string().min(1, 'נא להזין שם'),
  phone: z.string().min(1, 'נא להזין מספר טלפון'),
  email: z.string().email('אימייל לא תקין').optional(),
  subject: z.string().optional(),
  message: z.string().optional()
})

export type HomepageContactForm = z.infer<typeof HomepageContactFormSchema>

// API Response types
export interface CRMResponse {
  success: boolean
  message?: string
  data?: Record<string, unknown>
  error?: string
}

// Generic Hebrew error to display when the API misbehaves. Never show raw
// upstream errors (HTML 404 pages, etc.) — they're unreadable and make the
// form look broken.
const FRIENDLY_FALLBACK_ERROR = 'שגיאה בשליחת הטופס. אנא נסו שוב או פנו אליי בוואטסאפ'

/**
 * Defensively pull a Hebrew-safe error string out of an API response body.
 * Refuses to return anything that looks like HTML/markup or raw stack traces.
 */
function safeErrorMessage(input: unknown): string {
  if (typeof input !== 'string') return FRIENDLY_FALLBACK_ERROR
  const trimmed = input.trim()
  if (!trimmed) return FRIENDLY_FALLBACK_ERROR
  // Reject anything that looks like HTML or a long technical dump
  if (trimmed.startsWith('<') || /<\/?[a-z][\s\S]*?>/i.test(trimmed)) return FRIENDLY_FALLBACK_ERROR
  if (trimmed.length > 200) return FRIENDLY_FALLBACK_ERROR
  return trimmed
}

/**
 * Submit lead to CRM system via API route
 * This now goes through our server-side API for security
 */
async function submitLead(lead: CRMLead): Promise<CRMResponse> {
  try {
    const response = await fetch('/api/leads', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ ...lead, attribution: visitAttribution() })
    })

    // The API should always return JSON, but defend against an upstream
    // proxy/CDN returning an HTML error page.
    const data = await response.json().catch(() => null)

    if (!response.ok) {
      return {
        success: false,
        error: safeErrorMessage(data?.error)
      }
    }

    if (!data || typeof data !== 'object') {
      return { success: false, error: FRIENDLY_FALLBACK_ERROR }
    }

    // Sanitize any error field before bubbling up.
    if (data && typeof data === 'object' && 'error' in data && typeof (data as { error?: unknown }).error === 'string') {
      return { ...(data as CRMResponse), error: safeErrorMessage((data as { error?: unknown }).error) }
    }

    return data as CRMResponse
  } catch (error) {
    return {
      success: false,
      error: 'שגיאת רשת. אנא בדוק את החיבור שלך ונסה שוב'
    }
  }
}

/**
 * Convert Homepage Contact form data to CRM lead format
 */
function mapHomepageContactToCRM(formData: HomepageContactForm): CRMLead {
  return {
    name: formData.name,
    phone: formData.phone,
    source: 'WEBSITE',
    ...(formData.message?.trim() && { notes: formData.message.trim() }),
    ...(formData.email?.trim() && { email: formData.email.trim() }),
    ...(formData.subject?.trim() && { projectType: formData.subject.trim() }),
  }
}

/**
 * Submit Homepage Contact form
 */
export async function submitHomepageContactForm(formData: HomepageContactForm): Promise<CRMResponse> {
  try {
    // Validate form data
    const validatedData = HomepageContactFormSchema.parse(formData)

    // Convert to CRM format
    const crmLead = mapHomepageContactToCRM(validatedData)

    // Validate CRM data
    const validatedCRMLead = CRMLeadSchema.parse(crmLead)

    // Submit to CRM
    return await submitLead(validatedCRMLead)
  } catch (error) {
    if (error instanceof z.ZodError) {
      const firstError = error.issues[0]
      return {
        success: false,
        error: firstError?.message ?? 'שגיאה בעיבוד הטופס'
      }
    }
    return {
      success: false,
      error: 'שגיאה בעיבוד הטופס'
    }
  }
}