import PageClient from "./PageClient";
import { generateBreadcrumbSchema, generateServiceSchema } from "@/lib/seo";
import { buildBreadcrumbItems } from "@/lib/breadcrumbs";

export const metadata = {
  alternates: { canonical: "/services/microsoft/application-management/" },
  description: "Microsoft application management services that monitor, maintain and optimise your business applications for reliability, run by certified specialists.",
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "Ascendus",
    title: "Microsoft Application Management Services | Ascendus",
    description: "Microsoft application management services that monitor, maintain and optimise your business applications for reliability, run by certified specialists.",
    url: "/services/microsoft/application-management/",
    images: [{ url: "/og-image.png?v=4", width: 1200, height: 630, alt: "Ascendus" }],
  },
  title: "Microsoft Application Management Services",
  twitter: {
    card: "summary_large_image",
    title: "Microsoft Application Management Services | Ascendus",
    description: "Microsoft application management services that monitor, maintain and optimise your business applications for reliability, run by certified specialists.",
    images: ["/og-image.png?v=4"],
  },
};

export default function Page() {
  const breadcrumbSchema = generateBreadcrumbSchema(
    buildBreadcrumbItems("/services/microsoft/application-management/")
  );
  const serviceSchema = generateServiceSchema({
    name: "Microsoft Application Management Services",
    description: metadata.description,
    url: "/services/microsoft/application-management/",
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
