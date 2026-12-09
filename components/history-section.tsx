import { SectionHeading } from '@/components/section-heading'
import type { Dictionary } from '@/lib/i18n/types'
import { sectionIds } from '@/lib/site'

export function HistorySection({ dictionary }: { dictionary: Dictionary }) {
  const { history } = dictionary

  return (
    <section id={sectionIds.history} tabIndex={-1} aria-labelledby="historia-title" className="py-20 md:py-28">
      <div className="mx-auto grid max-w-6xl gap-12 px-5 md:px-8 lg:grid-cols-12 lg:gap-16">
        <div className="flex flex-col gap-8 lg:col-span-7">
          <SectionHeading id="historia-title" eyebrow={history.eyebrow} title={history.title} />
          <div className="flex flex-col gap-6 text-pretty text-base leading-relaxed text-foreground md:text-lg">
            {history.paragraphs.map((paragraph) => (
              <p key={paragraph.slice(0, 32)}>{paragraph}</p>
            ))}
          </div>
        </div>

        <div className="flex flex-col gap-10 lg:col-span-5 lg:pt-16">
          <figure className="rounded-2xl border border-border bg-card p-8 shadow-sm">
            <blockquote>
              <p className="text-balance text-2xl font-semibold leading-snug tracking-tight text-primary md:text-3xl">
                {`“${history.quote}”`}
              </p>
            </blockquote>
            <figcaption className="mt-5 font-mono text-xs font-semibold uppercase tracking-wider text-foreground">
              {history.quoteCaption}
            </figcaption>
          </figure>

          <ol aria-label={history.timelineLabel} className="flex flex-col">
            {history.milestones.map((item, index) => (
              <li key={item.title} className="relative flex gap-4 pb-8 last:pb-0">
                {index < history.milestones.length - 1 && (
                  <span aria-hidden="true" className="absolute top-7 left-[11px] h-[calc(100%-1.75rem)] w-px bg-border" />
                )}
                <span
                  aria-hidden="true"
                  className="mt-1 flex size-6 shrink-0 items-center justify-center rounded-full border-2 border-accent bg-card"
                >
                  <span className="size-2 rounded-full bg-accent" />
                </span>
                <div className="flex flex-col gap-1">
                  <p className="font-semibold text-primary">{item.title}</p>
                  <p className="text-sm leading-relaxed text-foreground">{item.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
