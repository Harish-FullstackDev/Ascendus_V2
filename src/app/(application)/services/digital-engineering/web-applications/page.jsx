import PageClient from "./PageClient";
import { generateBreadcrumbSchema, generateServiceSchema } from "@/lib/seo";
import { buildBreadcrumbItems } from "@/lib/breadcrumbs";

export const metadata = {
  alternates: { canonical: "/services/digital-engineering/web-applications/" },
  description: "Full-stack web application development: modern front-end interfaces on robust, scalable back-end systems, built for performance and a strong user experience.",
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "Ascendus",
    title: "Full-Stack Web Application Development | Ascendus",
    description: "Full-stack web application development: modern front-end interfaces on robust, scalable back-end systems, built for performance and a strong user experience.",
    url: "/services/digital-engineering/web-applications/",
    images: [{ url: "/og-image.png?v=4", width: 1200, height: 630, alt: "Ascendus" }],
  },
  title: "Full-Stack Web Application Development",
  twitter: {
    card: "summary_large_image",
    title: "Full-Stack Web Application Development | Ascendus",
    description: "Full-stack web application development: modern front-end interfaces on robust, scalable back-end systems, built for performance and a strong user experience.",
    images: ["/og-image.png?v=4"],
  },
};

export default function Page() {
  const breadcrumbSchema = generateBreadcrumbSchema(
    buildBreadcrumbItems("/services/digital-engineering/web-applications/")
  );
  const serviceSchema = generateServiceSchema({
    name: "Full-Stack Web Application Development",
    description: metadata.description,
    url: "/services/digital-engineering/web-applications/",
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
