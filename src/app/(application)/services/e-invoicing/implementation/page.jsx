import ServiceComingSoon from "@/components/Services/ComingSoon/ServiceComingSoon";
import { generateBreadcrumbSchema } from "@/lib/seo";
import { buildBreadcrumbItems } from "@/lib/breadcrumbs";

// Placeholder until this page has content: kept out of the index and sitemap.
export const metadata = {
  alternates: { canonical: "/services/e-invoicing/implementation/" },
  description: "E-invoicing implementation for businesses facing mandates in Saudi Arabia and the UAE. Full details are coming soon; book a consultation to plan your rollout.",
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "Ascendus",
    title: "E-Invoicing Implementation Services | Ascendus",
    description: "E-invoicing implementation for businesses facing mandates in Saudi Arabia and the UAE. Full details are coming soon; book a consultation to plan your rollout.",
    url: "/services/e-invoicing/implementation/",
    images: [{ url: "/og-image.png?v=4", width: 1200, height: 630, alt: "Ascendus" }],
  },
  robots: { index: false, follow: true },
  title: "E-Invoicing Implementation Services",
  twitter: {
    card: "summary_large_image",
    title: "E-Invoicing Implementation Services | Ascendus",
    description: "E-invoicing implementation for businesses facing mandates in Saudi Arabia and the UAE. Full details are coming soon; book a consultation to plan your rollout.",
    images: ["/og-image.png?v=4"],
  },
};

export default function Page() {
  const breadcrumbSchema = generateBreadcrumbSchema(buildBreadcrumbItems("/services/e-invoicing/implementation/"));

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <ServiceComingSoon category="E-Invoicing & Tax Technology" title="E-Invoicing Implementation" />
    </>
  );
}
