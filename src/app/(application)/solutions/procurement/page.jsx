import PageClient from "./PageClient";
import { generateBreadcrumbSchema, generateServiceSchema } from "@/lib/seo";
import { buildBreadcrumbItems } from "@/lib/breadcrumbs";

export const metadata = {
  title: "SAP Procurement & Spend Management",
  description: "SAP procurement and spend management: strategic sourcing, streamlined purchasing processes and contract lifecycle management for full spend visibility.",
  alternates: { canonical: "/solutions/procurement/" },
  openGraph: {
    type: "website",
    siteName: "Ascendus",
    locale: "en_US",
    title: "SAP Procurement & Spend Management | Ascendus",
    description: "SAP procurement and spend management: strategic sourcing, streamlined purchasing processes and contract lifecycle management for full spend visibility.",
    url: "/solutions/procurement/",
    images: [{ url: "/og-image.png?v=4", width: 1200, height: 630, alt: "Ascendus" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "SAP Procurement & Spend Management | Ascendus",
    description: "SAP procurement and spend management: strategic sourcing, streamlined purchasing processes and contract lifecycle management for full spend visibility.",
    images: ["/og-image.png?v=4"],
  },
};

export default function Page() {
  const breadcrumbSchema = generateBreadcrumbSchema(
    buildBreadcrumbItems("/solutions/procurement/")
  );
  const serviceSchema = generateServiceSchema({
    name: metadata.title,
    description: metadata.description,
    url: "/solutions/procurement/",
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
