import type { MetadataRoute } from 'next'
import { siteConfig } from '@/config/site'

export default function robots(): MetadataRoute.Robots {
  const production = !siteConfig.siteUrl.includes('localhost')
  return {
    rules: production
      ? { userAgent: '*', allow: '/' }
      : { userAgent: '*', disallow: '/' },
    sitemap: production ? `${siteConfig.siteUrl}/sitemap.xml` : undefined,
  }
}
