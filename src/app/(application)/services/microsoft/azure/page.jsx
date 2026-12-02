import PageClient from "./PageClient";
import { generateBreadcrumbSchema, generateServiceSchema } from "@/lib/seo";
import { buildBreadcrumbItems } from "@/lib/breadcrumbs";

export const metadata = {
  alternates: { canonical: "/services/microsoft/azure/" },
  description: "Cloud adoption should be driven by workload needs, security, resilience, cost and operating readiness. Azure readiness, migration and governance.",
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "Ascendus",
    title: "Microsoft Azure Cloud Services | Ascendus",
    description: "Cloud adoption should be driven by workload needs, security, resilience, cost and operating readiness. Azure readiness, migration and governance.",
    url: "/services/microsoft/azure/",
    images: [{ url: "/og-image.png?v=4", width: 1200, height: 630, alt: "Ascendus" }],
  },
  title: "Microsoft Azure Cloud Services",
  twitter: {
    card: "summary_large_image",
    title: "Microsoft Azure Cloud Services | Ascendus",
    description: "Cloud adoption should be driven by workload needs, security, resilience, cost and operating readiness. Azure readiness, migration and governance.",
    images: ["/og-image.png?v=4"],
  },
};

export default function Page() {
  const breadcrumbSchema = generateBreadcrumbSchema(
    buildBreadcrumbItems("/services/microsoft/azure/")
  );
  const serviceSchema = generateServiceSchema({
    name: "Microsoft Azure Cloud Services",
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
