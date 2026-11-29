import PageClient from "./PageClient";
import { generateBreadcrumbSchema, generateServiceSchema } from "@/lib/seo";
import { buildBreadcrumbItems } from "@/lib/breadcrumbs";

export const metadata = {
  alternates: { canonical: "/services/microsoft/azure/" },
  description: "Microsoft Azure services from certified cloud architects: virtual machines, storage, Azure SQL, Cosmos DB, AKS, identity, Functions and Logic Apps.",
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "Ascendus",
    title: "Microsoft Azure Services in Saudi Arabia & UAE | Ascendus",
    description: "Microsoft Azure services from certified cloud architects: virtual machines, storage, Azure SQL, Cosmos DB, AKS, identity, Functions and Logic Apps.",
    url: "/services/microsoft/azure/",
    images: [{ url: "/og-image.png?v=4", width: 1200, height: 630, alt: "Ascendus" }],
  },
  title: "Microsoft Azure Services in Saudi Arabia & UAE",
  twitter: {
    card: "summary_large_image",
    title: "Microsoft Azure Services in Saudi Arabia & UAE | Ascendus",
    description: "Microsoft Azure services from certified cloud architects: virtual machines, storage, Azure SQL, Cosmos DB, AKS, identity, Functions and Logic Apps.",
    images: ["/og-image.png?v=4"],
  },
};

export default function Page() {
  const breadcrumbSchema = generateBreadcrumbSchema(
    buildBreadcrumbItems("/services/microsoft/azure/")
  );
  const serviceSchema = generateServiceSchema({
    name: "Microsoft Azure Services",
    description: metadata.description,
    url: "/services/microsoft/azure/",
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
