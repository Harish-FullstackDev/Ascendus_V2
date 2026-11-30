import PageClient from "./PageClient";
import { generateBreadcrumbSchema, generateServiceSchema } from "@/lib/seo";
import { buildBreadcrumbItems } from "@/lib/breadcrumbs";
import { FAQ } from "@/components/Services/SapOverview/data";

const description =
  "SAP consulting in Saudi Arabia and the UAE: planning, S/4HANA implementation, migration, integration, application management, support and optimisation.";

export const metadata = {
  alternates: { canonical: "/services/sap/" },
  description,
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "Ascendus",
    title: "SAP Consulting Services in Saudi Arabia & UAE | Ascendus",
    description,
    url: "/services/sap/",
    images: [{ url: "/og-image.png?v=4", width: 1200, height: 630, alt: "Ascendus" }],
  },
  title: "SAP Consulting Services in Saudi Arabia & UAE",
  twitter: {
    card: "summary_large_image",
    title: "SAP Consulting Services in Saudi Arabia & UAE | Ascendus",
    description,
    images: ["/og-image.png?v=4"],
  },
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQ.items.map((item) => ({
    "@type": "Question",
    name: item.q,
    acceptedAnswer: { "@type": "Answer", text: item.a },
  })),
};

export default function Page() {
  const breadcrumbSchema = generateBreadcrumbSchema(buildBreadcrumbItems("/services/sap/"));
  const serviceSchema = generateServiceSchema({
    name: "SAP Consulting Services",
    description,
    url: "/services/sap/",
  });

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <PageClient />
    </>
  );
}
