import { generateOrganizationSchema, generateWebsiteSchema } from '@/utils/seo'

/**
 * Structured Data component for SEO
 * Adds JSON-LD structured data to the page head
 * Note: JSON-LD is critical for SEO, loaded in head
 */
export default function StructuredData() {
  const organizationSchema = generateOrganizationSchema()
  const websiteSchema = generateWebsiteSchema()

  return (
    <>
      <script
        id="organization-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
      />
      <script
        id="website-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
      />
    </>
  )
}
