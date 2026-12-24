import ReferencePage from '@/components/reference/ReferencePage'
import MoonTonight from '@/components/sky/MoonTonight'
import { pageMetadata } from '@/utils/pageMetadata'

export const metadata = pageMetadata('/moon')

export default function Page() {
  return (
    <>
      <MoonTonight path="/moon" />
      <div className="-mt-16">
        <ReferencePage slug="moon" lang="en" titleAs="h2" />
      </div>
    </>
  )
}
