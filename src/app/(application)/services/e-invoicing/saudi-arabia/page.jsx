import ServiceComingSoon from "@/components/Services/ComingSoon/ServiceComingSoon";
import { generateBreadcrumbSchema } from "@/lib/seo";
import { buildBreadcrumbItems } from "@/lib/breadcrumbs";

// Placeholder until this page has content: kept out of the index and sitemap.
export const metadata = {
  alternates: { canonical: "/services/e-invoicing/saudi-arabia/" },
  description: "ZATCA e-invoicing solutions and integration for businesses in Saudi Arabia. Full details are coming soon; book a consultation to review your readiness.",
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "Ascendus",
    title: "ZATCA E-Invoicing Solutions in Saudi Arabia | Ascendus",
    description: "ZATCA e-invoicing solutions and integration for businesses in Saudi Arabia. Full details are coming soon; book a consultation to review your readiness.",
    url: "/services/e-invoicing/saudi-arabia/",
    images: [{ url: "/og-image.png?v=4", width: 1200, height: 630, alt: "Ascendus" }],
  },
  robots: { index: false, follow: true },
  title: "ZATCA E-Invoicing Solutions in Saudi Arabia",
  twitter: {
    card: "summary_large_image",
    title: "ZATCA E-Invoicing Solutions in Saudi Arabia | Ascendus",
    description: "ZATCA e-invoicing solutions and integration for businesses in Saudi Arabia. Full details are coming soon; book a consultation to review your readiness.",
    images: ["/og-image.png?v=4"],
  },
};

export default function Page() {
  const breadcrumbSchema = generateBreadcrumbSchema(buildBreadcrumbItems("/services/e-invoicing/saudi-arabia/"));

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <ServiceComingSoon category="E-Invoicing & Tax Technology" title="Saudi Arabia – ZATCA E-Invoicing" ctaLabel="Discuss Your ZATCA Readiness" />
    </>
  );
}
