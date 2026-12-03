import { MetadataRoute } from 'next';
import { supabase } from '@/lib/supabaseClient';
import { hrmsSelect } from '@/lib/hrmsClient';
import { industryReportsData } from '@/data/industryReportsData';
import { staticBlogsData } from '@/data/blogsData';
import { staticCaseStudiesData } from '@/data/caseStudiesData';
import { SITE_URL } from '@/lib/siteUrl';

// Every indexable static page, grouped by section. Paths have no trailing
// slash; one is added below to match the canonical URLs (trailingSlash is on).
//
// Keep noindex pages OUT of this list: service pages that still render
// ServiceComingSoon, /sample/*,
// /thank-you, /launching-soon, /under, /notfound, /sst-errors and the
// /careers apply / my-applications / saved-jobs pages. When a placeholder
// service page gets real content, add it here.
const STATIC_SECTIONS: { priority: number; changeFrequency: 'weekly' | 'monthly' | 'yearly'; paths: string[] }[] = [
  { priority: 1, changeFrequency: 'weekly', paths: [''] },
  {
    priority: 0.8,
    changeFrequency: 'monthly',
    paths: [
      '/about-us',
      '/why-ascendus',
      '/contact',
      '/book-a-consultation',
      '/partnership',
      '/ascendus-partner',
      '/trustcenter',
      '/careers',
      '/careers/open-positions',
    ],
  },
  { priority: 0.7, changeFrequency: 'weekly', paths: ['/blog', '/case-studies', '/industry-reports', '/whitepapers'] },
  {
    priority: 0.8,
    changeFrequency: 'monthly',
    paths: [
      '/services',
      // SAP
      '/services/sap',
      '/services/sap/btp',
      '/services/sap/support-maintenance',
      '/services/sap/s4hana-transformation',
      '/services/sap/implementation',
      '/services/sap/migration-conversion',
      '/services/sap/application-management',
      '/services/sap/rollout-services',
      '/services/sap/successfactors',
      '/services/sap/ariba',
      '/services/sap/customer-experience',
      '/services/sap/analytics-reporting',
      '/services/sap/time-and-material',
      // Microsoft & cloud
      '/services/microsoft',
      '/services/microsoft/microsoft-365',
      '/services/microsoft/azure',
      '/services/microsoft/security',
      '/services/microsoft/dynamics-365',
      '/services/microsoft/power-bi-analytics',
      '/services/microsoft/cloud-migration',
      '/services/microsoft/application-management',
      '/services/microsoft/rollout',
      '/services/microsoft/aws',
      '/services/microsoft/google-cloud',
      // Digital engineering
      '/services/digital-engineering',
      '/services/digital-engineering/custom-software',
      '/services/digital-engineering/mobile-applications',
      '/services/digital-engineering/saas-development',
      '/services/digital-engineering/web-applications',
      '/services/digital-engineering/enterprise-applications',
      '/services/digital-engineering/ui-ux-design',
      '/services/digital-engineering/quality-engineering',
      '/services/digital-engineering/api-integration',
      '/services/digital-engineering/application-modernisation',
      // Digital transformation
      '/services/digital-transformation',
      '/services/digital-transformation/ai-automation',
      '/services/digital-transformation/application-support',
      '/services/digital-transformation/business-process-optimisation',
      '/services/digital-transformation/data-analytics',
      '/services/digital-transformation/cybersecurity',
      '/services/digital-transformation/ecommerce-development',
      '/services/digital-transformation/technology-advisory',
      '/services/digital-transformation/website-development',
      '/services/digital-transformation/infrastructure-management',
      '/services/digital-transformation/iot',
      // E-invoicing
      '/services/e-invoicing',
      '/services/e-invoicing/erp-integration',
      '/services/e-invoicing/implementation',
      '/services/e-invoicing/sap-integration',
      '/services/e-invoicing/support-maintenance',
      '/services/e-invoicing/uae',
    ],
  },
  {
    priority: 0.8,
    changeFrequency: 'monthly',
    paths: [
      '/solutions',
      '/solutions/s4hana-on-premise',
      '/solutions/s4hana-public-cloud',
      '/solutions/s4hana-private-cloud',
      '/solutions/business-technology-platform',
      '/solutions/analytics-cloud',
      '/solutions/customer-relationship-management',
      '/solutions/finance-and-controlling',
      '/solutions/human-capital-management',
      '/solutions/successfactors',
      '/solutions/procurement',
      '/solutions/supply-chain-management',
    ],
  },
  {
    priority: 0.3,
    changeFrequency: 'yearly',
    paths: [
      '/legal/privacy',
      '/legal/terms',
      '/legal/privacyCommitment',
      '/legal/security',
      '/legal/cookies',
      '/legal/disclaimer',
      '/accessibility',
      '/sitemap',
    ],
  },
];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = SITE_URL;
  const now = new Date().toISOString();

  // 1. Core static routes
  const staticRoutes: MetadataRoute.Sitemap = STATIC_SECTIONS.flatMap(({ priority, changeFrequency, paths }) =>
    paths.map((route) => ({
      url: `${baseUrl}${route}/`,
      lastModified: now,
      changeFrequency,
      priority,
    }))
  );

  // 3. Industry reports — static data
  const industryReportRoutes: MetadataRoute.Sitemap = industryReportsData.map((report) => ({
    url: `${baseUrl}/industry-reports/${report.slug}/`,
    lastModified: now,
    changeFrequency: 'monthly' as const,
    priority: 0.6,
  }));

  // 4. Dynamic content from Supabase (blog, case studies, whitepapers).
  // Supabase returns { data, error } instead of throwing, so the error is
  // checked explicitly — a bad column name used to empty a section silently.
  const dynamicRoutes: MetadataRoute.Sitemap = [];
  const seen = new Set<string>();
  const push = (path: string, date: string | null | undefined, changeFrequency: 'weekly' | 'monthly', priority: number) => {
    const url = `${baseUrl}${path}`;
    if (seen.has(url)) return;
    seen.add(url);
    dynamicRoutes.push({ url, lastModified: date ? new Date(date).toISOString() : now, changeFrequency, priority });
  };

  // Static blog posts rendered by blog/[slug] alongside the Supabase ones.
  staticBlogsData.forEach((post: any) => push(`/blog/${post.slug}/`, post.publish_date, 'weekly', 0.6));
  staticCaseStudiesData.forEach((cs: any) => push(`/case-studies/${cs.slug}/`, cs.publish_date, 'monthly', 0.7));

  const tables = [
    { table: 'blogs', select: 'slug, publish_date, created_at', base: '/blog', freq: 'weekly' as const, priority: 0.6 },
    { table: 'case_studies', select: 'slug, updated_at, publish_date', base: '/case-studies', freq: 'monthly' as const, priority: 0.7 },
    { table: 'white_papers', select: 'slug, updated_at, publish_date', base: '/whitepapers', freq: 'monthly' as const, priority: 0.6 },
  ];
  for (const t of tables) {
    try {
      // Untyped on purpose: the table name is a loop variable.
      const { data, error } = await (supabase as any).from(t.table).select(t.select);
      if (error) throw error;
      (data || []).forEach((row: any) =>
        push(`${t.base}/${row.slug}/`, row.updated_at || row.publish_date || row.created_at, t.freq, t.priority)
      );
    } catch (error) {
      console.error(`Sitemap: ${t.table} fetch failed`, error);
    }
  }

  try {
    const jobs = await hrmsSelect('jobs', { select: 'slug,updated_at', status: 'eq.published' });
    (jobs || []).forEach((row: any) => push(`/careers/${row.slug}/`, row.updated_at, 'weekly', 0.6));
  } catch (error) {
    console.error('Sitemap: jobs fetch failed', error);
  }

  return [...staticRoutes, ...industryReportRoutes, ...dynamicRoutes];
}
