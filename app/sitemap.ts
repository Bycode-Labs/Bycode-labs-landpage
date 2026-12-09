import type { MetadataRoute } from 'next'
import { siteConfig } from '@/lib/site'

export const dynamic = 'force-static'

const languages = {
  'pt-BR': siteConfig.url,
  'en-US': `${siteConfig.url}/en-us`,
  'x-default': siteConfig.url,
}

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: siteConfig.url,
      changeFrequency: 'monthly',
      priority: 1,
      alternates: { languages },
    },
    {
      url: `${siteConfig.url}/en-us`,
      changeFrequency: 'monthly',
      priority: 0.9,
      alternates: { languages },
    },
  ]
}
