import PageClient from "./PageClient";
import { generateBreadcrumbSchema, generateServiceSchema } from "@/lib/seo";
import { buildBreadcrumbItems } from "@/lib/breadcrumbs";
import { hub } from "@/components/Services/Hub/data/digitalTransformation";

const description =
  "Process optimisation, technology advisory, data, AI, cybersecurity, infrastructure and application support, tied to a roadmap your leadership can act on.";

export const metadata = {
  alternates: { canonical: "/services/digital-transformation/" },
  description,
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "Ascendus",
    title: "Digital Transformation & Managed Services | Ascendus",
    description,
    url: "/services/digital-transformation/",
    images: [{ url: "/og-image.png?v=4", width: 1200, height: 630, alt: "Ascendus" }],
  },
  title: "Digital Transformation & Managed Services",
  twitter: {
    card: "summary_large_image",
    title: "Digital Transformation & Managed Services | Ascendus",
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
  const breadcrumbSchema = generateBreadcrumbSchema(buildBreadcrumbItems("/services/digital-transformation/"));
  const serviceSchema = generateServiceSchema({
    name: "Digital Transformation & Managed Services",
    description,
    url: "/services/digital-transformation/",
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
