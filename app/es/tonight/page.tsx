import TonightPage from '@/components/sky/TonightPage'
import { pageMetadata } from '@/utils/pageMetadata'

export const metadata = pageMetadata('/es/tonight', {
  title: 'El cielo de esta noche',
  description: 'Qué planetas se ven desde tu ciudad esta noche, cuándo y hacia dónde mirar, con la Luna y las constelaciones.',
})

export default function Page() {
  return <TonightPage lang="es" />
}
