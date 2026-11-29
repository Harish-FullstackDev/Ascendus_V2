import PageClient from "./PageClient";
import { generateBreadcrumbSchema, generateServiceSchema } from "@/lib/seo";
import { buildBreadcrumbItems } from "@/lib/breadcrumbs";

export const metadata = {
  alternates: { canonical: "/services/sap/analytics-reporting/" },
  description: "SAP Analytics Cloud services that bring business intelligence, planning and predictive analytics together, turning your enterprise data into actionable insight.",
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "Ascendus",
    title: "SAP Analytics Cloud (SAC) Services | Ascendus",
    description: "SAP Analytics Cloud services that bring business intelligence, planning and predictive analytics together, turning your enterprise data into actionable insight.",
    url: "/services/sap/analytics-reporting/",
    images: [{ url: "/og-image.png?v=4", width: 1200, height: 630, alt: "Ascendus" }],
  },
  title: "SAP Analytics Cloud (SAC) Services",
  twitter: {
    card: "summary_large_image",
    title: "SAP Analytics Cloud (SAC) Services | Ascendus",
    description: "SAP Analytics Cloud services that bring business intelligence, planning and predictive analytics together, turning your enterprise data into actionable insight.",
    images: ["/og-image.png?v=4"],
  },
};

export default function Page() {
  const breadcrumbSchema = generateBreadcrumbSchema(
    buildBreadcrumbItems("/services/sap/analytics-reporting/")
  );
  const serviceSchema = generateServiceSchema({
    name: "SAP Analytics Cloud (SAC)",
    description: metadata.description,
    url: "/services/sap/analytics-reporting/",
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
