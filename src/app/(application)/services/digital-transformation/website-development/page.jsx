import PageClient from "./PageClient";
import { generateBreadcrumbSchema, generateServiceSchema } from "@/lib/seo";
import { buildBreadcrumbItems } from "@/lib/breadcrumbs";

const URL = "/services/digital-transformation/website-development/";
const DESCRIPTION = "Enterprise website development: content built around buyer questions, fast Core Web Vitals, short enquiry forms and a CMS your team publishes from safely.";

export const metadata = {
  alternates: { canonical: URL },
  description: DESCRIPTION,
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "Ascendus",
    title: "Enterprise Website Development Services | Ascendus",
    description: DESCRIPTION,
    url: URL,
    images: [{ url: "/og-image.png?v=4", width: 1200, height: 630, alt: "Ascendus" }],
  },
  title: "Enterprise Website Development Services",
  twitter: {
    card: "summary_large_image",
    title: "Enterprise Website Development Services | Ascendus",
    description: DESCRIPTION,
    images: ["/og-image.png?v=4"],
  },
};

export default function Page() {
  const breadcrumbSchema = generateBreadcrumbSchema(buildBreadcrumbItems(URL));
  const serviceSchema = generateServiceSchema({ name: "Enterprise Website Development", description: DESCRIPTION, url: URL });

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
