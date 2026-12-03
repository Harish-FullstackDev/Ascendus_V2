import PageClient from "./PageClient";
import { generateBreadcrumbSchema, generateServiceSchema } from "@/lib/seo";
import { buildBreadcrumbItems } from "@/lib/breadcrumbs";

const URL = "/services/digital-transformation/infrastructure-management/";
const DESCRIPTION = "IT infrastructure management for networks, servers, cloud and backup: single points of failure found, ageing assets tracked, restores tested and ownership agreed.";

export const metadata = {
  alternates: { canonical: URL },
  description: DESCRIPTION,
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "Ascendus",
    title: "IT Infrastructure Management Services | Ascendus",
    description: DESCRIPTION,
    url: URL,
    images: [{ url: "/og-image.png?v=4", width: 1200, height: 630, alt: "Ascendus" }],
  },
  title: "IT Infrastructure Management Services",
  twitter: {
    card: "summary_large_image",
    title: "IT Infrastructure Management Services | Ascendus",
    description: DESCRIPTION,
    images: ["/og-image.png?v=4"],
  },
};

export default function Page() {
  const breadcrumbSchema = generateBreadcrumbSchema(buildBreadcrumbItems(URL));
  const serviceSchema = generateServiceSchema({ name: "IT Infrastructure Management", description: DESCRIPTION, url: URL });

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
