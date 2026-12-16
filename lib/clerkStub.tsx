import type { ReactNode } from 'react'

/** Stands in for @clerk/nextjs in the static Cloudflare build, where accounts are off. */
type Props = { children?: ReactNode; [prop: string]: unknown }

const Children = ({ children }: Props) => <>{children}</>
const Nothing = (_props: Props) => null

export const ClerkProvider = Children
export const SignedOut = Children
export const SignedIn = Nothing
export const SignIn = Nothing
export const SignUp = Nothing
export const UserButton = Nothing
