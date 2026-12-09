import Image from 'next/image'
import { HashLink } from '@/components/hash-link'
import type { Dictionary } from '@/lib/i18n/types'
import { sectionIds, siteConfig } from '@/lib/site'

export function SiteFooter({ dictionary }: { dictionary: Dictionary }) {
  const year = new Date().getFullYear()

  return (
    <footer className="border-t border-border bg-card">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-5 py-10 md:flex-row md:items-center md:justify-between md:px-8">
        <div className="flex flex-col gap-3">
          <HashLink href={`#${sectionIds.home}`} aria-label={dictionary.header.homeAria} className="flex w-fit items-center gap-2.5 text-primary">
            <Image src="/images/logo-128.png" alt="" width={32} height={32} className="size-8" />
            <span aria-hidden="true" className="font-semibold tracking-tight">
              {siteConfig.name}
            </span>
          </HashLink>
          <address className="not-italic">
            <a
              href={`mailto:${siteConfig.email}`}
              className="text-sm text-foreground underline decoration-border underline-offset-4 hover:text-accent-ink hover:decoration-accent"
            >
              {siteConfig.email}
            </a>
          </address>
        </div>

        <nav aria-label={dictionary.footer.navLabel}>
          <ul className="flex flex-wrap gap-x-5 gap-y-2">
            {dictionary.nav.map((item) => (
              <li key={item.href}>
                <HashLink href={item.href} className="text-sm text-foreground underline-offset-4 hover:text-primary hover:underline">
                  {item.label}
                </HashLink>
              </li>
            ))}
          </ul>
        </nav>

        <p className="text-sm text-foreground">
          {`© ${year} ${siteConfig.name} — ${dictionary.footer.rights}`}
        </p>
      </div>
    </footer>
  )
}
