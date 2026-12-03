import PageClient from "./PageClient";
import { generateBreadcrumbSchema, generateServiceSchema } from "@/lib/seo";
import { buildBreadcrumbItems } from "@/lib/breadcrumbs";

const URL = "/services/digital-transformation/technology-advisory/";
const DESCRIPTION = "Enterprise technology advisory: landscape review, target architecture, application portfolio, integration mapping and a phased roadmap leadership can fund.";

export const metadata = {
  alternates: { canonical: URL },
  description: DESCRIPTION,
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "Ascendus",
    title: "Enterprise Technology Advisory | Ascendus",
    description: DESCRIPTION,
    url: URL,
    images: [{ url: "/og-image.png?v=4", width: 1200, height: 630, alt: "Ascendus" }],
  },
  title: "Enterprise Technology Advisory",
  twitter: {
    card: "summary_large_image",
    title: "Enterprise Technology Advisory | Ascendus",
    description: DESCRIPTION,
    images: ["/og-image.png?v=4"],
  },
};

export default function Page() {
  const breadcrumbSchema = generateBreadcrumbSchema(buildBreadcrumbItems(URL));
  const serviceSchema = generateServiceSchema({ name: "Enterprise Technology Advisory", description: DESCRIPTION, url: URL });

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
