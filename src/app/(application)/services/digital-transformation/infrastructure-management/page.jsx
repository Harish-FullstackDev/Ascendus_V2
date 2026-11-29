import ServiceComingSoon from "@/components/Services/ComingSoon/ServiceComingSoon";
import { generateBreadcrumbSchema } from "@/lib/seo";
import { buildBreadcrumbItems } from "@/lib/breadcrumbs";

// Placeholder until this page has content: kept out of the index and sitemap.
export const metadata = {
  alternates: { canonical: "/services/digital-transformation/infrastructure-management/" },
  description: "IT infrastructure management for servers, networks and cloud environments. Full details are coming soon; book a consultation with our team today.",
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "Ascendus",
    title: "IT Infrastructure Management Services | Ascendus",
    description: "IT infrastructure management for servers, networks and cloud environments. Full details are coming soon; book a consultation with our team today.",
    url: "/services/digital-transformation/infrastructure-management/",
    images: [{ url: "/og-image.png?v=4", width: 1200, height: 630, alt: "Ascendus" }],
  },
  robots: { index: false, follow: true },
  title: "IT Infrastructure Management Services",
  twitter: {
    card: "summary_large_image",
    title: "IT Infrastructure Management Services | Ascendus",
    description: "IT infrastructure management for servers, networks and cloud environments. Full details are coming soon; book a consultation with our team today.",
    images: ["/og-image.png?v=4"],
  },
};

export default function Page() {
  const breadcrumbSchema = generateBreadcrumbSchema(buildBreadcrumbItems("/services/digital-transformation/infrastructure-management/"));

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <ServiceComingSoon category="Digital Transformation & Managed Services" title="IT Infrastructure Management" />
    </>
  );
}
