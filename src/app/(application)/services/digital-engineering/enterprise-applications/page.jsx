import PageClient from "./PageClient";
import { generateBreadcrumbSchema, generateServiceSchema } from "@/lib/seo";
import { buildBreadcrumbItems } from "@/lib/breadcrumbs";

const DESCRIPTION = "Enterprise applications must fit systems, user roles, security and business processes.";

export const metadata = {
  alternates: { canonical: "/services/digital-engineering/enterprise-applications/" },
  description: DESCRIPTION,
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "Ascendus",
    title: "Enterprise Application Development | Ascendus",
    description: DESCRIPTION,
    url: "/services/digital-engineering/enterprise-applications/",
    images: [{ url: "/og-image.png?v=4", width: 1200, height: 630, alt: "Ascendus" }],
  },
  title: "Enterprise Application Development",
  twitter: {
    card: "summary_large_image",
    title: "Enterprise Application Development | Ascendus",
    description: DESCRIPTION,
    images: ["/og-image.png?v=4"],
  },
};

export default function Page() {
  const breadcrumbSchema = generateBreadcrumbSchema(buildBreadcrumbItems("/services/digital-engineering/enterprise-applications/"));
  const serviceSchema = generateServiceSchema({
    name: "Enterprise Application Development",
    description: DESCRIPTION,
    url: "/services/digital-engineering/enterprise-applications/",
  });

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }} />
      <PageClient />
    </>
  );
}
