import type { Metadata } from 'next'
import { PreferLocale } from '@/components/prefer-locale'
import { siteConfig } from '@/lib/site'

export const metadata: Metadata = {
  title: 'Bycode Labs',
  robots: { index: false, follow: true },
  alternates: { canonical: siteConfig.url },
}

export default function Page() {
  return <PreferLocale locale="pt-BR" />
}
