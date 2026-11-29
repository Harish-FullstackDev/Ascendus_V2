import PageClient from "./PageClient";
import { generateBreadcrumbSchema, generateServiceSchema } from "@/lib/seo";
import { buildBreadcrumbItems } from "@/lib/breadcrumbs";

export const metadata = {
  alternates: { canonical: "/services/sap/s4hana-transformation/" },
  description: "RISE with SAP implementation services: move to SAP S/4HANA in the cloud and run finance, operations and customer processes on one integrated ERP platform.",
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "Ascendus",
    title: "RISE with SAP: S/4HANA Cloud Transformation | Ascendus",
    description: "RISE with SAP implementation services: move to SAP S/4HANA in the cloud and run finance, operations and customer processes on one integrated ERP platform.",
    url: "/services/sap/s4hana-transformation/",
    images: [{ url: "/og-image.png?v=4", width: 1200, height: 630, alt: "Ascendus" }],
  },
  title: "RISE with SAP: S/4HANA Cloud Transformation",
  twitter: {
    card: "summary_large_image",
    title: "RISE with SAP: S/4HANA Cloud Transformation | Ascendus",
    description: "RISE with SAP implementation services: move to SAP S/4HANA in the cloud and run finance, operations and customer processes on one integrated ERP platform.",
    images: ["/og-image.png?v=4"],
  },
};

export default function Page() {
  const breadcrumbSchema = generateBreadcrumbSchema(
    buildBreadcrumbItems("/services/sap/s4hana-transformation/")
  );
  const serviceSchema = generateServiceSchema({
    name: "RISE with SAP",
    description: metadata.description,
    url: "/services/sap/s4hana-transformation/",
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
