import ServiceComingSoon from "@/components/Services/ComingSoon/ServiceComingSoon";
import { generateBreadcrumbSchema } from "@/lib/seo";
import { buildBreadcrumbItems } from "@/lib/breadcrumbs";

// Placeholder until this page has content: kept out of the index and sitemap.
export const metadata = {
  alternates: { canonical: "/services/digital-transformation/managed-it-services/" },
  description: "Managed IT services for enterprises in Saudi Arabia and the UAE. Full details are coming soon; book a consultation to discuss your IT operations.",
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "Ascendus",
    title: "Managed IT Services in Saudi Arabia & UAE | Ascendus",
    description: "Managed IT services for enterprises in Saudi Arabia and the UAE. Full details are coming soon; book a consultation to discuss your IT operations.",
    url: "/services/digital-transformation/managed-it-services/",
    images: [{ url: "/og-image.png?v=4", width: 1200, height: 630, alt: "Ascendus" }],
  },
  robots: { index: false, follow: true },
  title: "Managed IT Services in Saudi Arabia & UAE",
  twitter: {
    card: "summary_large_image",
    title: "Managed IT Services in Saudi Arabia & UAE | Ascendus",
    description: "Managed IT services for enterprises in Saudi Arabia and the UAE. Full details are coming soon; book a consultation to discuss your IT operations.",
    images: ["/og-image.png?v=4"],
  },
};

export default function Page() {
  const breadcrumbSchema = generateBreadcrumbSchema(buildBreadcrumbItems("/services/digital-transformation/managed-it-services/"));

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <ServiceComingSoon category="Digital Transformation & Managed Services" title="Managed IT Services" />
    </>
  );
}
