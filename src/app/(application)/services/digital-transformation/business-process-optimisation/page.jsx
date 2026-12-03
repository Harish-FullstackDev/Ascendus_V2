import PageClient from "./PageClient";
import { generateBreadcrumbSchema, generateServiceSchema } from "@/lib/seo";
import { buildBreadcrumbItems } from "@/lib/breadcrumbs";

const description = "Sustainable improvement starts by understanding how work moves across departments and where decisions are delayed.";

export const metadata = {
  alternates: { canonical: "/services/digital-transformation/business-process-optimisation/" },
  description,
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "Ascendus",
    title: "Business Process Optimisation Consulting | Ascendus",
    description,
    url: "/services/digital-transformation/business-process-optimisation/",
    images: [{ url: "/og-image.png?v=4", width: 1200, height: 630, alt: "Ascendus" }],
  },
  title: "Business Process Optimisation Consulting",
  twitter: {
    card: "summary_large_image",
    title: "Business Process Optimisation Consulting | Ascendus",
    description,
    images: ["/og-image.png?v=4"],
  },
};

export default function Page() {
  const breadcrumbSchema = generateBreadcrumbSchema(
    buildBreadcrumbItems("/services/digital-transformation/business-process-optimisation/")
  );
  const serviceSchema = generateServiceSchema({
    name: "Business Process Optimisation Consulting",
    description,
    url: "/services/digital-transformation/business-process-optimisation/",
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
