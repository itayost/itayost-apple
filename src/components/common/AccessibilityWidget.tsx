'use client'

import { useEffect } from 'react'

/**
 * Accessibility menu, bottom left so it stays clear of the WhatsApp button.
 * The code (src/lib/a11y-widget) is a modified build of OpenNagish, MIT.
 * Loaded after hydration to keep it out of the main bundle.
 */
export function AccessibilityWidget() {
  useEffect(() => {
    let widget: { destroy(): void } | undefined
    let cancelled = false

    import('@/lib/a11y-widget/a11y-widget.esm.js')
      .then(({ init }) => {
        if (cancelled) return
        widget = init({
          lang: 'he',
          position: 'bottom-left',
          shape: 'square',
          color: '#2B3FD6', // pad.carbon
          size: 56,
          offsetX: 24,
          offsetY: 24,
          mobileSize: 48,
          mobileOffsetX: 16,
          mobileOffsetY: 92, // above MobileWhatsAppBar
          statementUrl: '/accessibility',
        })
      })
      .catch((error) => console.error('Accessibility widget failed to load', error))

    return () => {
      cancelled = true
      widget?.destroy()
    }
  }, [])

  return null
}
