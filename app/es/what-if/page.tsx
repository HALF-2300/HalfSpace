import WhatIf from '@/components/experiences/WhatIf'
import { pageMetadata } from '@/utils/pageMetadata'

export const metadata = pageMetadata('/es/what-if', {
  title: "¿Y si…? Mueve la Tierra, mueve la Luna, crea un agujero negro",
  description: "Lleva la Tierra a otra órbita, acerca la Luna o comprime el Sol hasta hacerlo un agujero negro. Cada respuesta se calcula con física real.",
})

export default function Page() {
  return <WhatIf lang="es" />
}
