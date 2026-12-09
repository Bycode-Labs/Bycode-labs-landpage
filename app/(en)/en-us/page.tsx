import { LandingPage } from '@/components/landing-page'
import { buildMetadata } from '@/lib/metadata'
import { enUS } from '@/lib/messages/en-US'

export const metadata = buildMetadata(enUS)

export default function Page() {
  return <LandingPage dictionary={enUS} />
}
