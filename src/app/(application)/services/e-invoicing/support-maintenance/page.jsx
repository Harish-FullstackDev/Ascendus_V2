import ServiceComingSoon from "@/components/Services/ComingSoon/ServiceComingSoon";
import { generateBreadcrumbSchema } from "@/lib/seo";
import { buildBreadcrumbItems } from "@/lib/breadcrumbs";

// Placeholder until this page has content: kept out of the index and sitemap.
export const metadata = {
  alternates: { canonical: "/services/e-invoicing/support-maintenance/" },
  description: "Ongoing e-invoicing support and maintenance to keep compliant invoicing running as rules change. Full details are coming soon; book a consultation today.",
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "Ascendus",
    title: "E-Invoicing Support & Maintenance | Ascendus",
    description: "Ongoing e-invoicing support and maintenance to keep compliant invoicing running as rules change. Full details are coming soon; book a consultation today.",
    url: "/services/e-invoicing/support-maintenance/",
    images: [{ url: "/og-image.png?v=4", width: 1200, height: 630, alt: "Ascendus" }],
  },
  robots: { index: false, follow: true },
  title: "E-Invoicing Support & Maintenance",
  twitter: {
    card: "summary_large_image",
    title: "E-Invoicing Support & Maintenance | Ascendus",
    description: "Ongoing e-invoicing support and maintenance to keep compliant invoicing running as rules change. Full details are coming soon; book a consultation today.",
    images: ["/og-image.png?v=4"],
  },
};

export default function Page() {
  const breadcrumbSchema = generateBreadcrumbSchema(buildBreadcrumbItems("/services/e-invoicing/support-maintenance/"));

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <ServiceComingSoon category="E-Invoicing & Tax Technology" title="E-Invoicing Support" />
    </>
  );
}
