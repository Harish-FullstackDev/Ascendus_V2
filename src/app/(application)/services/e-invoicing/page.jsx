import PageClient from "./PageClient";
import { generateBreadcrumbSchema, generateServiceSchema } from "@/lib/seo";
import { buildBreadcrumbItems } from "@/lib/breadcrumbs";

export const metadata = {
  alternates: { canonical: "/services/e-invoicing/" },
  description: "E-invoicing solutions for Saudi Arabia and the UAE: compliant invoice generation, validation and transmission, integrated with SAP, Oracle or Dynamics ERP.",
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "Ascendus",
    title: "E-Invoicing Solutions for Saudi Arabia & UAE | Ascendus",
    description: "E-invoicing solutions for Saudi Arabia and the UAE: compliant invoice generation, validation and transmission, integrated with SAP, Oracle or Dynamics ERP.",
    url: "/services/e-invoicing/",
    images: [{ url: "/og-image.png?v=4", width: 1200, height: 630, alt: "Ascendus" }],
  },
  title: "E-Invoicing Solutions for Saudi Arabia & UAE",
  twitter: {
    card: "summary_large_image",
    title: "E-Invoicing Solutions for Saudi Arabia & UAE | Ascendus",
    description: "E-invoicing solutions for Saudi Arabia and the UAE: compliant invoice generation, validation and transmission, integrated with SAP, Oracle or Dynamics ERP.",
    images: ["/og-image.png?v=4"],
  },
};

export default function Page() {
  const breadcrumbSchema = generateBreadcrumbSchema(
    buildBreadcrumbItems("/services/e-invoicing/")
  );
  const serviceSchema = generateServiceSchema({
    name: "E-Invoicing Solutions",
    category: "E-Invoicing & Tax Technology",
    description: metadata.description,
    url: "/services/e-invoicing/",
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
