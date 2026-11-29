import ServiceComingSoon from "@/components/Services/ComingSoon/ServiceComingSoon";
import { generateBreadcrumbSchema } from "@/lib/seo";
import { buildBreadcrumbItems } from "@/lib/breadcrumbs";

// Placeholder until this page has content: kept out of the index and sitemap.
export const metadata = {
  alternates: { canonical: "/services/sap/support-maintenance/" },
  description: "SAP support and maintenance to keep your SAP systems stable, patched and performing. Full details are coming soon; book a consultation today.",
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "Ascendus",
    title: "SAP Support & Maintenance Services | Ascendus",
    description: "SAP support and maintenance to keep your SAP systems stable, patched and performing. Full details are coming soon; book a consultation today.",
    url: "/services/sap/support-maintenance/",
    images: [{ url: "/og-image.png?v=4", width: 1200, height: 630, alt: "Ascendus" }],
  },
  robots: { index: false, follow: true },
  title: "SAP Support & Maintenance Services",
  twitter: {
    card: "summary_large_image",
    title: "SAP Support & Maintenance Services | Ascendus",
    description: "SAP support and maintenance to keep your SAP systems stable, patched and performing. Full details are coming soon; book a consultation today.",
    images: ["/og-image.png?v=4"],
  },
};

export default function Page() {
  const breadcrumbSchema = generateBreadcrumbSchema(buildBreadcrumbItems("/services/sap/support-maintenance/"));

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <ServiceComingSoon category="SAP & Enterprise Applications" title="SAP Support & Maintenance" />
    </>
  );
}
