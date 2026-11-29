import PageClient from "./PageClient";
import { generateBreadcrumbSchema, generateServiceSchema } from "@/lib/seo";
import { buildBreadcrumbItems } from "@/lib/breadcrumbs";

export const metadata = {
  title: "SAP Supply Chain Management",
  description: "SAP Supply Chain Management: an integrated supply chain solution with planning, logistics, manufacturing and warehouse capabilities and optimisation tools.",
  alternates: { canonical: "/solutions/supply-chain-management/" },
  openGraph: {
    type: "website",
    siteName: "Ascendus",
    locale: "en_US",
    title: "SAP Supply Chain Management | Ascendus",
    description: "SAP Supply Chain Management: an integrated supply chain solution with planning, logistics, manufacturing and warehouse capabilities and optimisation tools.",
    url: "/solutions/supply-chain-management/",
    images: [{ url: "/og-image.png?v=4", width: 1200, height: 630, alt: "Ascendus" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "SAP Supply Chain Management | Ascendus",
    description: "SAP Supply Chain Management: an integrated supply chain solution with planning, logistics, manufacturing and warehouse capabilities and optimisation tools.",
    images: ["/og-image.png?v=4"],
  },
};

export default function Page() {
  const breadcrumbSchema = generateBreadcrumbSchema(
    buildBreadcrumbItems("/solutions/supply-chain-management/")
  );
  const serviceSchema = generateServiceSchema({
    name: metadata.title,
    description: metadata.description,
    url: "/solutions/supply-chain-management/",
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
