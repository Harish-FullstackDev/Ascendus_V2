import ServiceComingSoon from "@/components/Services/ComingSoon/ServiceComingSoon";
import { generateBreadcrumbSchema } from "@/lib/seo";
import { buildBreadcrumbItems } from "@/lib/breadcrumbs";

// Placeholder until this page has content: kept out of the index and sitemap.
export const metadata = {
  alternates: { canonical: "/services/digital-engineering/" },
  description: "Digital engineering and product development from Ascendus: software, web, mobile and SaaS engineering. A full overview is coming soon; talk to our team.",
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "Ascendus",
    title: "Digital Engineering & Product Development | Ascendus",
    description: "Digital engineering and product development from Ascendus: software, web, mobile and SaaS engineering. A full overview is coming soon; talk to our team.",
    url: "/services/digital-engineering/",
    images: [{ url: "/og-image.png?v=4", width: 1200, height: 630, alt: "Ascendus" }],
  },
  robots: { index: false, follow: true },
  title: "Digital Engineering & Product Development",
  twitter: {
    card: "summary_large_image",
    title: "Digital Engineering & Product Development | Ascendus",
    description: "Digital engineering and product development from Ascendus: software, web, mobile and SaaS engineering. A full overview is coming soon; talk to our team.",
    images: ["/og-image.png?v=4"],
  },
};

export default function Page() {
  const breadcrumbSchema = generateBreadcrumbSchema(buildBreadcrumbItems("/services/digital-engineering/"));

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <ServiceComingSoon category="Digital Engineering & Product Development" title="Digital Engineering" ctaLabel="Scope a Digital Engineering Project" />
    </>
  );
}
