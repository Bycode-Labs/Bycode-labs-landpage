import { ArrowRight } from 'lucide-react'
import { HashLink } from '@/components/hash-link'
import type { Dictionary } from '@/lib/i18n/types'
import { sectionIds } from '@/lib/site'

const reveal =
  'motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-bottom-3 motion-safe:duration-700 motion-safe:fill-mode-both'

export function Hero({ dictionary }: { dictionary: Dictionary }) {
  const { hero } = dictionary

  return (
    <section
      id={sectionIds.home}
      tabIndex={-1}
      aria-labelledby="hero-title"
      className="relative isolate overflow-hidden border-b border-border"
    >
      <link rel="preload" as="image" href="/images/bycode-background.webp" type="image/webp" fetchPriority="high" />
      <picture className="absolute inset-0 -z-20">
        <source srcSet="/images/bycode-background.webp" type="image/webp" />
        <img
          src="/images/bycode-background.png"
          alt=""
          width={1536}
          height={1024}
          fetchPriority="high"
          decoding="async"
          className="h-full w-full object-cover object-[75%_center]"
        />
      </picture>
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-gradient-to-r from-background via-background/90 to-background/10 md:via-background/75"
      />

      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-5 pb-20 pt-16 md:px-8 md:pb-28 md:pt-24 lg:pb-36 lg:pt-32">
        <p
          className={`${reveal} inline-flex w-fit items-center gap-2 rounded-full border border-accent/20 bg-card/80 px-3 py-1 font-mono text-xs font-semibold uppercase tracking-wider text-accent-ink`}
        >
          <span className="size-1.5 rounded-full bg-accent" aria-hidden="true" />
          {hero.eyebrow}
        </p>

        <h1
          id="hero-title"
          className={`${reveal} max-w-3xl text-balance text-4xl font-semibold leading-[1.08] tracking-tight text-primary sm:text-5xl lg:text-6xl`}
          style={{ animationDelay: '80ms' }}
        >
          {hero.titleStart}
          <span className="text-accent">{hero.titleEmphasis}</span>
        </h1>

        <p
          className={`${reveal} max-w-xl text-pretty text-lg leading-relaxed text-foreground`}
          style={{ animationDelay: '160ms' }}
        >
          {hero.subtitle}
        </p>

        <div className={`${reveal} flex flex-wrap items-center gap-3`} style={{ animationDelay: '240ms' }}>
          <HashLink
            href={`#${sectionIds.contact}`}
            className="group inline-flex h-12 items-center gap-2 rounded-full bg-primary px-6 text-sm font-medium text-primary-foreground transition-colors hover:bg-accent"
          >
            {hero.primaryCta}
            <ArrowRight className="size-4 motion-safe:transition-transform motion-safe:group-hover:translate-x-0.5" aria-hidden="true" />
          </HashLink>
          <HashLink
            href={`#${sectionIds.about}`}
            className="inline-flex h-12 items-center rounded-full border border-primary/20 bg-card/80 px-6 text-sm font-medium text-primary transition-colors hover:border-primary/40 hover:bg-card"
          >
            {hero.secondaryCta}
          </HashLink>
        </div>

        <ul aria-label={hero.focusLabel} className={`${reveal} flex flex-wrap gap-2 pt-2`} style={{ animationDelay: '320ms' }}>
          {hero.focusAreas.map((area) => (
            <li key={area} className="rounded-full border border-border bg-card px-3.5 py-1.5 text-sm font-medium text-primary shadow-sm">
              {area}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
