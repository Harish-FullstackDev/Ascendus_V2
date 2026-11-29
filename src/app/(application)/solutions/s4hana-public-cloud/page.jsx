import PageClient from "./PageClient";
import { generateBreadcrumbSchema, generateServiceSchema } from "@/lib/seo";
import { buildBreadcrumbItems } from "@/lib/breadcrumbs";

export const metadata = {
  title: "SAP S/4HANA Public Cloud ERP",
  description: "SAP S/4HANA Public Cloud: agile, scalable SaaS ERP with rapid deployment, automated quarterly updates, built-in AI and analytics, and predictable pricing.",
  alternates: { canonical: "/solutions/s4hana-public-cloud/" },
  openGraph: {
    type: "website",
    siteName: "Ascendus",
    locale: "en_US",
    title: "SAP S/4HANA Public Cloud ERP | Ascendus",
    description: "SAP S/4HANA Public Cloud: agile, scalable SaaS ERP with rapid deployment, automated quarterly updates, built-in AI and analytics, and predictable pricing.",
    url: "/solutions/s4hana-public-cloud/",
    images: [{ url: "/og-image.png?v=4", width: 1200, height: 630, alt: "Ascendus" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "SAP S/4HANA Public Cloud ERP | Ascendus",
    description: "SAP S/4HANA Public Cloud: agile, scalable SaaS ERP with rapid deployment, automated quarterly updates, built-in AI and analytics, and predictable pricing.",
    images: ["/og-image.png?v=4"],
  },
};

export default function Page() {
  const breadcrumbSchema = generateBreadcrumbSchema(
    buildBreadcrumbItems("/solutions/s4hana-public-cloud/")
  );
  const serviceSchema = generateServiceSchema({
    name: metadata.title,
    description: metadata.description,
    url: "/solutions/s4hana-public-cloud/",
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
