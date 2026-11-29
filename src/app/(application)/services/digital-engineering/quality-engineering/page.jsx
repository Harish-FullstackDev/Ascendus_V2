import ServiceComingSoon from "@/components/Services/ComingSoon/ServiceComingSoon";
import { generateBreadcrumbSchema } from "@/lib/seo";
import { buildBreadcrumbItems } from "@/lib/breadcrumbs";

// Placeholder until this page has content: kept out of the index and sitemap.
export const metadata = {
  alternates: { canonical: "/services/digital-engineering/quality-engineering/" },
  description: "Quality engineering and software testing services for enterprise applications. Full details are coming soon; book a consultation about your QA needs.",
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "Ascendus",
    title: "Quality Engineering & Software Testing | Ascendus",
    description: "Quality engineering and software testing services for enterprise applications. Full details are coming soon; book a consultation about your QA needs.",
    url: "/services/digital-engineering/quality-engineering/",
    images: [{ url: "/og-image.png?v=4", width: 1200, height: 630, alt: "Ascendus" }],
  },
  robots: { index: false, follow: true },
  title: "Quality Engineering & Software Testing",
  twitter: {
    card: "summary_large_image",
    title: "Quality Engineering & Software Testing | Ascendus",
    description: "Quality engineering and software testing services for enterprise applications. Full details are coming soon; book a consultation about your QA needs.",
    images: ["/og-image.png?v=4"],
  },
};

export default function Page() {
  const breadcrumbSchema = generateBreadcrumbSchema(buildBreadcrumbItems("/services/digital-engineering/quality-engineering/"));

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <ServiceComingSoon category="Digital Engineering & Product Development" title="Quality Engineering & Testing" ctaLabel="Scope a Digital Engineering Project" />
    </>
  );
}
