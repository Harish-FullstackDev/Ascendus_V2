import PageClient from "./PageClient";
import { generateBreadcrumbSchema, generateServiceSchema } from "@/lib/seo";
import { buildBreadcrumbItems } from "@/lib/breadcrumbs";

const description =
  "SAP BTP services that extend and integrate your SAP landscape with clean-core extensions, solving real process problems without adding core complexity.";

export const metadata = {
  alternates: { canonical: "/services/sap/btp/" },
  description,
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "Ascendus",
    title: "SAP Business Technology Platform (BTP) Services | Ascendus",
    description,
    url: "/services/sap/btp/",
    images: [{ url: "/og-image.png?v=4", width: 1200, height: 630, alt: "Ascendus" }],
  },
  title: "SAP Business Technology Platform (BTP) Services",
  twitter: {
    card: "summary_large_image",
    title: "SAP Business Technology Platform (BTP) Services | Ascendus",
    description,
    images: ["/og-image.png?v=4"],
  },
};

export default function Page() {
  const breadcrumbSchema = generateBreadcrumbSchema(buildBreadcrumbItems("/services/sap/btp/"));
  const serviceSchema = generateServiceSchema({
    name: "SAP Business Technology Platform (BTP) Services",
    description,
    url: "/services/sap/btp/",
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
