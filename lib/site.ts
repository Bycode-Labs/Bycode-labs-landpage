export const siteConfig = {
  name: 'Bycode Labs',
  url: 'https://bycodelabs.com',
  email: 'contato.bycode-labs@outlook.com',
  themeColor: '#1e3a8a',
  backgroundColor: '#f8fafc',
} as const

export const sectionIds = {
  content: 'content',
  home: 'inicio',
  about: 'sobre',
  mission: 'objetivo',
  purpose: 'proposito',
  history: 'historia',
  founders: 'socios',
  contact: 'contato',
} as const

export const founders = [
  {
    id: 'marlon',
    name: 'Marlon de Souza',
    image: '/images/marlon.jpg',
    linkedin: 'https://www.linkedin.com/in/marlon-de-souza-software-engineer/',
    github: 'https://github.com/Marlon-Souza16',
  },
  {
    id: 'cristian',
    name: 'Cristian Prochnow',
    image: '/images/cristian.jpg',
    linkedin: 'https://www.linkedin.com/in/cristianprochnow/',
    github: 'https://github.com/cristianprochnow',
  },
  {
    id: 'lucas',
    name: 'Lucas Willian',
    image: '/images/lucas.jpg',
    linkedin: 'https://www.linkedin.com/in/lucas-willian-22a437240/',
    github: 'https://github.com/Lucaswillians',
  },
] as const

export type FounderId = (typeof founders)[number]['id']
