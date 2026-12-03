import PageClient from "./PageClient";
import { generateBreadcrumbSchema, generateServiceSchema } from "@/lib/seo";
import { buildBreadcrumbItems } from "@/lib/breadcrumbs";

const description = "E-invoicing operations need ongoing attention as processes, interfaces and specifications evolve.";

export const metadata = {
  alternates: { canonical: "/services/e-invoicing/support-maintenance/" },
  description,
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "Ascendus",
    title: "E-Invoicing Integration Support & Maintenance | Ascendus",
    description,
    url: "/services/e-invoicing/support-maintenance/",
    images: [{ url: "/og-image.png?v=4", width: 1200, height: 630, alt: "Ascendus" }],
  },
  title: "E-Invoicing Integration Support & Maintenance",
  twitter: {
    card: "summary_large_image",
    title: "E-Invoicing Integration Support & Maintenance | Ascendus",
    description,
    images: ["/og-image.png?v=4"],
  },
};

export default function Page() {
  const breadcrumbSchema = generateBreadcrumbSchema(
    buildBreadcrumbItems("/services/e-invoicing/support-maintenance/")
  );
  const serviceSchema = generateServiceSchema({
    name: "E-Invoicing Integration Support & Maintenance",
    description,
    url: "/services/e-invoicing/support-maintenance/",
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
