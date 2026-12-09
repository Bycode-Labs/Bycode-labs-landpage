import type { MetadataRoute } from 'next'
import { ptBR } from '@/lib/messages/pt-BR'
import { siteConfig } from '@/lib/site'

export const dynamic = 'force-static'

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: siteConfig.name,
    short_name: siteConfig.name,
    description: ptBR.meta.description,
    start_url: '/',
    scope: '/',
    display: 'standalone',
    lang: 'pt-BR',
    dir: 'ltr',
    background_color: siteConfig.backgroundColor,
    theme_color: siteConfig.themeColor,
    icons: [
      { src: '/images/favicon-32.png', sizes: '32x32', type: 'image/png' },
      { src: '/images/logo-128.png', sizes: '128x128', type: 'image/png' },
      { src: '/images/apple-touch-icon.png', sizes: '180x180', type: 'image/png' },
      { src: '/images/logo.png', sizes: '500x500', type: 'image/png', purpose: 'any' },
    ],
  }
}
