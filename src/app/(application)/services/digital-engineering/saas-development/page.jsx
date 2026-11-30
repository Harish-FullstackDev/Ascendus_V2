import PageClient from "./PageClient";
import { generateBreadcrumbSchema, generateServiceSchema } from "@/lib/seo";
import { buildBreadcrumbItems } from "@/lib/breadcrumbs";

const description =
  "SaaS product development: architecture, user and tenant management, security, analytics and continuous releases, from first MVP to a scaled product.";

export const metadata = {
  alternates: { canonical: "/services/digital-engineering/saas-development/" },
  description,
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "Ascendus",
    title: "SaaS Product Development Services | Ascendus",
    description,
    url: "/services/digital-engineering/saas-development/",
    images: [{ url: "/og-image.png?v=4", width: 1200, height: 630, alt: "Ascendus" }],
  },
  title: "SaaS Product Development Services",
  twitter: {
    card: "summary_large_image",
    title: "SaaS Product Development Services | Ascendus",
    description,
    images: ["/og-image.png?v=4"],
  },
};

export default function Page() {
  const breadcrumbSchema = generateBreadcrumbSchema(buildBreadcrumbItems("/services/digital-engineering/saas-development/"));
  const serviceSchema = generateServiceSchema({
    name: "SaaS Product Development",
    description,
    url: "/services/digital-engineering/saas-development/",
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
