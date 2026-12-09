import type { FounderId } from '@/lib/site'

export type Locale = 'pt-BR' | 'en-US'

export type NavItem = {
  href: string
  label: string
}

export type ServiceId = 'systems' | 'products' | 'automation' | 'apis' | 'dashboards' | 'ai'

export type Service = {
  id: ServiceId
  label: string
}

export type Pillar = {
  id: 'objetivo' | 'proposito'
  eyebrow: string
  title: string
  paragraphs: readonly string[]
}

export type Milestone = {
  title: string
  text: string
}

export type Dictionary = {
  locale: Locale
  htmlLang: 'pt-BR' | 'en-US'
  ogLocale: 'pt_BR' | 'en_US'
  path: '/' | '/en-us'
  meta: {
    title: string
    description: string
    keywords: readonly string[]
    ogAlt: string
    ogImage: string
  }
  skipToContent: string
  language: {
    label: string
    pt: string
    en: string
  }
  header: {
    homeAria: string
    openMenu: string
    closeMenu: string
    primaryNav: string
    mobileNav: string
    contactCta: string
    mobileContact: string
  }
  nav: readonly NavItem[]
  hero: {
    eyebrow: string
    titleStart: string
    titleEmphasis: string
    subtitle: string
    primaryCta: string
    secondaryCta: string
    focusLabel: string
    focusAreas: readonly string[]
  }
  about: {
    eyebrow: string
    title: string
    paragraphs: readonly string[]
    servicesTitle: string
    services: readonly Service[]
  }
  mission: {
    label: string
    pillars: readonly Pillar[]
  }
  history: {
    eyebrow: string
    title: string
    paragraphs: readonly string[]
    quote: string
    quoteCaption: string
    timelineLabel: string
    milestones: readonly Milestone[]
  }
  founders: {
    eyebrow: string
    title: string
    role: string
    portraitAlt: string
    profilesLabel: string
    linkedinLabel: string
    githubLabel: string
    newTab: string
    bios: Record<FounderId, string>
  }
  contact: {
    eyebrow: string
    title: string
    text: string
  }
  footer: {
    navLabel: string
    rights: string
  }
  knowsAbout: readonly string[]
}
