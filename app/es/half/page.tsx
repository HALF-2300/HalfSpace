import HalfSkyClient from '@/components/sky/HalfSkyClient'
import { pageMetadata } from '@/utils/pageMetadata'

export const metadata = pageMetadata('/es/half', {
  title: 'Tu mitad del cielo ahora',
  description: 'Mira qué planetas y estrellas brillantes están sobre tu horizonte ahora, y qué mitad del universo te oculta la Tierra.',
})

export default function Page() {
  return <HalfSkyClient lang="es" />
}
