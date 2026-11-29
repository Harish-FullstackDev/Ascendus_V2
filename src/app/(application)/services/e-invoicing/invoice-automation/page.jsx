import ServiceComingSoon from "@/components/Services/ComingSoon/ServiceComingSoon";
import { generateBreadcrumbSchema } from "@/lib/seo";
import { buildBreadcrumbItems } from "@/lib/breadcrumbs";

// Placeholder until this page has content: kept out of the index and sitemap.
export const metadata = {
  alternates: { canonical: "/services/e-invoicing/invoice-automation/" },
  description: "Invoice automation to cut manual entry and speed up processing of supplier and customer invoices. Full details are coming soon; book a consultation.",
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "Ascendus",
    title: "Invoice Automation Services | Ascendus",
    description: "Invoice automation to cut manual entry and speed up processing of supplier and customer invoices. Full details are coming soon; book a consultation.",
    url: "/services/e-invoicing/invoice-automation/",
    images: [{ url: "/og-image.png?v=4", width: 1200, height: 630, alt: "Ascendus" }],
  },
  robots: { index: false, follow: true },
  title: "Invoice Automation Services",
  twitter: {
    card: "summary_large_image",
    title: "Invoice Automation Services | Ascendus",
    description: "Invoice automation to cut manual entry and speed up processing of supplier and customer invoices. Full details are coming soon; book a consultation.",
    images: ["/og-image.png?v=4"],
  },
};

export default function Page() {
  const breadcrumbSchema = generateBreadcrumbSchema(buildBreadcrumbItems("/services/e-invoicing/invoice-automation/"));

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <ServiceComingSoon category="E-Invoicing & Tax Technology" title="Invoice Automation" />
    </>
  );
}
