import PageClient from "./PageClient";
import { generateBreadcrumbSchema, generateServiceSchema } from "@/lib/seo";
import { buildBreadcrumbItems } from "@/lib/breadcrumbs";

const DESCRIPTION = "Testing should be integrated into delivery and validate business workflows, integrations and performance.";

export const metadata = {
  alternates: { canonical: "/services/digital-engineering/quality-engineering/" },
  description: DESCRIPTION,
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "Ascendus",
    title: "Software Quality Engineering & Testing | Ascendus",
    description: DESCRIPTION,
    url: "/services/digital-engineering/quality-engineering/",
    images: [{ url: "/og-image.png?v=4", width: 1200, height: 630, alt: "Ascendus" }],
  },
  title: "Software Quality Engineering & Testing",
  twitter: {
    card: "summary_large_image",
    title: "Software Quality Engineering & Testing | Ascendus",
    description: DESCRIPTION,
    images: ["/og-image.png?v=4"],
  },
};

export default function Page() {
  const breadcrumbSchema = generateBreadcrumbSchema(buildBreadcrumbItems("/services/digital-engineering/quality-engineering/"));
  const serviceSchema = generateServiceSchema({
    name: "Quality Engineering & Testing",
    description: DESCRIPTION,
    url: "/services/digital-engineering/quality-engineering/",
  });

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }} />
      <PageClient />
    </>
  );
}
