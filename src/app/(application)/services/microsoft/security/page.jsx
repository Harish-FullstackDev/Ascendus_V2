import ServiceComingSoon from "@/components/Services/ComingSoon/ServiceComingSoon";
import { generateBreadcrumbSchema } from "@/lib/seo";
import { buildBreadcrumbItems } from "@/lib/breadcrumbs";

// Placeholder until this page has content: kept out of the index and sitemap.
export const metadata = {
  alternates: { canonical: "/services/microsoft/security/" },
  description: "Microsoft security services to protect identities, devices and data across your Microsoft environment. Full details are coming soon; book a consultation.",
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "Ascendus",
    title: "Microsoft Security Services | Ascendus",
    description: "Microsoft security services to protect identities, devices and data across your Microsoft environment. Full details are coming soon; book a consultation.",
    url: "/services/microsoft/security/",
    images: [{ url: "/og-image.png?v=4", width: 1200, height: 630, alt: "Ascendus" }],
  },
  robots: { index: false, follow: true },
  title: "Microsoft Security Services",
  twitter: {
    card: "summary_large_image",
    title: "Microsoft Security Services | Ascendus",
    description: "Microsoft security services to protect identities, devices and data across your Microsoft environment. Full details are coming soon; book a consultation.",
    images: ["/og-image.png?v=4"],
  },
};

export default function Page() {
  const breadcrumbSchema = generateBreadcrumbSchema(buildBreadcrumbItems("/services/microsoft/security/"));

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <ServiceComingSoon category="Microsoft & Cloud Solutions" title="Microsoft Security" />
    </>
  );
}
