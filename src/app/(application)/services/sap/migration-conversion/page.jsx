import PageClient from "./PageClient";
import { generateBreadcrumbSchema, generateServiceSchema } from "@/lib/seo";
import { buildBreadcrumbItems } from "@/lib/breadcrumbs";

export const metadata = {
  alternates: { canonical: "/services/sap/migration-conversion/" },
  description: "SAP ECC to S/4HANA migration and conversion services that modernise your ERP with real-time analytics, better performance and a simplified data model.",
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "Ascendus",
    title: "SAP ECC to S/4HANA Migration & Conversion | Ascendus",
    description: "SAP ECC to S/4HANA migration and conversion services that modernise your ERP with real-time analytics, better performance and a simplified data model.",
    url: "/services/sap/migration-conversion/",
    images: [{ url: "/og-image.png?v=4", width: 1200, height: 630, alt: "Ascendus" }],
  },
  title: "SAP ECC to S/4HANA Migration & Conversion",
  twitter: {
    card: "summary_large_image",
    title: "SAP ECC to S/4HANA Migration & Conversion | Ascendus",
    description: "SAP ECC to S/4HANA migration and conversion services that modernise your ERP with real-time analytics, better performance and a simplified data model.",
    images: ["/og-image.png?v=4"],
  },
};

export default function Page() {
  const breadcrumbSchema = generateBreadcrumbSchema(
    buildBreadcrumbItems("/services/sap/migration-conversion/")
  );
  const serviceSchema = generateServiceSchema({
    name: "SAP ECC to S/4HANA Conversion",
    description: metadata.description,
    url: "/services/sap/migration-conversion/",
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
