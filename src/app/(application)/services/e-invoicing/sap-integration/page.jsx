import ServiceComingSoon from "@/components/Services/ComingSoon/ServiceComingSoon";
import { generateBreadcrumbSchema } from "@/lib/seo";
import { buildBreadcrumbItems } from "@/lib/breadcrumbs";

// Placeholder until this page has content: kept out of the index and sitemap.
export const metadata = {
  alternates: { canonical: "/services/e-invoicing/sap-integration/" },
  description: "SAP e-invoicing integration for ZATCA in Saudi Arabia and for UAE e-invoicing. Full details are coming soon; book a consultation with our SAP team.",
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "Ascendus",
    title: "SAP E-Invoicing Integration for ZATCA & UAE | Ascendus",
    description: "SAP e-invoicing integration for ZATCA in Saudi Arabia and for UAE e-invoicing. Full details are coming soon; book a consultation with our SAP team.",
    url: "/services/e-invoicing/sap-integration/",
    images: [{ url: "/og-image.png?v=4", width: 1200, height: 630, alt: "Ascendus" }],
  },
  robots: { index: false, follow: true },
  title: "SAP E-Invoicing Integration for ZATCA & UAE",
  twitter: {
    card: "summary_large_image",
    title: "SAP E-Invoicing Integration for ZATCA & UAE | Ascendus",
    description: "SAP e-invoicing integration for ZATCA in Saudi Arabia and for UAE e-invoicing. Full details are coming soon; book a consultation with our SAP team.",
    images: ["/og-image.png?v=4"],
  },
};

export default function Page() {
  const breadcrumbSchema = generateBreadcrumbSchema(buildBreadcrumbItems("/services/e-invoicing/sap-integration/"));

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <ServiceComingSoon category="E-Invoicing & Tax Technology" title="SAP E-Invoicing Integration" />
    </>
  );
}
