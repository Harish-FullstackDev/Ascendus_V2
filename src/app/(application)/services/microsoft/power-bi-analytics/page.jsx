import PageClient from "./PageClient";
import { generateBreadcrumbSchema, generateServiceSchema } from "@/lib/seo";
import { buildBreadcrumbItems } from "@/lib/breadcrumbs";

export const metadata = {
  alternates: { canonical: "/services/microsoft/power-bi-analytics/" },
  description: "Power BI consulting and implementation by certified experts: data integration, interactive dashboards, real-time analytics and AI-driven insights for decisions.",
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "Ascendus",
    title: "Power BI Consulting & Implementation | Ascendus",
    description: "Power BI consulting and implementation by certified experts: data integration, interactive dashboards, real-time analytics and AI-driven insights for decisions.",
    url: "/services/microsoft/power-bi-analytics/",
    images: [{ url: "/og-image.png?v=4", width: 1200, height: 630, alt: "Ascendus" }],
  },
  title: "Power BI Consulting & Implementation",
  twitter: {
    card: "summary_large_image",
    title: "Power BI Consulting & Implementation | Ascendus",
    description: "Power BI consulting and implementation by certified experts: data integration, interactive dashboards, real-time analytics and AI-driven insights for decisions.",
    images: ["/og-image.png?v=4"],
  },
};

export default function Page() {
  const breadcrumbSchema = generateBreadcrumbSchema(
    buildBreadcrumbItems("/services/microsoft/power-bi-analytics/")
  );
  const serviceSchema = generateServiceSchema({
    name: "Power BI Consulting & Implementation",
    description: metadata.description,
    url: "/services/microsoft/power-bi-analytics/",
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
