import type { ReactNode } from 'react'

/**
 * Wraps space content that depends on data files. The files are bundled at build time, so there is
 * nothing to check in the browser: a missing file fails the build, and errors while rendering are
 * caught by SpaceErrorBoundary. It must render its children straight away, so that the static HTML
 * holds the page's content rather than a loading message.
 */
export default function SpaceDataGuard({ children }: {
  children: ReactNode
  dataSource?: string | string[]
  requiredFields?: string[]
}) {
  return <>{children}</>
}
