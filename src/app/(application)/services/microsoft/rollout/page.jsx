import PageClient from "./PageClient";
import { generateBreadcrumbSchema, generateServiceSchema } from "@/lib/seo";
import { buildBreadcrumbItems } from "@/lib/breadcrumbs";

export const metadata = {
  alternates: { canonical: "/services/microsoft/rollout/" },
  description: "Multi-site Microsoft rollouts: phased Microsoft 365 and Azure deployment, identity and security setup, data migration and user training across locations.",
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "Ascendus",
    title: "Microsoft 365 & Azure Rollout Services | Ascendus",
    description: "Multi-site Microsoft rollouts: phased Microsoft 365 and Azure deployment, identity and security setup, data migration and user training across locations.",
    url: "/services/microsoft/rollout/",
    images: [{ url: "/og-image.png?v=4", width: 1200, height: 630, alt: "Ascendus" }],
  },
  title: "Microsoft 365 & Azure Rollout Services",
  twitter: {
    card: "summary_large_image",
    title: "Microsoft 365 & Azure Rollout Services | Ascendus",
    description: "Multi-site Microsoft rollouts: phased Microsoft 365 and Azure deployment, identity and security setup, data migration and user training across locations.",
    images: ["/og-image.png?v=4"],
  },
};

export default function Page() {
  const breadcrumbSchema = generateBreadcrumbSchema(
    buildBreadcrumbItems("/services/microsoft/rollout/")
  );
  const serviceSchema = generateServiceSchema({
    name: "Microsoft Rollout Services",
    description: metadata.description,
    url: "/services/microsoft/rollout/",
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
