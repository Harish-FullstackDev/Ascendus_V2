import ServiceComingSoon from "@/components/Services/ComingSoon/ServiceComingSoon";
import { generateBreadcrumbSchema } from "@/lib/seo";
import { buildBreadcrumbItems } from "@/lib/breadcrumbs";

// Placeholder until this page has content: kept out of the index and sitemap.
export const metadata = {
  alternates: { canonical: "/services/sap/btp/" },
  description: "SAP Business Technology Platform (BTP) services for extending and integrating your SAP landscape. Full details are coming soon; book a consultation with us.",
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "Ascendus",
    title: "SAP Business Technology Platform (BTP) | Ascendus",
    description: "SAP Business Technology Platform (BTP) services for extending and integrating your SAP landscape. Full details are coming soon; book a consultation with us.",
    url: "/services/sap/btp/",
    images: [{ url: "/og-image.png?v=4", width: 1200, height: 630, alt: "Ascendus" }],
  },
  robots: { index: false, follow: true },
  title: "SAP Business Technology Platform (BTP)",
  twitter: {
    card: "summary_large_image",
    title: "SAP Business Technology Platform (BTP) | Ascendus",
    description: "SAP Business Technology Platform (BTP) services for extending and integrating your SAP landscape. Full details are coming soon; book a consultation with us.",
    images: ["/og-image.png?v=4"],
  },
};

export default function Page() {
  const breadcrumbSchema = generateBreadcrumbSchema(buildBreadcrumbItems("/services/sap/btp/"));

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <ServiceComingSoon category="SAP & Enterprise Applications" title="SAP BTP" />
    </>
  );
}
