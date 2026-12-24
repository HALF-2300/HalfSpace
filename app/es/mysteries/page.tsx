import { MysteryIndex } from '@/components/mysteries/MysteryPages'
import { pageMetadata } from '@/utils/pageMetadata'

export const metadata = pageMetadata('/es/mysteries', { title: "Misterios del espacio", description: "Veinticuatro preguntas abiertas en cinco salas, con imágenes, hipótesis y fuentes." })

export default function Page() {
  return <MysteryIndex lang="es" />
}
