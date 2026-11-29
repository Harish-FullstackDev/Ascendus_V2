import ServiceComingSoon from "@/components/Services/ComingSoon/ServiceComingSoon";
import { generateBreadcrumbSchema } from "@/lib/seo";
import { buildBreadcrumbItems } from "@/lib/breadcrumbs";

// Placeholder until this page has content: kept out of the index and sitemap.
export const metadata = {
  alternates: { canonical: "/services/digital-engineering/product-engineering/" },
  description: "Product engineering services to take digital products from concept to launch and beyond. Full details are coming soon; book a consultation with our engineers.",
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "Ascendus",
    title: "Product Engineering Services | Ascendus",
    description: "Product engineering services to take digital products from concept to launch and beyond. Full details are coming soon; book a consultation with our engineers.",
    url: "/services/digital-engineering/product-engineering/",
    images: [{ url: "/og-image.png?v=4", width: 1200, height: 630, alt: "Ascendus" }],
  },
  robots: { index: false, follow: true },
  title: "Product Engineering Services",
  twitter: {
    card: "summary_large_image",
    title: "Product Engineering Services | Ascendus",
    description: "Product engineering services to take digital products from concept to launch and beyond. Full details are coming soon; book a consultation with our engineers.",
    images: ["/og-image.png?v=4"],
  },
};

export default function Page() {
  const breadcrumbSchema = generateBreadcrumbSchema(buildBreadcrumbItems("/services/digital-engineering/product-engineering/"));

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <ServiceComingSoon category="Digital Engineering & Product Development" title="Product Engineering" ctaLabel="Scope a Digital Engineering Project" />
    </>
  );
}
