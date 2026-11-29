import PageClient from "./PageClient";
import { generateBreadcrumbSchema } from "@/lib/seo";
import { buildBreadcrumbItems } from "@/lib/breadcrumbs";

export const metadata = {
  title: "SAP Solutions for Enterprise",
  description: "SAP solutions from Ascendus: S/4HANA ERP, Business Technology Platform, CRM, finance, HCM and SuccessFactors, procurement, supply chain and analytics.",
  alternates: { canonical: "/solutions/" },
  openGraph: {
    type: "website",
    siteName: "Ascendus",
    locale: "en_US",
    title: "SAP Solutions for Enterprise | Ascendus",
    description: "SAP solutions from Ascendus: S/4HANA ERP, Business Technology Platform, CRM, finance, HCM and SuccessFactors, procurement, supply chain and analytics.",
    url: "/solutions/",
    images: [{ url: "/og-image.png?v=4", width: 1200, height: 630, alt: "Ascendus" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "SAP Solutions for Enterprise | Ascendus",
    description: "SAP solutions from Ascendus: S/4HANA ERP, Business Technology Platform, CRM, finance, HCM and SuccessFactors, procurement, supply chain and analytics.",
    images: ["/og-image.png?v=4"],
  },
};

export default function Page() {
  const breadcrumbSchema = generateBreadcrumbSchema(buildBreadcrumbItems("/solutions/"));

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <PageClient />
    </>
  );
}
