import PageClient from "./PageClient";
import { generateBreadcrumbSchema, generateServiceSchema } from "@/lib/seo";
import { buildBreadcrumbItems } from "@/lib/breadcrumbs";

export const metadata = {
  title: "SAP BTP Consulting & Services",
  description: "SAP Business Technology Platform (BTP): one foundation to develop, integrate and manage cloud business applications, with built-in analytics, AI and security.",
  alternates: { canonical: "/solutions/business-technology-platform/" },
  openGraph: {
    type: "website",
    siteName: "Ascendus",
    locale: "en_US",
    title: "SAP BTP Consulting & Services | Ascendus",
    description: "SAP Business Technology Platform (BTP): one foundation to develop, integrate and manage cloud business applications, with built-in analytics, AI and security.",
    url: "/solutions/business-technology-platform/",
    images: [{ url: "/og-image.png?v=4", width: 1200, height: 630, alt: "Ascendus" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "SAP BTP Consulting & Services | Ascendus",
    description: "SAP Business Technology Platform (BTP): one foundation to develop, integrate and manage cloud business applications, with built-in analytics, AI and security.",
    images: ["/og-image.png?v=4"],
  },
};

export default function Page() {
  const breadcrumbSchema = generateBreadcrumbSchema(
    buildBreadcrumbItems("/solutions/business-technology-platform/")
  );
  const serviceSchema = generateServiceSchema({
    name: metadata.title,
    description: metadata.description,
    url: "/solutions/business-technology-platform/",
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
