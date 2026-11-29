import ServiceComingSoon from "@/components/Services/ComingSoon/ServiceComingSoon";
import { generateBreadcrumbSchema } from "@/lib/seo";
import { buildBreadcrumbItems } from "@/lib/breadcrumbs";

// Placeholder until this page has content: kept out of the index and sitemap.
export const metadata = {
  alternates: { canonical: "/services/e-invoicing/uae/" },
  description: "UAE e-invoicing solutions to help businesses prepare for the UAE e-invoicing mandate. Full details are coming soon; start a readiness review with us.",
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "Ascendus",
    title: "UAE E-Invoicing Solutions & Readiness | Ascendus",
    description: "UAE e-invoicing solutions to help businesses prepare for the UAE e-invoicing mandate. Full details are coming soon; start a readiness review with us.",
    url: "/services/e-invoicing/uae/",
    images: [{ url: "/og-image.png?v=4", width: 1200, height: 630, alt: "Ascendus" }],
  },
  robots: { index: false, follow: true },
  title: "UAE E-Invoicing Solutions & Readiness",
  twitter: {
    card: "summary_large_image",
    title: "UAE E-Invoicing Solutions & Readiness | Ascendus",
    description: "UAE e-invoicing solutions to help businesses prepare for the UAE e-invoicing mandate. Full details are coming soon; start a readiness review with us.",
    images: ["/og-image.png?v=4"],
  },
};

export default function Page() {
  const breadcrumbSchema = generateBreadcrumbSchema(buildBreadcrumbItems("/services/e-invoicing/uae/"));

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <ServiceComingSoon category="E-Invoicing & Tax Technology" title="UAE E-Invoicing" ctaLabel="Start Your UAE E-Invoicing Readiness Review" />
    </>
  );
}
