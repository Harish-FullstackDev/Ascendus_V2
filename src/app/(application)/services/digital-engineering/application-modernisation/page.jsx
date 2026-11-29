import ServiceComingSoon from "@/components/Services/ComingSoon/ServiceComingSoon";
import { generateBreadcrumbSchema } from "@/lib/seo";
import { buildBreadcrumbItems } from "@/lib/breadcrumbs";

// Placeholder until this page has content: kept out of the index and sitemap.
export const metadata = {
  alternates: { canonical: "/services/digital-engineering/application-modernisation/" },
  description: "Application modernisation for legacy enterprise systems in Saudi Arabia and the UAE. Full details are coming soon; book a consultation to review your apps.",
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "Ascendus",
    title: "Application Modernisation Services | Ascendus",
    description: "Application modernisation for legacy enterprise systems in Saudi Arabia and the UAE. Full details are coming soon; book a consultation to review your apps.",
    url: "/services/digital-engineering/application-modernisation/",
    images: [{ url: "/og-image.png?v=4", width: 1200, height: 630, alt: "Ascendus" }],
  },
  robots: { index: false, follow: true },
  title: "Application Modernisation Services",
  twitter: {
    card: "summary_large_image",
    title: "Application Modernisation Services | Ascendus",
    description: "Application modernisation for legacy enterprise systems in Saudi Arabia and the UAE. Full details are coming soon; book a consultation to review your apps.",
    images: ["/og-image.png?v=4"],
  },
};

export default function Page() {
  const breadcrumbSchema = generateBreadcrumbSchema(buildBreadcrumbItems("/services/digital-engineering/application-modernisation/"));

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <ServiceComingSoon category="Digital Engineering & Product Development" title="Application Modernisation" ctaLabel="Scope a Digital Engineering Project" />
    </>
  );
}
