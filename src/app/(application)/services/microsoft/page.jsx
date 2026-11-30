import PageClient from "./PageClient";
import { generateBreadcrumbSchema, generateServiceSchema } from "@/lib/seo";
import { buildBreadcrumbItems } from "@/lib/breadcrumbs";
import { hub } from "@/components/Services/Hub/data/microsoft";

const description =
  "Microsoft and cloud services in Saudi Arabia and the UAE: Azure, Microsoft 365, Power BI, cloud migration and security, planned around how teams work.";

export const metadata = {
  alternates: { canonical: "/services/microsoft/" },
  description,
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "Ascendus",
    title: "Microsoft Cloud & Business Solutions | Ascendus",
    description,
    url: "/services/microsoft/",
    images: [{ url: "/og-image.png?v=4", width: 1200, height: 630, alt: "Ascendus" }],
  },
  title: "Microsoft Cloud & Business Solutions",
  twitter: {
    card: "summary_large_image",
    title: "Microsoft Cloud & Business Solutions | Ascendus",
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
  const breadcrumbSchema = generateBreadcrumbSchema(buildBreadcrumbItems("/services/microsoft/"));
  const serviceSchema = generateServiceSchema({
    name: "Microsoft & Cloud Solutions",
    description,
    url: "/services/microsoft/",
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
