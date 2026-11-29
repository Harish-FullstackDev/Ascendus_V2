import ServiceComingSoon from "@/components/Services/ComingSoon/ServiceComingSoon";
import { generateBreadcrumbSchema } from "@/lib/seo";
import { buildBreadcrumbItems } from "@/lib/breadcrumbs";

// Placeholder until this page has content: kept out of the index and sitemap.
export const metadata = {
  alternates: { canonical: "/services/sap/ehs/" },
  description: "SAP Environment, Health and Safety (EHS) services for managing workplace safety and compliance in SAP. Full details are coming soon; book a consultation.",
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "Ascendus",
    title: "SAP EHS (Environment, Health & Safety) | Ascendus",
    description: "SAP Environment, Health and Safety (EHS) services for managing workplace safety and compliance in SAP. Full details are coming soon; book a consultation.",
    url: "/services/sap/ehs/",
    images: [{ url: "/og-image.png?v=4", width: 1200, height: 630, alt: "Ascendus" }],
  },
  robots: { index: false, follow: true },
  title: "SAP EHS (Environment, Health & Safety)",
  twitter: {
    card: "summary_large_image",
    title: "SAP EHS (Environment, Health & Safety) | Ascendus",
    description: "SAP Environment, Health and Safety (EHS) services for managing workplace safety and compliance in SAP. Full details are coming soon; book a consultation.",
    images: ["/og-image.png?v=4"],
  },
};

export default function Page() {
  const breadcrumbSchema = generateBreadcrumbSchema(buildBreadcrumbItems("/services/sap/ehs/"));

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <ServiceComingSoon category="SAP & Enterprise Applications" title="SAP EHS" />
    </>
  );
}
