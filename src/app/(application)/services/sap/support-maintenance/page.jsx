import PageClient from "./PageClient";
import { generateBreadcrumbSchema, generateServiceSchema } from "@/lib/seo";
import { buildBreadcrumbItems } from "@/lib/breadcrumbs";

const description =
  "SAP support and maintenance that keeps finance, procurement, supply chain and operations running: incident handling, fixes, monitoring and governance.";

export const metadata = {
  alternates: { canonical: "/services/sap/support-maintenance/" },
  description,
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "Ascendus",
    title: "SAP Support & Maintenance Services | Ascendus",
    description,
    url: "/services/sap/support-maintenance/",
    images: [{ url: "/og-image.png?v=4", width: 1200, height: 630, alt: "Ascendus" }],
  },
  title: "SAP Support & Maintenance Services",
  twitter: {
    card: "summary_large_image",
    title: "SAP Support & Maintenance Services | Ascendus",
    description,
    images: ["/og-image.png?v=4"],
  },
};

export default function Page() {
  const breadcrumbSchema = generateBreadcrumbSchema(buildBreadcrumbItems("/services/sap/support-maintenance/"));
  const serviceSchema = generateServiceSchema({
    name: "SAP Support & Maintenance",
    description,
    url: "/services/sap/support-maintenance/",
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
