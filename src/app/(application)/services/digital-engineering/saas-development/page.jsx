import ServiceComingSoon from "@/components/Services/ComingSoon/ServiceComingSoon";
import { generateBreadcrumbSchema } from "@/lib/seo";
import { buildBreadcrumbItems } from "@/lib/breadcrumbs";

// Placeholder until this page has content: kept out of the index and sitemap.
export const metadata = {
  alternates: { canonical: "/services/digital-engineering/saas-development/" },
  description: "SaaS development services for building and scaling cloud software products. Full details are coming soon; book a consultation to discuss your idea.",
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "Ascendus",
    title: "SaaS Product Development Services | Ascendus",
    description: "SaaS development services for building and scaling cloud software products. Full details are coming soon; book a consultation to discuss your idea.",
    url: "/services/digital-engineering/saas-development/",
    images: [{ url: "/og-image.png?v=4", width: 1200, height: 630, alt: "Ascendus" }],
  },
  robots: { index: false, follow: true },
  title: "SaaS Product Development Services",
  twitter: {
    card: "summary_large_image",
    title: "SaaS Product Development Services | Ascendus",
    description: "SaaS development services for building and scaling cloud software products. Full details are coming soon; book a consultation to discuss your idea.",
    images: ["/og-image.png?v=4"],
  },
};

export default function Page() {
  const breadcrumbSchema = generateBreadcrumbSchema(buildBreadcrumbItems("/services/digital-engineering/saas-development/"));

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <ServiceComingSoon category="Digital Engineering & Product Development" title="SaaS Development" ctaLabel="Scope a Digital Engineering Project" />
    </>
  );
}
