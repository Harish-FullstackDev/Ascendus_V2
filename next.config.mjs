// Security headers sent on every route. The Content-Security-Policy is not set
// here: it carries a per-request nonce, so src/middleware.ts builds it.
//
// No Access-Control-Allow-Origin is sent: pages and API routes are only called
// from this site, which never needs CORS. Cross-Origin-Embedder-Policy is left
// out on purpose: require-corp would block the Calendly, YouTube, Maps and
// LinkedIn embeds.
const securityHeaders = [
  { key: 'Strict-Transport-Security', value: 'max-age=63072000; includeSubDomains; preload' },
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'X-Frame-Options', value: 'DENY' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=(), browsing-topics=()' },
  { key: 'Cross-Origin-Opener-Policy', value: 'same-origin' },
  { key: 'Cross-Origin-Resource-Policy', value: 'same-site' },
];

/** @type {import('next').NextConfig} */
const nextConfig = {
  poweredByHeader: false,
  async headers() {
    return [{ source: '/:path*', headers: securityHeaders }];
  },
  devIndicators: false,
  trailingSlash: true,
  // Smaller client bundles: import only the parts of these packages a page
  // uses (lucide-react and react-icons are already optimised by default), and
  // drop console.log/debug calls from production builds (errors and warnings stay).
  experimental: {
    optimizePackageImports: ['framer-motion', 'swiper'],
  },
  compiler: {
    removeConsole: process.env.NODE_ENV === 'production' ? { exclude: ['error', 'warn'] } : false,
  },
  images: {
    // Serve AVIF first (smallest), WebP as fallback for browsers without AVIF.
    formats: ['image/avif', 'image/webp'],
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
      },
      {
        protocol: 'https',
        hostname: 'images.pexels.com',
      },
    ],
  },
  async redirects() {
    // trailingSlash is on, so Next's own redirect (/old -> /old/) runs before
    // these and Next matches sources exactly: a source without a trailing
    // slash never sees the /old/ request. withOptionalSlash() lets each source
    // match both /old and /old/, so every old URL lands on its new page.
    const withOptionalSlash = (r) => ({ ...r, source: `${r.source}{/}?` });
    const permanent = [
      { source: '/contact-us', destination: '/contact/', permanent: true },
      { source: '/bookacall', destination: '/book-a-consultation/', permanent: true },
      { source: '/termsOfService', destination: '/legal/terms/', permanent: true },
      { source: '/privacyPolicy', destination: '/legal/privacy/', permanent: true },
      { source: '/securityPrivacyPolicy', destination: '/legal/security/', permanent: true },
      { source: '/cookiePolicy', destination: '/legal/cookies/', permanent: true },
      // The What We Do section was removed; send its old URLs to Services.
      { source: '/whatWeDo/:path*', destination: '/services/', permanent: true },
      { source: '/what-we-do/:path*', destination: '/services/', permanent: true },
      { source: '/who-we-are', destination: '/about-us/', permanent: true },
      { source: '/ascenduspartner', destination: '/ascendus-partner/', permanent: true },
      { source: '/sst-partner', destination: '/ascendus-partner/', permanent: true },
      { source: '/ascenduserrors', destination: '/sst-errors/', permanent: true },
      // Service pages moved under category folders (/services/sap/…,
      // /services/microsoft/…, /services/digital-engineering/…,
      // /services/digital-transformation/…).
      ...Object.entries({
        'rise-with-sap': 'sap/s4hana-transformation',
        'grow-with-sap': 'sap/implementation',
        'sap-conversion-ecc-to-s4hana': 'sap/migration-conversion',
        'sap-migration': 'sap/migration-conversion',
        'sap-ams': 'sap/application-management',
        'sap-rollout': 'sap/rollout-services',
        'sap-ariba': 'sap/ariba',
        'sap-successfactors': 'sap/successfactors',
        'sap-analytics-cloud': 'sap/analytics-reporting',
        'sap-cx': 'sap/customer-experience',
        'sap-tm': 'sap/time-and-material',
        'azure': 'microsoft/azure',
        'power-bi': 'microsoft/power-bi-analytics',
        'microsoft-migration': 'microsoft/cloud-migration',
        'microsoft-dynamics-365': 'microsoft/dynamics-365',
        'microsoft-ams': 'microsoft/application-management',
        'microsoft-rollout': 'microsoft/rollout',
        'amazon-web-services': 'microsoft/aws',
        'google-cloud-platform': 'microsoft/google-cloud',
        'software-development': 'digital-engineering/custom-software',
        'full-stack-development': 'digital-engineering/web-applications',
        'ui-ux-design': 'digital-engineering/ui-ux-design',
        'ai-ml': 'digital-transformation/ai-automation',
        'robotic-process-automation': 'digital-transformation/ai-automation',
        'big-data': 'digital-transformation/data-analytics',
        'cyber-security': 'digital-transformation/cybersecurity',
        'internet-of-things': 'digital-transformation/iot',
      }).map(([from, to]) => ({ source: `/services/${from}`, destination: `/services/${to}/`, permanent: true })),
      // Sample review pages, now live at the same path without /sample.
      { source: '/sample/services/:path*', destination: '/services/:path*/', permanent: true },
      // Services withdrawn from the offer; send their old URLs to the category.
      { source: '/services/microsoft/power-platform', destination: '/services/microsoft/', permanent: true },
      { source: '/services/microsoft/sharepoint', destination: '/services/microsoft/', permanent: true },
      { source: '/services/digital-engineering/product-engineering', destination: '/services/digital-engineering/', permanent: true },
      { source: '/services/digital-transformation/managed-it-services', destination: '/services/digital-transformation/', permanent: true },
    ].map(withOptionalSlash);
    return [
      ...permanent,
      // Applications are taken by the HRMS portal (Apply Now on each job page).
      // Left without the optional slash on purpose: it only matches
      // /careers/apply (which Next first sends to /careers/apply/), so it never
      // fires, and /careers/apply/ is still a live page linked from
      // DontSeeAMatchingRole. Decide on that page before making this match.
      { source: '/careers/apply', destination: '/careers/', permanent: false },
    ];
  },
};

export default nextConfig;
