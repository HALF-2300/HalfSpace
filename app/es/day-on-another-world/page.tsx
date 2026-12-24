import DayOnWorld from '@/components/experiences/DayOnWorld'
import { pageMetadata } from '@/utils/pageMetadata'

export const metadata = pageMetadata('/es/day-on-another-world', {
  title: "Un día en otro mundo",
  description: "Ponte de pie en Mercurio, Venus, la Luna, Marte, Júpiter, Titán y Plutón: duración del día, tamaño del Sol en el cielo, gravedad y lo que pesarías.",
})

export default function Page() {
  return <DayOnWorld lang="es" />
}
