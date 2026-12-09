import { AboutSection } from '@/components/about-section'
import { ContactSection } from '@/components/contact-section'
import { FoundersSection } from '@/components/founders-section'
import { Hero } from '@/components/hero'
import { HistorySection } from '@/components/history-section'
import { MissionSection } from '@/components/mission-section'
import { SiteFooter } from '@/components/site-footer'
import { SiteHeader } from '@/components/site-header'
import type { Dictionary, Locale } from '@/lib/i18n/types'
import { sectionIds } from '@/lib/site'
import { buildStructuredData } from '@/lib/structured-data'

export function LandingPage({
  dictionary,
  language,
  onLanguageChange,
}: {
  dictionary: Dictionary
  language: Locale
  onLanguageChange: (language: Locale) => void
}) {
  const structuredData = JSON.stringify(buildStructuredData(dictionary)).replace(/</g, '\\u003c')

  return (
    <>
      <meta name="googlebot" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1" />
      <a
        href={`#${sectionIds.content}`}
        className="sr-only z-[100] rounded-md bg-primary px-4 py-3 text-sm font-medium text-primary-foreground focus:not-sr-only focus:fixed focus:top-4 focus:left-4"
      >
        {dictionary.skipToContent}
      </a>
      <SiteHeader dictionary={dictionary} language={language} onLanguageChange={onLanguageChange} />
      <main id={sectionIds.content} tabIndex={-1} aria-labelledby="hero-title">
        <Hero dictionary={dictionary} />
        <AboutSection dictionary={dictionary} />
        <MissionSection dictionary={dictionary} />
        <HistorySection dictionary={dictionary} />
        <FoundersSection dictionary={dictionary} />
        <ContactSection dictionary={dictionary} />
      </main>
      <SiteFooter dictionary={dictionary} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: structuredData }} />
    </>
  )
}
