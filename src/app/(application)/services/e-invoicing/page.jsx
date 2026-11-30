import PageClient from "./PageClient";
import { generateBreadcrumbSchema, generateServiceSchema } from "@/lib/seo";
import { buildBreadcrumbItems } from "@/lib/breadcrumbs";
import { hub } from "@/components/Services/Hub/data/eInvoicing";

const description =
  "E-invoicing readiness, SAP and ERP integration and support for Saudi Arabia (ZATCA) and the UAE, connecting master data, billing, workflows and exceptions.";

export const metadata = {
  alternates: { canonical: "/services/e-invoicing/" },
  description,
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "Ascendus",
    title: "E-Invoicing Solutions GCC | Saudi Arabia & UAE | Ascendus",
    description,
    url: "/services/e-invoicing/",
    images: [{ url: "/og-image.png?v=4", width: 1200, height: 630, alt: "Ascendus" }],
  },
  title: "E-Invoicing Solutions GCC | Saudi Arabia & UAE",
  twitter: {
    card: "summary_large_image",
    title: "E-Invoicing Solutions GCC | Saudi Arabia & UAE | Ascendus",
    description,
    images: ["/og-image.png?v=4"],
  },
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: hub.faq.items.map((item) => ({
    "@type": "Question",
    name: item.q,
    acceptedAnswer: { "@type": "Answer", text: item.a },
  })),
};

export default function Page() {
  const breadcrumbSchema = generateBreadcrumbSchema(buildBreadcrumbItems("/services/e-invoicing/"));
  const serviceSchema = generateServiceSchema({
    name: "E-Invoicing & Tax Technology",
    description,
    url: "/services/e-invoicing/",
  });

  return (
    <>
      {[breadcrumbSchema, serviceSchema, faqSchema].map((schema) => (
        <script
          key={schema["@type"]}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      ))}
      <PageClient />
    </>
  );
}
