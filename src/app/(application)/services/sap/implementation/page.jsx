import PageClient from "./PageClient";
import { generateBreadcrumbSchema, generateServiceSchema } from "@/lib/seo";
import { buildBreadcrumbItems } from "@/lib/breadcrumbs";

export const metadata = {
  alternates: { canonical: "/services/sap/implementation/" },
  description: "GROW with SAP implementation for growing businesses: SAP S/4HANA Cloud ERP that connects finance, operations and customer processes so you can scale.",
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "Ascendus",
    title: "GROW with SAP Implementation Services | Ascendus",
    description: "GROW with SAP implementation for growing businesses: SAP S/4HANA Cloud ERP that connects finance, operations and customer processes so you can scale.",
    url: "/services/sap/implementation/",
    images: [{ url: "/og-image.png?v=4", width: 1200, height: 630, alt: "Ascendus" }],
  },
  title: "GROW with SAP Implementation Services",
  twitter: {
    card: "summary_large_image",
    title: "GROW with SAP Implementation Services | Ascendus",
    description: "GROW with SAP implementation for growing businesses: SAP S/4HANA Cloud ERP that connects finance, operations and customer processes so you can scale.",
    images: ["/og-image.png?v=4"],
  },
};

export default function Page() {
  const breadcrumbSchema = generateBreadcrumbSchema(
    buildBreadcrumbItems("/services/sap/implementation/")
  );
  const serviceSchema = generateServiceSchema({
    name: "GROW with SAP Implementation",
    description: metadata.description,
    url: "/services/sap/implementation/",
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
