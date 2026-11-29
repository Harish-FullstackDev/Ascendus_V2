import ServiceComingSoon from "@/components/Services/ComingSoon/ServiceComingSoon";
import { generateBreadcrumbSchema } from "@/lib/seo";
import { buildBreadcrumbItems } from "@/lib/breadcrumbs";

// Placeholder until this page has content: kept out of the index and sitemap.
export const metadata = {
  alternates: { canonical: "/services/digital-engineering/enterprise-applications/" },
  description: "Enterprise application development for organisations in Saudi Arabia and the UAE. Full details are coming soon; book a consultation to scope your project.",
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "Ascendus",
    title: "Enterprise Application Development | Ascendus",
    description: "Enterprise application development for organisations in Saudi Arabia and the UAE. Full details are coming soon; book a consultation to scope your project.",
    url: "/services/digital-engineering/enterprise-applications/",
    images: [{ url: "/og-image.png?v=4", width: 1200, height: 630, alt: "Ascendus" }],
  },
  robots: { index: false, follow: true },
  title: "Enterprise Application Development",
  twitter: {
    card: "summary_large_image",
    title: "Enterprise Application Development | Ascendus",
    description: "Enterprise application development for organisations in Saudi Arabia and the UAE. Full details are coming soon; book a consultation to scope your project.",
    images: ["/og-image.png?v=4"],
  },
};

export default function Page() {
  const breadcrumbSchema = generateBreadcrumbSchema(buildBreadcrumbItems("/services/digital-engineering/enterprise-applications/"));

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <ServiceComingSoon category="Digital Engineering & Product Development" title="Enterprise Application Development" ctaLabel="Scope a Digital Engineering Project" />
    </>
  );
}
