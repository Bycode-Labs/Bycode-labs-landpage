import { LanguageLanding } from '@/components/language-landing'
import { buildMetadata } from '@/lib/metadata'
import { ptBR } from '@/lib/messages/pt-BR'

export const metadata = buildMetadata(ptBR)

export default function Page() {
  return <LanguageLanding />
}
