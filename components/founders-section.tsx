import Image from 'next/image'
import type { ReactNode } from 'react'
import { GitHubIcon, LinkedInIcon } from '@/components/brand-icons'
import { SectionHeading } from '@/components/section-heading'
import type { Dictionary } from '@/lib/i18n/types'
import { founders, sectionIds } from '@/lib/site'

export function FoundersSection({ dictionary }: { dictionary: Dictionary }) {
  const copy = dictionary.founders

  return (
    <section id={sectionIds.founders} tabIndex={-1} aria-labelledby="socios-title" className="border-t border-border bg-card py-20 md:py-28">
      <div className="mx-auto flex max-w-6xl flex-col gap-12 px-5 md:px-8">
        <SectionHeading id="socios-title" eyebrow={copy.eyebrow} title={copy.title} />

        <ul className="grid gap-6 md:grid-cols-3">
          {founders.map((founder) => {
            const nameId = `${founder.id}-name`
            return (
              <li key={founder.id}>
                <article aria-labelledby={nameId} className="flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-background">
                  <div className="relative aspect-[4/3] overflow-hidden bg-muted">
                    <Image
                      src={founder.image}
                      alt={copy.portraitAlt.replace('{name}', founder.name)}
                      fill
                      sizes="(min-width: 768px) 33vw, 100vw"
                      className="object-cover object-[center_30%]"
                    />
                  </div>
                  <div className="flex flex-1 flex-col gap-4 p-6">
                    <div className="flex flex-col gap-1">
                      <h3 id={nameId} className="text-xl font-semibold tracking-tight text-primary">
                        {founder.name}
                      </h3>
                      <p className="font-mono text-xs font-semibold uppercase tracking-wider text-accent-ink">{copy.role}</p>
                    </div>
                    <p className="flex-1 text-pretty text-sm leading-relaxed text-foreground">{copy.bios[founder.id]}</p>
                    <ul className="flex gap-2 border-t border-border pt-4" aria-label={copy.profilesLabel.replace('{name}', founder.name)}>
                      <li>
                        <SocialLink href={founder.linkedin} label={copy.linkedinLabel.replace('{name}', founder.name)} newTab={copy.newTab}>
                          <LinkedInIcon className="size-4" />
                        </SocialLink>
                      </li>
                      <li>
                        <SocialLink href={founder.github} label={copy.githubLabel.replace('{name}', founder.name)} newTab={copy.newTab}>
                          <GitHubIcon className="size-4" />
                        </SocialLink>
                      </li>
                    </ul>
                  </div>
                </article>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}

function SocialLink({
  href,
  label,
  newTab,
  children,
}: {
  href: string
  label: string
  newTab: string
  children: ReactNode
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex size-11 items-center justify-center rounded-full border border-border text-primary transition-colors hover:border-accent hover:bg-secondary hover:text-accent-ink"
    >
      {children}
      <span className="sr-only">{`${label} (${newTab})`}</span>
    </a>
  )
}
