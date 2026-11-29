import ServiceComingSoon from "@/components/Services/ComingSoon/ServiceComingSoon";
import { generateBreadcrumbSchema } from "@/lib/seo";
import { buildBreadcrumbItems } from "@/lib/breadcrumbs";

// Placeholder until this page has content: kept out of the index and sitemap.
export const metadata = {
  alternates: { canonical: "/services/microsoft/" },
  description: "Microsoft and cloud solutions from Ascendus, including Azure, Dynamics 365, Power BI, AWS and Google Cloud. Overview coming soon; assess your options with us.",
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "Ascendus",
    title: "Microsoft & Cloud Solutions in Saudi Arabia & UAE | Ascendus",
    description: "Microsoft and cloud solutions from Ascendus, including Azure, Dynamics 365, Power BI, AWS and Google Cloud. Overview coming soon; assess your options with us.",
    url: "/services/microsoft/",
    images: [{ url: "/og-image.png?v=4", width: 1200, height: 630, alt: "Ascendus" }],
  },
  robots: { index: false, follow: true },
  title: "Microsoft & Cloud Solutions in Saudi Arabia & UAE",
  twitter: {
    card: "summary_large_image",
    title: "Microsoft & Cloud Solutions in Saudi Arabia & UAE | Ascendus",
    description: "Microsoft and cloud solutions from Ascendus, including Azure, Dynamics 365, Power BI, AWS and Google Cloud. Overview coming soon; assess your options with us.",
    images: ["/og-image.png?v=4"],
  },
};

export default function Page() {
  const breadcrumbSchema = generateBreadcrumbSchema(buildBreadcrumbItems("/services/microsoft/"));

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <ServiceComingSoon category="Microsoft & Cloud Solutions" title="Microsoft Solutions" ctaLabel="Assess Your Cloud Opportunities" />
    </>
  );
}
