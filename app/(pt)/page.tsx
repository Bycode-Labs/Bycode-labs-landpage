import { LandingPage } from '@/components/landing-page'
import { buildMetadata } from '@/lib/metadata'
import { ptBR } from '@/lib/messages/pt-BR'

export const metadata = buildMetadata(ptBR)

export default function Page() {
  return <LandingPage dictionary={ptBR} />
}
