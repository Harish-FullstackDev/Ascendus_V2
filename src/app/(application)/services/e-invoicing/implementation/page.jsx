import PageClient from "./PageClient";
import { generateBreadcrumbSchema, generateServiceSchema } from "@/lib/seo";
import { buildBreadcrumbItems } from "@/lib/breadcrumbs";

const description = "Implementation connects regulatory interpretation, process, data, technology and operational ownership.";

export const metadata = {
  alternates: { canonical: "/services/e-invoicing/implementation/" },
  description,
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "Ascendus",
    title: "E-Invoicing Implementation Services | Ascendus",
    description,
    url: "/services/e-invoicing/implementation/",
    images: [{ url: "/og-image.png?v=4", width: 1200, height: 630, alt: "Ascendus" }],
  },
  title: "E-Invoicing Implementation Services",
  twitter: {
    card: "summary_large_image",
    title: "E-Invoicing Implementation Services | Ascendus",
    description,
    images: ["/og-image.png?v=4"],
  },
};

export default function Page() {
  const breadcrumbSchema = generateBreadcrumbSchema(
    buildBreadcrumbItems("/services/e-invoicing/implementation/")
  );
  const serviceSchema = generateServiceSchema({
    name: "E-Invoicing Implementation Services",
    description,
    url: "/services/e-invoicing/implementation/",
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
