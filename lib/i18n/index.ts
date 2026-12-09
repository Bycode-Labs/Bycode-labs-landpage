import type { Dictionary, Locale } from '@/lib/i18n/types'
import { enUS } from '@/lib/messages/en-US'
import { ptBR } from '@/lib/messages/pt-BR'

export const dictionaries: Record<Locale, Dictionary> = {
  'pt-BR': ptBR,
  'en-US': enUS,
}

export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale]
}

export function otherLocale(locale: Locale): Locale {
  return locale === 'pt-BR' ? 'en-US' : 'pt-BR'
}
