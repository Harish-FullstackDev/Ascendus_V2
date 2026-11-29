import PageClient from "./PageClient";
import { generateBreadcrumbSchema, generateServiceSchema } from "@/lib/seo";
import { buildBreadcrumbItems } from "@/lib/breadcrumbs";

export const metadata = {
  alternates: { canonical: "/services/digital-engineering/custom-software/" },
  description: "Custom software development for enterprises in Saudi Arabia and the UAE: bespoke business applications, web and mobile apps, integration and ongoing support.",
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "Ascendus",
    title: "Custom Software Development Services | Ascendus",
    description: "Custom software development for enterprises in Saudi Arabia and the UAE: bespoke business applications, web and mobile apps, integration and ongoing support.",
    url: "/services/digital-engineering/custom-software/",
    images: [{ url: "/og-image.png?v=4", width: 1200, height: 630, alt: "Ascendus" }],
  },
  title: "Custom Software Development Services",
  twitter: {
    card: "summary_large_image",
    title: "Custom Software Development Services | Ascendus",
    description: "Custom software development for enterprises in Saudi Arabia and the UAE: bespoke business applications, web and mobile apps, integration and ongoing support.",
    images: ["/og-image.png?v=4"],
  },
};

export default function Page() {
  const breadcrumbSchema = generateBreadcrumbSchema(
    buildBreadcrumbItems("/services/digital-engineering/custom-software/")
  );
  const serviceSchema = generateServiceSchema({
    name: "Custom Software Development",
    description: metadata.description,
    url: "/services/digital-engineering/custom-software/",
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
