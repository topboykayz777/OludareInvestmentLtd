type PageSeoSchemaProps = {
  path: string
  name: string
  description: string
  breadcrumbLabel: string
}

const siteUrl = "https://www.oludareinvestmentltd.com.ng"

export function PageSeoSchema({ path, name, description, breadcrumbLabel }: PageSeoSchemaProps) {
  const url = `${siteUrl}${path}`

  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": url,
        url,
        name,
        description,
        breadcrumb: { "@id": `${url}#breadcrumb` },
        isPartOf: { "@id": `${siteUrl}/#website` },
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${url}#breadcrumb`,
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: `${siteUrl}/`,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: breadcrumbLabel,
            item: url,
          },
        ],
      },
    ],
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  )
}
