import PageClient from "./PageClient";
import { generateBreadcrumbSchema, generateServiceSchema } from "@/lib/seo";
import { buildBreadcrumbItems } from "@/lib/breadcrumbs";

export const metadata = {
  title: "SAP S/4HANA On-Premise ERP",
  description: "SAP S/4HANA On-Premise: SAP's next-generation ERP on infrastructure you control, with real-time insights, end-to-end visibility and full customisation.",
  alternates: { canonical: "/solutions/s4hana-on-premise/" },
  openGraph: {
    type: "website",
    siteName: "Ascendus",
    locale: "en_US",
    title: "SAP S/4HANA On-Premise ERP | Ascendus",
    description: "SAP S/4HANA On-Premise: SAP's next-generation ERP on infrastructure you control, with real-time insights, end-to-end visibility and full customisation.",
    url: "/solutions/s4hana-on-premise/",
    images: [{ url: "/og-image.png?v=4", width: 1200, height: 630, alt: "Ascendus" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "SAP S/4HANA On-Premise ERP | Ascendus",
    description: "SAP S/4HANA On-Premise: SAP's next-generation ERP on infrastructure you control, with real-time insights, end-to-end visibility and full customisation.",
    images: ["/og-image.png?v=4"],
  },
};

export default function Page() {
  const breadcrumbSchema = generateBreadcrumbSchema(
    buildBreadcrumbItems("/solutions/s4hana-on-premise/")
  );
  const serviceSchema = generateServiceSchema({
    name: metadata.title,
    description: metadata.description,
    url: "/solutions/s4hana-on-premise/",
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
