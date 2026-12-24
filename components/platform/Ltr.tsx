/** Keep Latin identifiers such as JWST, FRB and ʻOumuamua in left-to-right order inside Arabic. */
export default function Ltr({ children }: { children: React.ReactNode }) {
  return <bdi dir="ltr">{children}</bdi>
}
