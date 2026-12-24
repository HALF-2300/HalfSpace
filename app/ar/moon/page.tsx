import ReferencePage from '@/components/reference/ReferencePage'
import MoonTonight from '@/components/sky/MoonTonight'
import { pageMetadata } from '@/utils/pageMetadata'

export const metadata = pageMetadata('/ar/moon')

export default function Page() {
  return (
    <>
      <MoonTonight lang="ar" path="/ar/moon" />
      <div className="-mt-16">
        <ReferencePage slug="moon" lang="ar" titleAs="h2" />
      </div>
    </>
  )
}
