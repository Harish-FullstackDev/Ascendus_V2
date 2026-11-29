import PageClient from "./PageClient";
import { generateBreadcrumbSchema, generateServiceSchema } from "@/lib/seo";
import { buildBreadcrumbItems } from "@/lib/breadcrumbs";

export const metadata = {
  title: "SAP Analytics Cloud Solution",
  description: "SAP Analytics Cloud: cloud-based business intelligence, enterprise planning and predictive analytics connecting SAP and non-SAP data for faster decisions.",
  alternates: { canonical: "/solutions/analytics-cloud/" },
  openGraph: {
    type: "website",
    siteName: "Ascendus",
    locale: "en_US",
    title: "SAP Analytics Cloud Solution | Ascendus",
    description: "SAP Analytics Cloud: cloud-based business intelligence, enterprise planning and predictive analytics connecting SAP and non-SAP data for faster decisions.",
    url: "/solutions/analytics-cloud/",
    images: [{ url: "/og-image.png?v=4", width: 1200, height: 630, alt: "Ascendus" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "SAP Analytics Cloud Solution | Ascendus",
    description: "SAP Analytics Cloud: cloud-based business intelligence, enterprise planning and predictive analytics connecting SAP and non-SAP data for faster decisions.",
    images: ["/og-image.png?v=4"],
  },
};

export default function Page() {
  const breadcrumbSchema = generateBreadcrumbSchema(
    buildBreadcrumbItems("/solutions/analytics-cloud/")
  );
  const serviceSchema = generateServiceSchema({
    name: metadata.title,
    description: metadata.description,
    url: "/solutions/analytics-cloud/",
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
