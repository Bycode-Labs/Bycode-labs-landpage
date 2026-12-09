'use client'

import Image from 'next/image'
import { useEffect, useId, useRef, useState } from 'react'
import { Menu, X } from 'lucide-react'
import { HashLink } from '@/components/hash-link'
import type { Dictionary, Locale } from '@/lib/i18n/types'
import { sectionIds, siteConfig } from '@/lib/site'

const languages = [
  { locale: 'pt-BR', label: 'PT' },
  { locale: 'en-US', label: 'EN' },
] as const

export function SiteHeader({
  dictionary,
  language,
  onLanguageChange,
}: {
  dictionary: Dictionary
  language: Locale
  onLanguageChange: (language: Locale) => void
}) {
  const [open, setOpen] = useState(false)
  const menuId = useId()
  const buttonRef = useRef<HTMLButtonElement>(null)
  const firstLinkRef = useRef<HTMLAnchorElement>(null)
  const { header, nav } = dictionary
  const mobileItems = [...nav, { href: `#${sectionIds.contact}`, label: header.mobileContact }]

  useEffect(() => {
    if (!open) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return
      setOpen(false)
      buttonRef.current?.focus()
    }
    document.addEventListener('keydown', onKeyDown)
    firstLinkRef.current?.focus({ preventScroll: true })
    return () => document.removeEventListener('keydown', onKeyDown)
  }, [open])

  return (
    <header className="sticky top-0 z-50 border-b border-border/70 bg-background/85 backdrop-blur-md supports-[backdrop-filter]:bg-background/70">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-5 md:px-8">
        <HashLink
          href={`#${sectionIds.home}`}
          aria-label={header.homeAria}
          className="flex min-w-0 items-center gap-2.5 rounded-md text-primary"
        >
          <Image src="/images/logo-128.png" alt="" width={36} height={36} priority className="size-9 shrink-0" />
          <span aria-hidden="true" className="hidden truncate text-base font-semibold tracking-tight min-[380px]:inline">
            {siteConfig.name}
          </span>
        </HashLink>

        <nav aria-label={header.primaryNav} className="hidden md:block">
          <ul className="flex items-center gap-1">
            {nav.map((item) => (
              <li key={item.href}>
                <HashLink
                  href={item.href}
                  className="rounded-md px-3 py-2 text-sm font-medium text-foreground transition-colors hover:bg-secondary hover:text-primary"
                >
                  {item.label}
                </HashLink>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex shrink-0 items-center gap-2">
          <HashLink
            href={`#${sectionIds.contact}`}
            className="hidden h-11 items-center rounded-full bg-primary px-4 text-sm font-medium text-primary-foreground transition-colors hover:bg-accent sm:inline-flex"
          >
            {header.contactCta}
          </HashLink>
          <div className="flex items-center gap-1" role="group" aria-label={dictionary.language.label}>
            {languages.map((item) => (
              <button
                key={item.locale}
                type="button"
                onClick={() => onLanguageChange(item.locale)}
                aria-pressed={language === item.locale}
                className={`inline-flex h-11 min-w-11 items-center justify-center rounded-full px-3 text-sm font-semibold ${language === item.locale ? 'bg-primary text-primary-foreground' : 'text-primary hover:bg-secondary'}`}
              >
                {item.label}
              </button>
            ))}
          </div>
          <button
            ref={buttonRef}
            type="button"
            className="inline-flex size-11 items-center justify-center rounded-md text-primary hover:bg-secondary md:hidden"
            aria-expanded={open}
            aria-controls={menuId}
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <X className="size-5" aria-hidden="true" /> : <Menu className="size-5" aria-hidden="true" />}
            <span className="sr-only">{open ? header.closeMenu : header.openMenu}</span>
          </button>
        </div>
      </div>

      <nav id={menuId} aria-label={header.mobileNav} className={open ? 'block border-t border-border bg-background md:hidden' : 'hidden'}>
        <ul className="mx-auto flex max-w-6xl flex-col px-5 py-3">
          {mobileItems.map((item, index) => (
            <li key={item.href}>
              <HashLink
                ref={index === 0 ? firstLinkRef : undefined}
                href={item.href}
                onNavigate={() => setOpen(false)}
                className="block rounded-md px-3 py-3 text-base font-medium text-primary hover:bg-secondary"
              >
                {item.label}
              </HashLink>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  )
}
