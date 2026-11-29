import ServiceComingSoon from "@/components/Services/ComingSoon/ServiceComingSoon";
import { generateBreadcrumbSchema } from "@/lib/seo";
import { buildBreadcrumbItems } from "@/lib/breadcrumbs";

// Placeholder until this page has content: kept out of the index and sitemap.
export const metadata = {
  alternates: { canonical: "/services/microsoft/power-platform/" },
  description: "Microsoft Power Platform services covering Power Apps, Power Automate and low-code solutions. Full details are coming soon; book a consultation with our team.",
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "Ascendus",
    title: "Microsoft Power Platform Services | Ascendus",
    description: "Microsoft Power Platform services covering Power Apps, Power Automate and low-code solutions. Full details are coming soon; book a consultation with our team.",
    url: "/services/microsoft/power-platform/",
    images: [{ url: "/og-image.png?v=4", width: 1200, height: 630, alt: "Ascendus" }],
  },
  robots: { index: false, follow: true },
  title: "Microsoft Power Platform Services",
  twitter: {
    card: "summary_large_image",
    title: "Microsoft Power Platform Services | Ascendus",
    description: "Microsoft Power Platform services covering Power Apps, Power Automate and low-code solutions. Full details are coming soon; book a consultation with our team.",
    images: ["/og-image.png?v=4"],
  },
};

export default function Page() {
  const breadcrumbSchema = generateBreadcrumbSchema(buildBreadcrumbItems("/services/microsoft/power-platform/"));

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <ServiceComingSoon category="Microsoft & Cloud Solutions" title="Power Platform" />
    </>
  );
}
