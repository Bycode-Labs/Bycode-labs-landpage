import { localeHome, preferLocaleScript } from '@/lib/locale'
import type { Locale } from '@/lib/i18n/types'

const copy: Record<Locale, { title: string; continueLabel: string }> = {
  'pt-BR': {
    title: 'Abrindo a Bycode Labs em português',
    continueLabel: 'Continuar em português',
  },
  'en-US': {
    title: 'Opening Bycode Labs in English',
    continueLabel: 'Continue in English',
  },
}

export function PreferLocale({ locale }: { locale: Locale }) {
  const destination = localeHome[locale]
  const text = copy[locale]

  return (
    <main className="mx-auto flex min-h-dvh max-w-xl flex-col justify-center gap-6 px-5 py-24">
      <script dangerouslySetInnerHTML={{ __html: preferLocaleScript(locale, destination) }} />
      <h1 className="text-balance text-3xl font-semibold tracking-tight text-primary">{text.title}</h1>
      <p>
        <a
          href={destination}
          hrefLang={locale}
          lang={locale}
          className="inline-flex h-12 items-center rounded-full bg-primary px-5 text-sm font-medium text-primary-foreground"
        >
          {text.continueLabel}
        </a>
      </p>
      <noscript>
        <meta httpEquiv="refresh" content={`0; url=${destination}`} />
      </noscript>
    </main>
  )
}
