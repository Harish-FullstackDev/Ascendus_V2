import PageClient from "./PageClient";
import { generateBreadcrumbSchema, generateServiceSchema } from "@/lib/seo";
import { buildBreadcrumbItems } from "@/lib/breadcrumbs";

export const metadata = {
  alternates: { canonical: "/services/sap/ariba/" },
  description: "SAP Ariba services that simplify procurement, strengthen supplier collaboration and give real-time spend insight for smarter, data-driven purchasing decisions.",
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "Ascendus",
    title: "SAP Ariba Procurement Services | Ascendus",
    description: "SAP Ariba services that simplify procurement, strengthen supplier collaboration and give real-time spend insight for smarter, data-driven purchasing decisions.",
    url: "/services/sap/ariba/",
    images: [{ url: "/og-image.png?v=4", width: 1200, height: 630, alt: "Ascendus" }],
  },
  title: "SAP Ariba Procurement Services",
  twitter: {
    card: "summary_large_image",
    title: "SAP Ariba Procurement Services | Ascendus",
    description: "SAP Ariba services that simplify procurement, strengthen supplier collaboration and give real-time spend insight for smarter, data-driven purchasing decisions.",
    images: ["/og-image.png?v=4"],
  },
};

export default function Page() {
  const breadcrumbSchema = generateBreadcrumbSchema(
    buildBreadcrumbItems("/services/sap/ariba/")
  );
  const serviceSchema = generateServiceSchema({
    name: "SAP Ariba",
    description: metadata.description,
    url: "/services/sap/ariba/",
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
