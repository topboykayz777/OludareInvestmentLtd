import type { MetadataRoute } from 'next'

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://www.oludareinvestmentltd.com.ng'

  return [
    {
      url: baseUrl,
      lastModified: new Date('2026-12-19'),
      changeFrequency: 'weekly',
      priority: 1,
    },
    {
      url: `${baseUrl}/blog/best-trucks-to-buy-in-lagos-2026`,
      lastModified: new Date('2026-12-19'),
      changeFrequency: 'weekly',
      priority: 1,
    },
    {
      url: `${baseUrl}/howo-trucks`,
      lastModified: new Date('2026-12-19'),
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/shacman-trucks`,
      lastModified: new Date('2026-12-19'),
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/dump-trucks`,
      lastModified: new Date('2026-12-19'),
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/trailer-trucks`,
      lastModified: new Date('2026-12-19'),
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/truck-dealer-lagos`,
      lastModified: new Date('2026-12-19'),
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/tractor-heads-for-sale-nigeria`,
      lastModified: new Date('2026-12-19'),
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/international-truck-sourcing-nigeria`,
      lastModified: new Date('2026-12-19'),
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${baseUrl}/used-trucks`,
      lastModified: new Date('2026-12-19'),
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/sourcing-agent`,
      lastModified: new Date('2026-12-19'),
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/truck-financing`,
      lastModified: new Date('2026-12-19'),
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${baseUrl}/blog/howo-371-price-nigeria-2025`,
      lastModified: new Date('2026-12-19'),
      changeFrequency: 'weekly',
      priority: 0.8,
    },
    {
      url: `${baseUrl}/blog/shacman-vs-howo`,
      lastModified: new Date('2026-12-19'),
      changeFrequency: 'weekly',
      priority: 0.8,
    },
    {
      url: `${baseUrl}/blog/used-truck-inspection`,
      lastModified: new Date('2026-12-19'),
      changeFrequency: 'weekly',
      priority: 0.8,
    },
    {
      url: `${baseUrl}/blog/haulage-business-guide`,
      lastModified: new Date('2026-12-19'),
      changeFrequency: 'weekly',
      priority: 0.8,
    },
    {
      url: `${baseUrl}/blog/maintenance`,
      lastModified: new Date('2026-12-19'),
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${baseUrl}/blog/cng-vs-diesel`,
      lastModified: new Date('2026-12-19'),
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${baseUrl}/blog/excavator-guide`,
      lastModified: new Date('2026-12-19'),
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${baseUrl}/privacy`,
      lastModified: new Date('2026-12-19'),
      changeFrequency: 'yearly',
      priority: 0.3,
    },
    {
      url: `${baseUrl}/terms`,
      lastModified: new Date('2026-12-19'),
      changeFrequency: 'yearly',
      priority: 0.3,
    },
  ]
}