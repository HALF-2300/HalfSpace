import YouAreHereClient from '@/components/sky/YouAreHereClient'
import { pageMetadata } from '@/utils/pageMetadata'

export const metadata = pageMetadata('/es/you-are-here', {
  title: 'Estás aquí: tu dirección en el universo',
  description: 'Desde tu ciudad hasta la Tierra, el Sistema Solar, la Vía Láctea y el universo observable.',
})

export default function Page() {
  return <YouAreHereClient lang="es" />
}
