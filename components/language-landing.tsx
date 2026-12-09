'use client'

import { useEffect, useState } from 'react'
import { LandingPage } from '@/components/landing-page'
import type { Locale } from '@/lib/i18n/types'
import { enUS } from '@/lib/messages/en-US'
import { ptBR } from '@/lib/messages/pt-BR'

const dictionaries = {
  'pt-BR': ptBR,
  'en-US': enUS,
} as const

function browserLanguage(): Locale {
  return navigator.language.toLowerCase().startsWith('en') ? 'en-US' : 'pt-BR'
}

export function LanguageLanding() {
  const [language, setLanguage] = useState<Locale>('pt-BR')

  useEffect(() => {
    setLanguage(browserLanguage())
  }, [])

  useEffect(() => {
    document.documentElement.lang = language
    document.title = dictionaries[language].meta.title
  }, [language])

  return <LandingPage dictionary={dictionaries[language]} language={language} onLanguageChange={setLanguage} />
}
