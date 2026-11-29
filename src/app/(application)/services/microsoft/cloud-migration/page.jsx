import PageClient from "./PageClient";
import { generateBreadcrumbSchema, generateServiceSchema } from "@/lib/seo";
import { buildBreadcrumbItems } from "@/lib/breadcrumbs";

export const metadata = {
  alternates: { canonical: "/services/microsoft/cloud-migration/" },
  description: "Move from your current ERP to Microsoft with certified experts: data cleansing and migration, reconciliation, change management, go-live and hypercare support.",
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "Ascendus",
    title: "ERP Migration to Microsoft Solutions | Ascendus",
    description: "Move from your current ERP to Microsoft with certified experts: data cleansing and migration, reconciliation, change management, go-live and hypercare support.",
    url: "/services/microsoft/cloud-migration/",
    images: [{ url: "/og-image.png?v=4", width: 1200, height: 630, alt: "Ascendus" }],
  },
  title: "ERP Migration to Microsoft Solutions",
  twitter: {
    card: "summary_large_image",
    title: "ERP Migration to Microsoft Solutions | Ascendus",
    description: "Move from your current ERP to Microsoft with certified experts: data cleansing and migration, reconciliation, change management, go-live and hypercare support.",
    images: ["/og-image.png?v=4"],
  },
};

export default function Page() {
  const breadcrumbSchema = generateBreadcrumbSchema(
    buildBreadcrumbItems("/services/microsoft/cloud-migration/")
  );
  const serviceSchema = generateServiceSchema({
    name: "ERP Migration to Microsoft",
    description: metadata.description,
    url: "/services/microsoft/cloud-migration/",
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
