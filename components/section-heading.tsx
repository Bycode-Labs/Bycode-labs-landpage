import { cn } from '@/lib/utils'

type SectionHeadingProps = {
  id: string
  eyebrow: string
  title: string
  tone?: 'light' | 'dark'
  className?: string
}

export function SectionHeading({ id, eyebrow, title, tone = 'light', className }: SectionHeadingProps) {
  const onDark = tone === 'dark'
  return (
    <div className={cn('flex flex-col gap-3', className)}>
      <p
        className={cn(
          'font-mono text-xs font-semibold uppercase tracking-wider',
          onDark ? 'text-on-primary-soft' : 'text-accent-ink',
        )}
      >
        {eyebrow}
      </p>
      <h2
        id={id}
        className={cn(
          'text-balance text-3xl font-semibold tracking-tight md:text-4xl',
          onDark ? 'text-primary-foreground' : 'text-primary',
        )}
      >
        {title}
      </h2>
    </div>
  )
}
