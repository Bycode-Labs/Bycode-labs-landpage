import { Compass, Target } from 'lucide-react'
import type { Dictionary } from '@/lib/i18n/types'

const pillarIcons = {
  objetivo: Target,
  proposito: Compass,
} as const

export function MissionSection({ dictionary }: { dictionary: Dictionary }) {
  return (
    <section aria-label={dictionary.mission.label} className="bg-primary text-primary-foreground">
      <div className="mx-auto grid max-w-6xl gap-px bg-primary-foreground/15 md:grid-cols-2">
        {dictionary.mission.pillars.map(({ id, eyebrow, title, paragraphs }) => {
          const Icon = pillarIcons[id]
          return (
            <article
              key={id}
              id={id}
              tabIndex={-1}
              aria-labelledby={`${id}-title`}
              className="flex flex-col gap-6 bg-primary px-5 py-16 md:px-10 md:py-24"
            >
              <span className="inline-flex size-12 items-center justify-center rounded-xl bg-primary-foreground/10 text-highlight ring-1 ring-primary-foreground/20">
                <Icon className="size-6" aria-hidden="true" />
              </span>
              <div className="flex flex-col gap-3">
                <p className="font-mono text-xs font-semibold uppercase tracking-wider text-on-primary-soft">{eyebrow}</p>
                <h2 id={`${id}-title`} className="text-balance text-3xl font-semibold tracking-tight md:text-4xl">
                  {title}
                </h2>
              </div>
              <div className="flex flex-col gap-5 text-pretty leading-relaxed text-primary-foreground">
                {paragraphs.map((text) => (
                  <p key={text.slice(0, 32)}>{text}</p>
                ))}
              </div>
            </article>
          )
        })}
      </div>
    </section>
  )
}
