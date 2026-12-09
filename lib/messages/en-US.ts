import type { Dictionary } from '@/lib/i18n/types'
import { sectionIds } from '@/lib/site'

export const enUS: Dictionary = {
  locale: 'en-US',
  htmlLang: 'en-US',
  ogLocale: 'en_US',
  path: '/en-us',
  meta: {
    title: 'Bycode Labs | Software engineering and applied intelligence',
    description:
      'We turn complex challenges into digital solutions that are clear, scalable, and driven by results. Software engineering, applied intelligence, and digital products built to fit.',
    keywords: [
      'Bycode Labs',
      'software engineering',
      'custom software development',
      'artificial intelligence',
      'applied intelligence',
      'digital products',
      'process automation',
      'API development',
      'dashboards',
      'AI solutions',
      'software house',
    ],
    ogAlt: 'Bycode Labs — clear, scalable digital solutions, driven by results.',
    ogImage: '/images/og-en-US.png',
  },
  skipToContent: 'Skip to content',
  language: {
    label: 'Language',
    pt: 'Português (Brasil)',
    en: 'English (United States)',
  },
  header: {
    homeAria: 'Bycode Labs — back to the top',
    openMenu: 'Open menu',
    closeMenu: 'Close menu',
    primaryNav: 'Primary',
    mobileNav: 'Menu',
    contactCta: 'Talk to us',
    mobileContact: 'Contact',
  },
  nav: [
    { href: `#${sectionIds.about}`, label: 'About' },
    { href: `#${sectionIds.mission}`, label: 'Goal' },
    { href: `#${sectionIds.history}`, label: 'Story' },
    { href: `#${sectionIds.founders}`, label: 'Founders' },
  ],
  hero: {
    eyebrow: 'Bycode Labs',
    titleStart: 'We turn complex challenges into digital solutions that are ',
    titleEmphasis: 'clear, scalable, and driven by results.',
    subtitle: 'Software engineering, applied intelligence, and digital products built to fit.',
    primaryCta: 'Start a project',
    secondaryCta: 'Meet Bycode Labs',
    focusLabel: 'Areas of focus',
    focusAreas: ['Architecture', 'Applied AI', 'Products'],
  },
  about: {
    eyebrow: 'Who we are',
    title: 'About Bycode Labs',
    paragraphs: [
      'Bycode Labs is a software engineering and applied intelligence company that turns complex challenges into digital solutions that are clear, scalable, and driven by results. We build custom systems, digital products, automation, APIs, dashboards, and AI solutions, always focused on practical use, technical quality, and a close fit with the real context of each project.',
      'More than developing software, we shape solutions that make sense for the business and can evolve with consistency over time. We bring together product vision, architecture, development, and data to deliver tools that are reliable, auditable, and ready to grow, avoiding technology for its own sake and prioritizing what actually creates value.',
    ],
    servicesTitle: 'What we build',
    services: [
      { id: 'systems', label: 'Custom systems' },
      { id: 'products', label: 'Digital products' },
      { id: 'automation', label: 'Automation' },
      { id: 'apis', label: 'APIs' },
      { id: 'dashboards', label: 'Dashboards' },
      { id: 'ai', label: 'AI solutions' },
    ],
  },
  mission: {
    label: 'Goal and purpose',
    pillars: [
      {
        id: 'objetivo',
        eyebrow: 'Where we are heading',
        title: 'Our goal',
        paragraphs: [
          'At Bycode Labs, our goal is to help companies turn challenges, processes, and opportunities into well-built digital solutions that create efficiency, scale, and competitive advantage. We work alongside each client to structure, develop, and evolve systems, platforms, and products that meet real business needs, with technical quality and a long-term view.',
          'More than delivering software, we build solutions that produce practical results, sustain growth, and keep up with how the operation evolves. We focus on creating technology that fits, with clarity, consistency, and value, connecting strategy, product, and engineering so each project leaves the drawing board solid and ready to expand.',
        ],
      },
      {
        id: 'proposito',
        eyebrow: 'Why we exist',
        title: 'Our purpose',
        paragraphs: [
          'At Bycode Labs, our purpose is to build technology that makes sense for people and creates real value for businesses. We believe good digital solutions should simplify the path, support growth, and turn ideas into something concrete, useful, and lasting.',
          'More than developing systems, we create solutions that help companies evolve with clarity, confidence, and consistency, bringing proximity, vision, and quality to every project.',
        ],
      },
    ],
  },
  history: {
    eyebrow: 'Where we come from',
    title: 'Our story',
    paragraphs: [
      'Bycode Labs started from a partnership between three software engineers who met while studying at Católica. Over the program, between projects, assignments, and shared challenges, what began in the classroom became a solid friendship and a closely aligned way of thinking about technology, quality, and how things should be built.',
      'After graduation, that foundation became the company. The idea was to turn technical knowledge into real solutions, developed with care, quality, and a long-term view. From the start, Bycode Labs was meant to reflect what had always been part of the group: a commitment to build work that is well made, reliable, and held to a high standard, because for us excellence was never a detail. It is a principle.',
    ],
    quote: 'For us, excellence was never a detail. It is a principle.',
    quoteCaption: 'The founders of Bycode Labs',
    timelineLabel: 'Bycode Labs timeline',
    milestones: [
      { title: 'University at Católica', text: 'Three software engineers meet during the program.' },
      { title: 'Building together', text: 'Projects and challenges grow into a solid friendship and a shared point of view.' },
      { title: 'Bycode Labs begins', text: 'After graduation, technical knowledge becomes real solutions.' },
    ],
  },
  founders: {
    eyebrow: 'Who builds it',
    title: 'Founders',
    role: 'Co-founder',
    portraitAlt: 'Portrait of {name}',
    profilesLabel: 'Profiles of {name}',
    linkedinLabel: 'LinkedIn profile of {name}',
    githubLabel: 'GitHub profile of {name}',
    newTab: 'opens in a new tab',
    bios: {
      marlon:
        'Marlon de Souza is a co-founder of Bycode Labs and a software engineer focused on artificial intelligence and data science. His path is marked by an interest in applied projects, especially at the intersection of technology and genetics, including the development of an AI pipeline for classifying variants in the tumor-suppressor genes of breast cancer. At Bycode Labs, he brings that perspective to innovative, well-structured solutions guided by quality, with close attention to reliability and to the practical value of every delivery.',
      cristian:
        'Cristian Prochnow is a co-founder of Bycode Labs and a software engineer with a strong front-end practice, combining interface vision, user experience, and the construction of well-structured digital products. At the same time, his full-stack foundation and his ease with logic, development, and strategic thinking extend his contribution across the whole project, connecting technical quality, clarity of implementation, and consistency in delivery.',
      lucas:
        'Lucas Willian is a co-founder of Bycode Labs and a software engineer focused on back-end development and on building well-structured solutions. His experience combines a solid technical base, an eye for architecture, and a strategic way of thinking about development, always seeking to join organization, clarity, and consistency in each project. At Bycode Labs, he contributes to reliable, scalable solutions aligned with the real needs of every delivery.',
    },
  },
  contact: {
    eyebrow: 'Contact',
    title: 'Shall we turn your challenge into a solution?',
    text: 'Tell us about your project. We reply with a clear view of how we can help.',
  },
  footer: {
    navLabel: 'Footer',
    rights: 'All rights reserved',
  },
  knowsAbout: [
    'Software engineering',
    'Artificial intelligence',
    'Data science',
    'API development',
    'Process automation',
    'Digital products',
  ],
}
