import { ArrowUpRight, Mail } from 'lucide-react'
import type { Dictionary } from '@/lib/i18n/types'
import { sectionIds, siteConfig } from '@/lib/site'

export function ContactSection({ dictionary }: { dictionary: Dictionary }) {
  const { contact } = dictionary

  return (
    <section id={sectionIds.contact} tabIndex={-1} aria-labelledby="contato-title" className="mx-auto max-w-6xl px-5 py-20 md:px-8 md:py-28">
      <div className="flex flex-col items-start gap-8 rounded-3xl bg-primary px-6 py-12 text-primary-foreground md:flex-row md:items-end md:justify-between md:px-12 md:py-16">
        <div className="flex max-w-xl flex-col gap-4">
          <p className="font-mono text-xs font-semibold uppercase tracking-wider text-on-primary-soft">{contact.eyebrow}</p>
          <h2 id="contato-title" className="text-balance text-3xl font-semibold tracking-tight md:text-4xl">
            {contact.title}
          </h2>
          <p className="text-pretty leading-relaxed text-primary-foreground">{contact.text}</p>
        </div>
        <a
          href={`mailto:${siteConfig.email}`}
          className="group inline-flex min-h-12 items-center gap-3 rounded-full bg-card px-6 py-3 text-sm font-semibold text-primary transition-colors hover:bg-secondary md:text-base"
        >
          <Mail className="size-5 text-accent-ink" aria-hidden="true" />
          {siteConfig.email}
          <ArrowUpRight
            className="size-4 motion-safe:transition-transform motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5"
            aria-hidden="true"
          />
        </a>
      </div>
    </section>
  )
}
