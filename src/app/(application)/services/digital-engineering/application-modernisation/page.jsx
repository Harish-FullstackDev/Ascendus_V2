import PageClient from "./PageClient";
import { generateBreadcrumbSchema, generateServiceSchema } from "@/lib/seo";
import { buildBreadcrumbItems } from "@/lib/breadcrumbs";

const DESCRIPTION = "Legacy applications may be costly to maintain, difficult to integrate and slow to change.";

export const metadata = {
  alternates: { canonical: "/services/digital-engineering/application-modernisation/" },
  description: DESCRIPTION,
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "Ascendus",
    title: "Application Modernisation Services | Ascendus",
    description: DESCRIPTION,
    url: "/services/digital-engineering/application-modernisation/",
    images: [{ url: "/og-image.png?v=4", width: 1200, height: 630, alt: "Ascendus" }],
  },
  title: "Application Modernisation Services",
  twitter: {
    card: "summary_large_image",
    title: "Application Modernisation Services | Ascendus",
    description: DESCRIPTION,
    images: ["/og-image.png?v=4"],
  },
};

export default function Page() {
  const breadcrumbSchema = generateBreadcrumbSchema(buildBreadcrumbItems("/services/digital-engineering/application-modernisation/"));
  const serviceSchema = generateServiceSchema({ name: "Application Modernisation", description: DESCRIPTION, url: "/services/digital-engineering/application-modernisation/" });

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }} />
      <PageClient />
    </>
  );
}
