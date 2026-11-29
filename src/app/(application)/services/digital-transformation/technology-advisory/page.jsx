import ServiceComingSoon from "@/components/Services/ComingSoon/ServiceComingSoon";
import { generateBreadcrumbSchema } from "@/lib/seo";
import { buildBreadcrumbItems } from "@/lib/breadcrumbs";

// Placeholder until this page has content: kept out of the index and sitemap.
export const metadata = {
  alternates: { canonical: "/services/digital-transformation/technology-advisory/" },
  description: "Enterprise technology advisory to shape IT strategy, roadmaps and investment decisions. Full details are coming soon; book a consultation with our advisors.",
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "Ascendus",
    title: "Enterprise Technology Advisory & IT Strategy | Ascendus",
    description: "Enterprise technology advisory to shape IT strategy, roadmaps and investment decisions. Full details are coming soon; book a consultation with our advisors.",
    url: "/services/digital-transformation/technology-advisory/",
    images: [{ url: "/og-image.png?v=4", width: 1200, height: 630, alt: "Ascendus" }],
  },
  robots: { index: false, follow: true },
  title: "Enterprise Technology Advisory & IT Strategy",
  twitter: {
    card: "summary_large_image",
    title: "Enterprise Technology Advisory & IT Strategy | Ascendus",
    description: "Enterprise technology advisory to shape IT strategy, roadmaps and investment decisions. Full details are coming soon; book a consultation with our advisors.",
    images: ["/og-image.png?v=4"],
  },
};

export default function Page() {
  const breadcrumbSchema = generateBreadcrumbSchema(buildBreadcrumbItems("/services/digital-transformation/technology-advisory/"));

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <ServiceComingSoon category="Digital Transformation & Managed Services" title="Enterprise Technology Advisory" />
    </>
  );
}
