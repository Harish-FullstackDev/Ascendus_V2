import PageClient from "./PageClient";
import { generateBreadcrumbSchema, generateServiceSchema } from "@/lib/seo";
import { buildBreadcrumbItems } from "@/lib/breadcrumbs";

export const metadata = {
  alternates: { canonical: "/services/sap/rollout-services/" },
  description: "SAP rollout services that extend your SAP template to new countries and sites, with consistent processes, local requirements and reconciled group reporting.",
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "Ascendus",
    title: "SAP Rollout Services for Multi-Site Deployments | Ascendus",
    description: "SAP rollout services that extend your SAP template to new countries and sites, with consistent processes, local requirements and reconciled group reporting.",
    url: "/services/sap/rollout-services/",
    images: [{ url: "/og-image.png?v=4", width: 1200, height: 630, alt: "Ascendus" }],
  },
  title: "SAP Rollout Services for Multi-Site Deployments",
  twitter: {
    card: "summary_large_image",
    title: "SAP Rollout Services for Multi-Site Deployments | Ascendus",
    description: "SAP rollout services that extend your SAP template to new countries and sites, with consistent processes, local requirements and reconciled group reporting.",
    images: ["/og-image.png?v=4"],
  },
};

export default function Page() {
  const breadcrumbSchema = generateBreadcrumbSchema(
    buildBreadcrumbItems("/services/sap/rollout-services/")
  );
  const serviceSchema = generateServiceSchema({
    name: "SAP Rollout Services",
    description: metadata.description,
    url: "/services/sap/rollout-services/",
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
