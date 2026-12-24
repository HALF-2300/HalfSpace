import LightNowClient from '@/components/sky/LightNowClient'
import { pageMetadata } from '@/utils/pageMetadata'

export const metadata = pageMetadata('/es/light-now', {
  title: 'La luz que llega ahora',
  description: 'Cuánto hace que salió la luz de la Luna, el Sol, los planetas, las estrellas brillantes y Andrómeda.',
})

export default function Page() {
  return <LightNowClient lang="es" />
}
