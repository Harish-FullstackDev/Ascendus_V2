import PageClient from "./PageClient";
import { generateBreadcrumbSchema, generateServiceSchema } from "@/lib/seo";
import { buildBreadcrumbItems } from "@/lib/breadcrumbs";

const DESCRIPTION = "Modern business platforms depend on secure and well-governed interfaces.";

export const metadata = {
  alternates: { canonical: "/services/digital-engineering/api-integration/" },
  description: DESCRIPTION,
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "Ascendus",
    title: "API Development & Integration Services | Ascendus",
    description: DESCRIPTION,
    url: "/services/digital-engineering/api-integration/",
    images: [{ url: "/og-image.png?v=4", width: 1200, height: 630, alt: "Ascendus" }],
  },
  title: "API Development & Integration Services",
  twitter: {
    card: "summary_large_image",
    title: "API Development & Integration Services | Ascendus",
    description: DESCRIPTION,
    images: ["/og-image.png?v=4"],
  },
};

export default function Page() {
  const breadcrumbSchema = generateBreadcrumbSchema(buildBreadcrumbItems("/services/digital-engineering/api-integration/"));
  const serviceSchema = generateServiceSchema({ name: "API Development & Integration", description: DESCRIPTION, url: "/services/digital-engineering/api-integration/" });

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }} />
      <PageClient />
    </>
  );
}
