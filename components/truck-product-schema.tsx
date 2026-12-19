type TruckProductSchemaProps = {
  path: string
  name: string
  description: string
  image: string
  brand: string
  category: string
}

const siteUrl = "https://www.oludareinvestmentltd.com.ng"

export function TruckProductSchema({ path, name, description, image, brand, category }: TruckProductSchemaProps) {
  const url = `${siteUrl}${path}`

  const schema = {
    "@context": "https://schema.org",
    "@type": "Product",
    "@id": `${url}#product`,
    name,
    url,
    image: `${siteUrl}${image}`,
    description,
    brand: {
      "@type": "Brand",
      name: brand,
    },
    category,
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  )
}
