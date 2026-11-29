import PageClient from "./PageClient";
import { generateBreadcrumbSchema, generateServiceSchema } from "@/lib/seo";
import { buildBreadcrumbItems } from "@/lib/breadcrumbs";

export const metadata = {
  alternates: { canonical: "/services/microsoft/google-cloud/" },
  description: "Google Cloud Platform services from certified architects: compute, storage, databases, networking, big data, machine learning, identity and security on GCP.",
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "Ascendus",
    title: "Google Cloud Platform (GCP) Services | Ascendus",
    description: "Google Cloud Platform services from certified architects: compute, storage, databases, networking, big data, machine learning, identity and security on GCP.",
    url: "/services/microsoft/google-cloud/",
    images: [{ url: "/og-image.png?v=4", width: 1200, height: 630, alt: "Ascendus" }],
  },
  title: "Google Cloud Platform (GCP) Services",
  twitter: {
    card: "summary_large_image",
    title: "Google Cloud Platform (GCP) Services | Ascendus",
    description: "Google Cloud Platform services from certified architects: compute, storage, databases, networking, big data, machine learning, identity and security on GCP.",
    images: ["/og-image.png?v=4"],
  },
};

export default function Page() {
  const breadcrumbSchema = generateBreadcrumbSchema(
    buildBreadcrumbItems("/services/microsoft/google-cloud/")
  );
  const serviceSchema = generateServiceSchema({
    name: "Google Cloud Platform (GCP)",
    description: metadata.description,
    url: "/services/microsoft/google-cloud/",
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
