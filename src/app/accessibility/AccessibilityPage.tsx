import { content } from '@/config/content'
import { home } from '@/config/home'
import { PROSE_CLASSES } from '@/lib/prose'
import { DocumentContact } from '@/components/pad/DocumentContact'
import { MarginIndex } from '@/components/pad/MarginIndex'
import { SectionTabs } from '@/components/pad/SectionTabs'

const page = content.accessibility
const sections = page.sections

export default function AccessibilityPage() {
  return (
    <div className="pad-world">
      <section aria-labelledby="accessibility-heading" className="bg-pad-carbon text-white">
        <div className="mx-auto max-w-6xl px-5 pb-14 pt-28 sm:px-8 lg:pb-16 lg:pt-36">
          <h1
            id="accessibility-heading"
            className="font-pad-display text-[clamp(3.5rem,2rem+5vw,6rem)] font-bold leading-[0.88] [text-wrap:balance]"
          >
            {page.title}
            <span className="block text-pad-yellow">{page.subtitle}</span>
          </h1>
          <p className="mt-6 max-w-[54ch] text-xl leading-relaxed text-pad-carbon-ink sm:text-2xl">
            {page.description}
          </p>
          <p className="mt-6 border-t border-pad-carbon-ink/30 pt-4 text-pad-carbon-ink">
            {page.lastUpdated}: {page.lastUpdatedValue}
          </p>
        </div>
      </section>

      <SectionTabs
        ariaLabel={page.indexTitle}
        className="lg:hidden"
        tabs={sections.map((section) => ({ id: section.id, label: section.title }))}
      />

      {/* The document on the pad: body on the rules, index pinned in the margin */}
      <div className="pad-paper">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 sm:px-8 lg:grid-cols-[17rem_minmax(0,36rem)] lg:gap-x-14 lg:py-20">
          <article className="relative min-w-0 lg:col-start-2">
            <span aria-hidden="true" className="absolute inset-y-0 -start-6 hidden w-px bg-pad-red/50 lg:block" />
            {sections.map((section) => (
              <section
                key={section.id}
                id={section.id}
                aria-label={section.title}
                className="mb-16 scroll-mt-32 last:mb-0"
              >
                <h2 className="border-b-[3px] border-double border-pad-red pb-2 font-pad-display text-4xl font-bold leading-none text-pad-ink lg:text-5xl">
                  {section.title}
                </h2>
                <div className={`mt-6 ${PROSE_CLASSES}`} dangerouslySetInnerHTML={{ __html: section.html }} />
                {section.id === 'report' && (
                  <div className={PROSE_CLASSES}>
                    <p>
                      <strong>{page.contact.nameLabel}:</strong> {page.contact.name}
                      <br />
                      <strong>{page.contact.phoneLabel}:</strong>{' '}
                      <a href={`tel:${home.contact.phone.replace(/\D/g, '')}`} dir="ltr">{home.contact.phone}</a>
                      <br />
                      <strong>{page.contact.emailLabel}:</strong>{' '}
                      <a href={`mailto:${home.contact.email}`} dir="ltr">{home.contact.email}</a>
                    </p>
                  </div>
                )}
              </section>
            ))}
          </article>

          <aside className="hidden lg:col-start-1 lg:row-start-1 lg:block">
            <MarginIndex
              title={page.indexTitle}
              items={sections.map((section) => ({ id: section.id, title: section.title }))}
            />
          </aside>
        </div>
      </div>

      <DocumentContact
        heading={page.footerContact.heading}
        note={page.footerContact.note}
        whatsAppMessage={page.footerContact.whatsAppMessage}
        source="accessibility"
      />
    </div>
  )
}
