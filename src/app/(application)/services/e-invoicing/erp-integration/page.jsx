import PageClient from "./PageClient";
import { generateBreadcrumbSchema, generateServiceSchema } from "@/lib/seo";
import { buildBreadcrumbItems } from "@/lib/breadcrumbs";

const URL = "/services/e-invoicing/erp-integration/";
const DESCRIPTION = "ERP e-invoicing integration for SAP, Dynamics and multi-ERP groups: one invoice definition, automatic approvals, ZATCA and UAE clearance, and rejections routed to a named owner.";

export const metadata = {
  alternates: { canonical: URL },
  description: DESCRIPTION,
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "Ascendus",
    title: "ERP E-Invoicing Integration Services | Ascendus",
    description: DESCRIPTION,
    url: URL,
    images: [{ url: "/og-image.png?v=4", width: 1200, height: 630, alt: "Ascendus" }],
  },
  title: "ERP E-Invoicing Integration Services",
  twitter: {
    card: "summary_large_image",
    title: "ERP E-Invoicing Integration Services | Ascendus",
    description: DESCRIPTION,
    images: ["/og-image.png?v=4"],
  },
};

export default function Page() {
  const breadcrumbSchema = generateBreadcrumbSchema(buildBreadcrumbItems(URL));
  const serviceSchema = generateServiceSchema({ name: "ERP E-Invoicing Integration", description: DESCRIPTION, url: URL });

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
      />
      <PageClient />
    </>
  );
}
