import ServiceComingSoon from "@/components/Services/ComingSoon/ServiceComingSoon";
import { generateBreadcrumbSchema } from "@/lib/seo";
import { buildBreadcrumbItems } from "@/lib/breadcrumbs";

// Placeholder until this page has content: kept out of the index and sitemap.
export const metadata = {
  alternates: { canonical: "/services/digital-engineering/mobile-applications/" },
  description: "Mobile application development for enterprises and growing businesses. Full details are coming soon; book a consultation to plan your next app.",
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "Ascendus",
    title: "Mobile App Development Services | Ascendus",
    description: "Mobile application development for enterprises and growing businesses. Full details are coming soon; book a consultation to plan your next app.",
    url: "/services/digital-engineering/mobile-applications/",
    images: [{ url: "/og-image.png?v=4", width: 1200, height: 630, alt: "Ascendus" }],
  },
  robots: { index: false, follow: true },
  title: "Mobile App Development Services",
  twitter: {
    card: "summary_large_image",
    title: "Mobile App Development Services | Ascendus",
    description: "Mobile application development for enterprises and growing businesses. Full details are coming soon; book a consultation to plan your next app.",
    images: ["/og-image.png?v=4"],
  },
};

export default function Page() {
  const breadcrumbSchema = generateBreadcrumbSchema(buildBreadcrumbItems("/services/digital-engineering/mobile-applications/"));

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <ServiceComingSoon category="Digital Engineering & Product Development" title="Mobile Application Development" ctaLabel="Scope a Digital Engineering Project" />
    </>
  );
}
