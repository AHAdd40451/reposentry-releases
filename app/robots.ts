import type { MetadataRoute } from 'next';
import { SITE_URL } from '@/lib/site';

/** Everything may be read except shared videos: their links are for the people they were sent to. */
export default function robots(): MetadataRoute.Robots {
  return { rules: { userAgent: '*', allow: '/', disallow: '/v/' }, sitemap: `${SITE_URL}/sitemap.xml` };
}
