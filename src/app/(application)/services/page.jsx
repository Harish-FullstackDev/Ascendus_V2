import PageClient from "./PageClient";
import { generateBreadcrumbSchema } from "@/lib/seo";
import { buildBreadcrumbItems } from "@/lib/breadcrumbs";

export const metadata = {
  alternates: { canonical: "/services/" },
  description: "Explore Ascendus services: SAP consulting, Microsoft and cloud, e-invoicing, digital engineering and managed IT for enterprises in Saudi Arabia and the UAE.",
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "Ascendus",
    title: "IT, SAP & Cloud Services in Saudi Arabia & UAE | Ascendus",
    description: "Explore Ascendus services: SAP consulting, Microsoft and cloud, e-invoicing, digital engineering and managed IT for enterprises in Saudi Arabia and the UAE.",
    url: "/services/",
    images: [{ url: "/og-image.png?v=4", width: 1200, height: 630, alt: "Ascendus" }],
  },
  title: "IT, SAP & Cloud Services in Saudi Arabia & UAE",
  twitter: {
    card: "summary_large_image",
    title: "IT, SAP & Cloud Services in Saudi Arabia & UAE | Ascendus",
    description: "Explore Ascendus services: SAP consulting, Microsoft and cloud, e-invoicing, digital engineering and managed IT for enterprises in Saudi Arabia and the UAE.",
    images: ["/og-image.png?v=4"],
  },
};

export default function Page() {
  const breadcrumbSchema = generateBreadcrumbSchema(buildBreadcrumbItems("/services/"));

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <PageClient />
    </>
  );
}
