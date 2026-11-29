import PageClient from "./PageClient";
import { generateBreadcrumbSchema, generateServiceSchema } from "@/lib/seo";
import { buildBreadcrumbItems } from "@/lib/breadcrumbs";

export const metadata = {
  alternates: { canonical: "/services/digital-transformation/iot/" },
  description: "IoT solutions for smart device management, real-time analytics, predictive maintenance, automation and asset tracking, connecting operations to live insight.",
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "Ascendus",
    title: "Internet of Things (IoT) Solutions | Ascendus",
    description: "IoT solutions for smart device management, real-time analytics, predictive maintenance, automation and asset tracking, connecting operations to live insight.",
    url: "/services/digital-transformation/iot/",
    images: [{ url: "/og-image.png?v=4", width: 1200, height: 630, alt: "Ascendus" }],
  },
  title: "Internet of Things (IoT) Solutions",
  twitter: {
    card: "summary_large_image",
    title: "Internet of Things (IoT) Solutions | Ascendus",
    description: "IoT solutions for smart device management, real-time analytics, predictive maintenance, automation and asset tracking, connecting operations to live insight.",
    images: ["/og-image.png?v=4"],
  },
};

export default function Page() {
  const breadcrumbSchema = generateBreadcrumbSchema(
    buildBreadcrumbItems("/services/digital-transformation/iot/")
  );
  const serviceSchema = generateServiceSchema({
    name: "Internet of Things (IoT)",
    description: metadata.description,
    url: "/services/digital-transformation/iot/",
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
