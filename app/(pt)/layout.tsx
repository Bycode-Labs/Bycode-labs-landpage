import { Analytics } from '@vercel/analytics/next'
import type { ReactNode } from 'react'
import { fontClassName } from '@/lib/fonts'
import { localeBootstrapScript } from '@/lib/locale'
import { viewport } from '@/lib/metadata'
import '../globals.css'

export { viewport }

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="pt-BR" className={fontClassName}>
      <body className="min-h-dvh bg-background font-sans text-foreground antialiased">
        <script dangerouslySetInnerHTML={{ __html: localeBootstrapScript }} />
        {children}
        {process.env.NODE_ENV === 'production' ? <Analytics /> : null}
      </body>
    </html>
  )
}
