import { localePreferencePath } from '@/lib/locale'
import type { Dictionary, Locale } from '@/lib/i18n/types'
import { cn } from '@/lib/utils'

const options = [
  { locale: 'pt-BR', short: 'PT', name: 'pt' },
  { locale: 'en-US', short: 'EN', name: 'en' },
] as const

export function LocaleSwitcher({ locale, dictionary }: { locale: Locale; dictionary: Dictionary }) {
  return (
    <nav aria-label={dictionary.language.label} className="inline-flex items-center rounded-full border border-border bg-card p-0.5">
      {options.map((option) => {
        const current = option.locale === locale
        const name = dictionary.language[option.name]
        if (current) {
          return (
            <span
              key={option.locale}
              lang={option.locale}
              aria-current="true"
              className="inline-flex h-11 min-w-11 items-center justify-center rounded-full bg-primary px-3 text-sm font-semibold text-primary-foreground"
            >
              <span aria-hidden="true">{option.short}</span>
              <span className="sr-only">{name}</span>
            </span>
          )
        }

        return (
          <a
            key={option.locale}
            href={localePreferencePath[option.locale]}
            hrefLang={option.locale}
            lang={option.locale}
            aria-label={name}
            className={cn(
              'inline-flex h-11 min-w-11 items-center justify-center rounded-full px-3 text-sm font-semibold text-primary hover:bg-secondary',
            )}
          >
            {option.short}
          </a>
        )
      })}
    </nav>
  )
}
