'use client'

import { ClerkProvider as ClerkProviderBase } from '@clerk/nextjs'
import SafeClerkBoundary from '@/components/SafeClerkBoundary'
import { getClerkPublishableKey } from '@/lib/clerkConfig'

const publishableKey = getClerkPublishableKey()

/**
 * Wraps the app with Clerk when NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY is set.
 * If the key is missing, or Clerk fails, children render without auth (no sign-in/sign-up).
 * The fallback lives here, not in the layout: passing the page tree from the server twice made
 * hydration fail at random ("Cannot destructure property 'parallelRouterKey'").
 */
export default function ClerkProvider({ children }: { children: React.ReactNode }) {
  if (!publishableKey) {
    return <>{children}</>
  }

  return (
    <SafeClerkBoundary fallback={children}>
      <ClerkProviderBase
        publishableKey={publishableKey}
        afterSignInUrl="/"
        afterSignUpUrl="/"
        signInUrl="/sign-in"
        signUpUrl="/sign-up"
      >
        {children}
      </ClerkProviderBase>
    </SafeClerkBoundary>
  )
}
