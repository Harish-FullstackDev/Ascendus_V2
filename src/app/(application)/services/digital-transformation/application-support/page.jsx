import PageClient from "./PageClient";
import { generateBreadcrumbSchema, generateServiceSchema } from "@/lib/seo";
import { buildBreadcrumbItems } from "@/lib/breadcrumbs";

const description = "Business applications support finance, procurement, sales, HR and operations.";

export const metadata = {
  alternates: { canonical: "/services/digital-transformation/application-support/" },
  description,
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "Ascendus",
    title: "Enterprise Application Support Services | Ascendus",
    description,
    url: "/services/digital-transformation/application-support/",
    images: [{ url: "/og-image.png?v=4", width: 1200, height: 630, alt: "Ascendus" }],
  },
  title: "Enterprise Application Support Services",
  twitter: {
    card: "summary_large_image",
    title: "Enterprise Application Support Services | Ascendus",
    description,
    images: ["/og-image.png?v=4"],
  },
};

export default function Page() {
  const breadcrumbSchema = generateBreadcrumbSchema(
    buildBreadcrumbItems("/services/digital-transformation/application-support/")
  );
  const serviceSchema = generateServiceSchema({
    name: "Enterprise Application Support Services",
    description,
    url: "/services/digital-transformation/application-support/",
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
