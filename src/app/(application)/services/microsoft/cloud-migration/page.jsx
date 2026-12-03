import PageClient from "./PageClient";
import { generateBreadcrumbSchema, generateServiceSchema } from "@/lib/seo";
import { buildBreadcrumbItems } from "@/lib/breadcrumbs";

export const metadata = {
  alternates: { canonical: "/services/microsoft/cloud-migration/" },
  description: "Migration is not complete when workloads move. Security, performance, cost, backup, monitoring and ownership matter after transition.",
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "Ascendus",
    title: "Cloud Migration & Management Services | Ascendus",
    description: "Migration is not complete when workloads move. Security, performance, cost, backup, monitoring and ownership matter after transition.",
    url: "/services/microsoft/cloud-migration/",
    images: [{ url: "/og-image.png?v=4", width: 1200, height: 630, alt: "Ascendus" }],
  },
  title: "Cloud Migration & Management Services",
  twitter: {
    card: "summary_large_image",
    title: "Cloud Migration & Management Services | Ascendus",
    description: "Migration is not complete when workloads move. Security, performance, cost, backup, monitoring and ownership matter after transition.",
    images: ["/og-image.png?v=4"],
  },
};

export default function Page() {
  const breadcrumbSchema = generateBreadcrumbSchema(
    buildBreadcrumbItems("/services/microsoft/cloud-migration/")
  );
  const serviceSchema = generateServiceSchema({
    name: "Cloud Migration & Management Services",
    description: metadata.description,
    url: "/services/microsoft/cloud-migration/",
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
