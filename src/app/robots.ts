import { MetadataRoute } from 'next';
import { SITE_URL } from '@/lib/siteUrl';

// Utility and private routes kept out of crawling. Each of these pages is also
// noindex in its own metadata. /_next/ (scripts, styles, images) stays allowed
// so crawlers can render pages.
const DISALLOW = [
  '/api/',
  '/sample/',
  '/thank-you/',
  '/launching-soon/',
  '/under/',
  '/notfound/',
  '/sst-errors/',
  '/careers/apply/',
  '/careers/my-applications/',
  '/careers/saved-jobs/',
];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: DISALLOW,
    },
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
