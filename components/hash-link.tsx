'use client'

import { forwardRef, type MouseEvent, type ReactNode } from 'react'

type HashLinkProps = {
  href: string
  className?: string
  children: ReactNode
  onNavigate?: () => void
  'aria-label'?: string
}

export const HashLink = forwardRef<HTMLAnchorElement, HashLinkProps>(function HashLink(
  { href, className, children, onNavigate, 'aria-label': ariaLabel },
  ref,
) {
  function onClick(event: MouseEvent<HTMLAnchorElement>) {
    if (
      event.defaultPrevented ||
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey
    ) {
      return
    }

    const id = href.startsWith('#') ? href.slice(1) : ''
    const target = id ? document.getElementById(id) : null
    if (!target) return

    event.preventDefault()
    onNavigate?.()
    window.requestAnimationFrame(() => {
      target.focus({ preventScroll: true })
      target.scrollIntoView()
      window.history.pushState(null, '', href)
    })
  }

  return (
    <a ref={ref} href={href} className={className} aria-label={ariaLabel} onClick={onClick}>
      {children}
    </a>
  )
})
