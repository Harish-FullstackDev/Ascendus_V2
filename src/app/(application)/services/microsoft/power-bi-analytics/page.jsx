import PageClient from "./PageClient";
import { generateBreadcrumbSchema, generateServiceSchema } from "@/lib/seo";
import { buildBreadcrumbItems } from "@/lib/breadcrumbs";

export const metadata = {
  alternates: { canonical: "/services/microsoft/power-bi-analytics/" },
  description: "Executives need trusted measures and timely insight, not dashboards that reproduce inconsistent spreadsheets. Power BI KPI discovery, modelling and dashboards.",
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "Ascendus",
    title: "Power BI & Business Analytics Services | Ascendus",
    description: "Executives need trusted measures and timely insight, not dashboards that reproduce inconsistent spreadsheets. Power BI KPI discovery, modelling and dashboards.",
    url: "/services/microsoft/power-bi-analytics/",
    images: [{ url: "/og-image.png?v=4", width: 1200, height: 630, alt: "Ascendus" }],
  },
  title: "Power BI & Business Analytics Services",
  twitter: {
    card: "summary_large_image",
    title: "Power BI & Business Analytics Services | Ascendus",
    description: "Executives need trusted measures and timely insight, not dashboards that reproduce inconsistent spreadsheets. Power BI KPI discovery, modelling and dashboards.",
    images: ["/og-image.png?v=4"],
  },
};

export default function Page() {
  const breadcrumbSchema = generateBreadcrumbSchema(
    buildBreadcrumbItems("/services/microsoft/power-bi-analytics/")
  );
  const serviceSchema = generateServiceSchema({
    name: "Power BI & Business Analytics Services",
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
