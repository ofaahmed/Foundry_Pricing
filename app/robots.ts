import type { MetadataRoute } from 'next'

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
    },
    // TODO: Replace REPLACE_WITH_DOMAIN with your real domain
    sitemap: 'https://REPLACE_WITH_DOMAIN.com/sitemap.xml',
  }
}
