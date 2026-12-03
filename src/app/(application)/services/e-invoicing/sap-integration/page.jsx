import PageClient from "./PageClient";
import { generateBreadcrumbSchema, generateServiceSchema } from "@/lib/seo";
import { buildBreadcrumbItems } from "@/lib/breadcrumbs";

const description = "For SAP users, readiness depends on billing, tax determination, master data, output management and external integration working together.";

export const metadata = {
  alternates: { canonical: "/services/e-invoicing/sap-integration/" },
  description,
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "Ascendus",
    title: "SAP E-Invoicing Integration | ZATCA & UAE | Ascendus",
    description,
    url: "/services/e-invoicing/sap-integration/",
    images: [{ url: "/og-image.png?v=4", width: 1200, height: 630, alt: "Ascendus" }],
  },
  title: "SAP E-Invoicing Integration | ZATCA & UAE",
  twitter: {
    card: "summary_large_image",
    title: "SAP E-Invoicing Integration | ZATCA & UAE | Ascendus",
    description,
    images: ["/og-image.png?v=4"],
  },
};

export default function Page() {
  const breadcrumbSchema = generateBreadcrumbSchema(
    buildBreadcrumbItems("/services/e-invoicing/sap-integration/")
  );
  const serviceSchema = generateServiceSchema({
    name: "SAP E-Invoicing Integration",
    description,
    url: "/services/e-invoicing/sap-integration/",
  });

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
