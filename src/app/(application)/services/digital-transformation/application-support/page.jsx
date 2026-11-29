import ServiceComingSoon from "@/components/Services/ComingSoon/ServiceComingSoon";
import { generateBreadcrumbSchema } from "@/lib/seo";
import { buildBreadcrumbItems } from "@/lib/breadcrumbs";

// Placeholder until this page has content: kept out of the index and sitemap.
export const metadata = {
  alternates: { canonical: "/services/digital-transformation/application-support/" },
  description: "Application support services to keep business-critical enterprise applications stable and running. Full details are coming soon; book a consultation.",
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "Ascendus",
    title: "Application Support Services | Ascendus",
    description: "Application support services to keep business-critical enterprise applications stable and running. Full details are coming soon; book a consultation.",
    url: "/services/digital-transformation/application-support/",
    images: [{ url: "/og-image.png?v=4", width: 1200, height: 630, alt: "Ascendus" }],
  },
  robots: { index: false, follow: true },
  title: "Application Support Services",
  twitter: {
    card: "summary_large_image",
    title: "Application Support Services | Ascendus",
    description: "Application support services to keep business-critical enterprise applications stable and running. Full details are coming soon; book a consultation.",
    images: ["/og-image.png?v=4"],
  },
};

export default function Page() {
  const breadcrumbSchema = generateBreadcrumbSchema(buildBreadcrumbItems("/services/digital-transformation/application-support/"));

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <ServiceComingSoon category="Digital Transformation & Managed Services" title="Application Support Services" />
    </>
  );
}
