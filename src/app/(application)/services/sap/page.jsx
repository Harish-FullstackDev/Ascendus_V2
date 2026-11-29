import ServiceComingSoon from "@/components/Services/ComingSoon/ServiceComingSoon";
import { generateBreadcrumbSchema } from "@/lib/seo";
import { buildBreadcrumbItems } from "@/lib/breadcrumbs";

// Placeholder until this page has content: kept out of the index and sitemap.
export const metadata = {
  alternates: { canonical: "/services/sap/" },
  description: "SAP consulting services in Saudi Arabia and the UAE: S/4HANA, RISE and GROW with SAP, migration, rollout and SAP AMS support. A full overview is coming soon.",
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "Ascendus",
    title: "SAP Consulting Services in Saudi Arabia & UAE | Ascendus",
    description: "SAP consulting services in Saudi Arabia and the UAE: S/4HANA, RISE and GROW with SAP, migration, rollout and SAP AMS support. A full overview is coming soon.",
    url: "/services/sap/",
    images: [{ url: "/og-image.png?v=4", width: 1200, height: 630, alt: "Ascendus" }],
  },
  robots: { index: false, follow: true },
  title: "SAP Consulting Services in Saudi Arabia & UAE",
  twitter: {
    card: "summary_large_image",
    title: "SAP Consulting Services in Saudi Arabia & UAE | Ascendus",
    description: "SAP consulting services in Saudi Arabia and the UAE: S/4HANA, RISE and GROW with SAP, migration, rollout and SAP AMS support. A full overview is coming soon.",
    images: ["/og-image.png?v=4"],
  },
};

export default function Page() {
  const breadcrumbSchema = generateBreadcrumbSchema(buildBreadcrumbItems("/services/sap/"));

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <ServiceComingSoon category="SAP & Enterprise Applications" title="SAP Services" ctaLabel="Discuss Your SAP Requirements" />
    </>
  );
}
