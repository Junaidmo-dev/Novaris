import type { MetadataRoute } from 'next'
import { services } from '@/components/site/services-data'

const staticRoutes = [
  '', '/about', '/services', '/industries', '/experience', '/government',
  '/government/capability-statement', '/contact', '/delivery-methodology',
  '/technical-capabilities', '/trust-security-accessibility', '/privacy',
  '/accessibility', '/terms', '/demos', '/solutions/government-municipal',
  '/solutions/education-analytics',
]
const industrySlugs = ['government-municipal', 'education', 'energy-utilities', 'healthcare', 'manufacturing', 'financial-services', 'retail']
const demoSlugs = ['civic-platform', 'education-intelligence', 'enterprise-data-intelligence', 'ai-knowledge-assistant']

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    ...staticRoutes,
    ...services.map(service => `/services/${service.slug}`),
    ...industrySlugs.map(slug => `/industries/${slug}`),
    ...demoSlugs.map(slug => `/demos/${slug}`),
  ]
  return paths.map(path => ({ url: `https://novarisconsultinggroup.us${path}` }))
}
