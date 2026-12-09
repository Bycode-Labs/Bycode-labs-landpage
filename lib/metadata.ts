import type { Metadata, Viewport } from 'next'
import type { Dictionary } from '@/lib/i18n/types'
import { siteConfig } from '@/lib/site'

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: siteConfig.themeColor,
  colorScheme: 'light',
}

export function buildMetadata(dictionary: Dictionary): Metadata {
  const pageUrl = dictionary.path === '/' ? siteConfig.url : `${siteConfig.url}${dictionary.path}`
  const image = {
    url: dictionary.meta.ogImage,
    width: 1200,
    height: 630,
    alt: dictionary.meta.ogAlt,
  }

  return {
    metadataBase: new URL(siteConfig.url),
    title: dictionary.meta.title,
    description: dictionary.meta.description,
    keywords: [...dictionary.meta.keywords],
    applicationName: siteConfig.name,
    authors: [{ name: siteConfig.name, url: siteConfig.url }],
    creator: siteConfig.name,
    publisher: siteConfig.name,
    category: 'technology',
    alternates: {
      canonical: dictionary.path,
      languages: {
        'pt-BR': '/',
        'en-US': '/en-us',
        'x-default': '/',
      },
    },
    openGraph: {
      type: 'website',
      locale: dictionary.ogLocale,
      alternateLocale: dictionary.ogLocale === 'pt_BR' ? ['en_US'] : ['pt_BR'],
      url: pageUrl,
      siteName: siteConfig.name,
      title: dictionary.meta.title,
      description: dictionary.meta.description,
      images: [image],
    },
    twitter: {
      card: 'summary_large_image',
      title: dictionary.meta.title,
      description: dictionary.meta.description,
      images: [image],
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        'max-image-preview': 'large',
        'max-snippet': -1,
        'max-video-preview': -1,
      },
    },
    formatDetection: {
      telephone: false,
      email: false,
      address: false,
    },
    icons: {
      icon: [
        { url: '/images/favicon-32.png', sizes: '32x32', type: 'image/png' },
        { url: '/images/logo-128.png', sizes: '128x128', type: 'image/png' },
      ],
      apple: [{ url: '/images/apple-touch-icon.png', sizes: '180x180', type: 'image/png' }],
      shortcut: ['/images/favicon-32.png'],
    },
  }
}
