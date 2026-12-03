import PageClient from "./PageClient";
import { generateBreadcrumbSchema, generateServiceSchema } from "@/lib/seo";
import { buildBreadcrumbItems } from "@/lib/breadcrumbs";

const description =
  "Security is an operating requirement. We review identity, endpoints, email, data and cloud controls across your Microsoft environment so they work together.";

export const metadata = {
  alternates: { canonical: "/services/microsoft/security/" },
  description,
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "Ascendus",
    title: "Microsoft Security Services | Ascendus",
    description,
    url: "/services/microsoft/security/",
    images: [{ url: "/og-image.png?v=4", width: 1200, height: 630, alt: "Ascendus" }],
  },
  title: "Microsoft Security Services",
  twitter: {
    card: "summary_large_image",
    title: "Microsoft Security Services | Ascendus",
    description,
    images: ["/og-image.png?v=4"],
  },
};

export default function Page() {
  const breadcrumbSchema = generateBreadcrumbSchema(buildBreadcrumbItems("/services/microsoft/security/"));
  const serviceSchema = generateServiceSchema({
    name: "Microsoft Security Services",
    description,
    url: "/services/microsoft/security/",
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
