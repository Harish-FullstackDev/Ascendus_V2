import PageClient from "./PageClient";
import { generateBreadcrumbSchema, generateServiceSchema } from "@/lib/seo";
import { buildBreadcrumbItems } from "@/lib/breadcrumbs";

export const metadata = {
  alternates: { canonical: "/services/sap/successfactors/" },
  description: "SAP SuccessFactors services that connect employee data, recruiting, performance and development, so HR can manage the whole workforce from hire to retire.",
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "Ascendus",
    title: "SAP SuccessFactors HCM Services | Ascendus",
    description: "SAP SuccessFactors services that connect employee data, recruiting, performance and development, so HR can manage the whole workforce from hire to retire.",
    url: "/services/sap/successfactors/",
    images: [{ url: "/og-image.png?v=4", width: 1200, height: 630, alt: "Ascendus" }],
  },
  title: "SAP SuccessFactors HCM Services",
  twitter: {
    card: "summary_large_image",
    title: "SAP SuccessFactors HCM Services | Ascendus",
    description: "SAP SuccessFactors services that connect employee data, recruiting, performance and development, so HR can manage the whole workforce from hire to retire.",
    images: ["/og-image.png?v=4"],
  },
};

export default function Page() {
  const breadcrumbSchema = generateBreadcrumbSchema(
    buildBreadcrumbItems("/services/sap/successfactors/")
  );
  const serviceSchema = generateServiceSchema({
    name: "SAP SuccessFactors",
    description: metadata.description,
    url: "/services/sap/successfactors/",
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
