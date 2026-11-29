import ServiceComingSoon from "@/components/Services/ComingSoon/ServiceComingSoon";
import { generateBreadcrumbSchema } from "@/lib/seo";
import { buildBreadcrumbItems } from "@/lib/breadcrumbs";

// Placeholder until this page has content: kept out of the index and sitemap.
export const metadata = {
  alternates: { canonical: "/services/digital-transformation/" },
  description: "Digital transformation and managed IT services from Ascendus for Saudi Arabia and the UAE. A full overview is coming soon; book a consultation today.",
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "Ascendus",
    title: "Digital Transformation & Managed Services | Ascendus",
    description: "Digital transformation and managed IT services from Ascendus for Saudi Arabia and the UAE. A full overview is coming soon; book a consultation today.",
    url: "/services/digital-transformation/",
    images: [{ url: "/og-image.png?v=4", width: 1200, height: 630, alt: "Ascendus" }],
  },
  robots: { index: false, follow: true },
  title: "Digital Transformation & Managed Services",
  twitter: {
    card: "summary_large_image",
    title: "Digital Transformation & Managed Services | Ascendus",
    description: "Digital transformation and managed IT services from Ascendus for Saudi Arabia and the UAE. A full overview is coming soon; book a consultation today.",
    images: ["/og-image.png?v=4"],
  },
};

export default function Page() {
  const breadcrumbSchema = generateBreadcrumbSchema(buildBreadcrumbItems("/services/digital-transformation/"));

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <ServiceComingSoon category="Digital Transformation & Managed Services" title="Digital Transformation" />
    </>
  );
}
