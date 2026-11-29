import ServiceComingSoon from "@/components/Services/ComingSoon/ServiceComingSoon";
import { generateBreadcrumbSchema } from "@/lib/seo";
import { buildBreadcrumbItems } from "@/lib/breadcrumbs";

// Placeholder until this page has content: kept out of the index and sitemap.
export const metadata = {
  alternates: { canonical: "/services/e-invoicing/erp-integration/" },
  description: "ERP e-invoicing integration that connects your ERP to Saudi (ZATCA) and UAE e-invoicing requirements. Full details are coming soon; book a consultation with us.",
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "Ascendus",
    title: "ERP E-Invoicing Integration Services | Ascendus",
    description: "ERP e-invoicing integration that connects your ERP to Saudi (ZATCA) and UAE e-invoicing requirements. Full details are coming soon; book a consultation with us.",
    url: "/services/e-invoicing/erp-integration/",
    images: [{ url: "/og-image.png?v=4", width: 1200, height: 630, alt: "Ascendus" }],
  },
  robots: { index: false, follow: true },
  title: "ERP E-Invoicing Integration Services",
  twitter: {
    card: "summary_large_image",
    title: "ERP E-Invoicing Integration Services | Ascendus",
    description: "ERP e-invoicing integration that connects your ERP to Saudi (ZATCA) and UAE e-invoicing requirements. Full details are coming soon; book a consultation with us.",
    images: ["/og-image.png?v=4"],
  },
};

export default function Page() {
  const breadcrumbSchema = generateBreadcrumbSchema(buildBreadcrumbItems("/services/e-invoicing/erp-integration/"));

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <ServiceComingSoon category="E-Invoicing & Tax Technology" title="ERP E-Invoicing Integration" />
    </>
  );
}
