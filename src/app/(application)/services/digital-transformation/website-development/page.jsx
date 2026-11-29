import ServiceComingSoon from "@/components/Services/ComingSoon/ServiceComingSoon";
import { generateBreadcrumbSchema } from "@/lib/seo";
import { buildBreadcrumbItems } from "@/lib/breadcrumbs";

// Placeholder until this page has content: kept out of the index and sitemap.
export const metadata = {
  alternates: { canonical: "/services/digital-transformation/website-development/" },
  description: "Enterprise website development for corporate and multi-site web presences. Full details are coming soon; book a consultation to plan your website.",
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "Ascendus",
    title: "Enterprise Website Development Services | Ascendus",
    description: "Enterprise website development for corporate and multi-site web presences. Full details are coming soon; book a consultation to plan your website.",
    url: "/services/digital-transformation/website-development/",
    images: [{ url: "/og-image.png?v=4", width: 1200, height: 630, alt: "Ascendus" }],
  },
  robots: { index: false, follow: true },
  title: "Enterprise Website Development Services",
  twitter: {
    card: "summary_large_image",
    title: "Enterprise Website Development Services | Ascendus",
    description: "Enterprise website development for corporate and multi-site web presences. Full details are coming soon; book a consultation to plan your website.",
    images: ["/og-image.png?v=4"],
  },
};

export default function Page() {
  const breadcrumbSchema = generateBreadcrumbSchema(buildBreadcrumbItems("/services/digital-transformation/website-development/"));

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <ServiceComingSoon category="Digital Transformation & Managed Services" title="Enterprise Website Development" />
    </>
  );
}
