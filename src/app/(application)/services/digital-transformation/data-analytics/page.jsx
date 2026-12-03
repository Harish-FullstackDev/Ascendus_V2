import PageClient from "./PageClient";
import { generateBreadcrumbSchema, generateServiceSchema } from "@/lib/seo";
import { buildBreadcrumbItems } from "@/lib/breadcrumbs";

export const metadata = {
  alternates: { canonical: "/services/digital-transformation/data-analytics/" },
  description: "Data and analytics services: data assessment, reporting strategy, integration, dashboards, BI enablement and data governance, built back from the decisions leaders need to make.",
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "Ascendus",
    title: "Data & Analytics Services | Ascendus",
    description: "Data and analytics services: data assessment, reporting strategy, integration, dashboards, BI enablement and data governance, built back from the decisions leaders need to make.",
    url: "/services/digital-transformation/data-analytics/",
    images: [{ url: "/og-image.png?v=4", width: 1200, height: 630, alt: "Ascendus" }],
  },
  title: "Data & Analytics Services",
  twitter: {
    card: "summary_large_image",
    title: "Data & Analytics Services | Ascendus",
    description: "Data and analytics services: data assessment, reporting strategy, integration, dashboards, BI enablement and data governance, built back from the decisions leaders need to make.",
    images: ["/og-image.png?v=4"],
  },
};

export default function Page() {
  const breadcrumbSchema = generateBreadcrumbSchema(
    buildBreadcrumbItems("/services/digital-transformation/data-analytics/")
  );
  const serviceSchema = generateServiceSchema({
    name: "Data & Analytics",
    description: metadata.description,
    url: "/services/digital-transformation/data-analytics/",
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
