import { otherLocale } from '@/lib/i18n'
import type { Dictionary } from '@/lib/i18n/types'
import { founders, siteConfig } from '@/lib/site'

function pageUrl(path: '/' | '/en-us') {
  return path === '/' ? siteConfig.url : `${siteConfig.url}${path}`
}

export function buildStructuredData(dictionary: Dictionary) {
  const currentUrl = pageUrl(dictionary.path)
  const alternate = otherLocale(dictionary.locale)
  const alternateDictionaryPath = alternate === 'en-US' ? '/en-us' : '/'
  const alternateUrl = pageUrl(alternateDictionaryPath)

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        '@id': `${siteConfig.url}/#organization`,
        name: siteConfig.name,
        url: siteConfig.url,
        logo: `${siteConfig.url}/images/logo.png`,
        email: siteConfig.email,
        description: dictionary.meta.description,
        knowsAbout: [...dictionary.knowsAbout],
        knowsLanguage: ['pt-BR', 'en-US'],
        contactPoint: {
          '@type': 'ContactPoint',
          email: siteConfig.email,
          contactType: 'sales',
          availableLanguage: ['Portuguese', 'English'],
        },
        founder: founders.map((founder) => ({
          '@type': 'Person',
          name: founder.name,
          jobTitle: dictionary.founders.role,
          image: `${siteConfig.url}${founder.image}`,
          sameAs: [founder.linkedin, founder.github],
          description: dictionary.founders.bios[founder.id],
        })),
      },
      {
        '@type': 'WebSite',
        '@id': `${siteConfig.url}/#website`,
        url: siteConfig.url,
        name: siteConfig.name,
        inLanguage: ['pt-BR', 'en-US'],
        publisher: { '@id': `${siteConfig.url}/#organization` },
      },
      {
        '@type': 'WebPage',
        '@id': `${currentUrl}#webpage`,
        url: currentUrl,
        name: dictionary.meta.title,
        description: dictionary.meta.description,
        inLanguage: dictionary.htmlLang,
        isPartOf: { '@id': `${siteConfig.url}/#website` },
        about: { '@id': `${siteConfig.url}/#organization` },
        primaryImageOfPage: `${siteConfig.url}${dictionary.meta.ogImage}`,
        workTranslation: { '@id': `${alternateUrl}#webpage` },
      },
    ],
  }
}
