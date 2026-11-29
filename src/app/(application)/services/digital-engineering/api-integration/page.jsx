import ServiceComingSoon from "@/components/Services/ComingSoon/ServiceComingSoon";
import { generateBreadcrumbSchema } from "@/lib/seo";
import { buildBreadcrumbItems } from "@/lib/breadcrumbs";

// Placeholder until this page has content: kept out of the index and sitemap.
export const metadata = {
  alternates: { canonical: "/services/digital-engineering/api-integration/" },
  description: "API development and integration services to connect enterprise systems, apps and data. Full details are coming soon; book a consultation with us.",
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "Ascendus",
    title: "API Development & Integration Services | Ascendus",
    description: "API development and integration services to connect enterprise systems, apps and data. Full details are coming soon; book a consultation with us.",
    url: "/services/digital-engineering/api-integration/",
    images: [{ url: "/og-image.png?v=4", width: 1200, height: 630, alt: "Ascendus" }],
  },
  robots: { index: false, follow: true },
  title: "API Development & Integration Services",
  twitter: {
    card: "summary_large_image",
    title: "API Development & Integration Services | Ascendus",
    description: "API development and integration services to connect enterprise systems, apps and data. Full details are coming soon; book a consultation with us.",
    images: ["/og-image.png?v=4"],
  },
};

export default function Page() {
  const breadcrumbSchema = generateBreadcrumbSchema(buildBreadcrumbItems("/services/digital-engineering/api-integration/"));

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <ServiceComingSoon category="Digital Engineering & Product Development" title="API Development & Integration" ctaLabel="Scope a Digital Engineering Project" />
    </>
  );
}
