import ServiceComingSoon from "@/components/Services/ComingSoon/ServiceComingSoon";
import { generateBreadcrumbSchema } from "@/lib/seo";
import { buildBreadcrumbItems } from "@/lib/breadcrumbs";

// Placeholder until this page has content: kept out of the index and sitemap.
export const metadata = {
  alternates: { canonical: "/services/digital-transformation/ecommerce-development/" },
  description: "E-commerce development services for building and scaling online stores. Full details are coming soon; book a consultation to discuss your plans.",
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "Ascendus",
    title: "E-Commerce Development Services | Ascendus",
    description: "E-commerce development services for building and scaling online stores. Full details are coming soon; book a consultation to discuss your plans.",
    url: "/services/digital-transformation/ecommerce-development/",
    images: [{ url: "/og-image.png?v=4", width: 1200, height: 630, alt: "Ascendus" }],
  },
  robots: { index: false, follow: true },
  title: "E-Commerce Development Services",
  twitter: {
    card: "summary_large_image",
    title: "E-Commerce Development Services | Ascendus",
    description: "E-commerce development services for building and scaling online stores. Full details are coming soon; book a consultation to discuss your plans.",
    images: ["/og-image.png?v=4"],
  },
};

export default function Page() {
  const breadcrumbSchema = generateBreadcrumbSchema(buildBreadcrumbItems("/services/digital-transformation/ecommerce-development/"));

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <ServiceComingSoon category="Digital Transformation & Managed Services" title="E-Commerce Development" />
    </>
  );
}
