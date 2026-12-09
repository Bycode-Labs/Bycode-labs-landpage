import { Blocks, Bot, Cable, LayoutDashboard, Layers, Workflow } from 'lucide-react'
import { SectionHeading } from '@/components/section-heading'
import type { Dictionary, ServiceId } from '@/lib/i18n/types'
import { sectionIds } from '@/lib/site'

const serviceIcons: Record<ServiceId, typeof Layers> = {
  systems: Layers,
  products: Blocks,
  automation: Workflow,
  apis: Cable,
  dashboards: LayoutDashboard,
  ai: Bot,
}

export function AboutSection({ dictionary }: { dictionary: Dictionary }) {
  const { about } = dictionary

  return (
    <section id={sectionIds.about} tabIndex={-1} aria-labelledby="sobre-title" className="py-20 md:py-28">
      <div className="mx-auto grid max-w-6xl gap-12 px-5 md:px-8 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <SectionHeading id="sobre-title" eyebrow={about.eyebrow} title={about.title} />
        </div>

        <div className="flex flex-col gap-6 text-pretty text-base leading-relaxed text-foreground md:text-lg lg:col-span-7">
          {about.paragraphs.map((paragraph) => (
            <p key={paragraph.slice(0, 32)}>{paragraph}</p>
          ))}
        </div>

        <div className="lg:col-span-12">
          <h3 className="sr-only">{about.servicesTitle}</h3>
          <ul className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-border bg-border sm:grid-cols-3 lg:grid-cols-6">
            {about.services.map(({ id, label }) => {
              const Icon = serviceIcons[id]
              return (
                <li key={id} className="flex flex-col gap-4 bg-card p-5 md:p-6">
                  <span className="inline-flex size-10 items-center justify-center rounded-lg bg-secondary text-accent-ink">
                    <Icon className="size-5" aria-hidden="true" />
                  </span>
                  <span className="text-sm font-semibold leading-snug text-primary md:text-base">{label}</span>
                </li>
              )
            })}
          </ul>
        </div>
      </div>
    </section>
  )
}
