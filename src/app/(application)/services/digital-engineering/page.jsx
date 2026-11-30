import PageClient from "./PageClient";
import { generateBreadcrumbSchema, generateServiceSchema } from "@/lib/seo";
import { buildBreadcrumbItems } from "@/lib/breadcrumbs";
import { hub } from "@/components/Services/Hub/data/digitalEngineering";

const description =
  "Custom software, enterprise, web and mobile applications, SaaS, APIs, UI/UX, modernisation and testing, built around your users, processes and systems.";

export const metadata = {
  alternates: { canonical: "/services/digital-engineering/" },
  description,
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "Ascendus",
    title: "Digital Engineering & Software Development | Ascendus",
    description,
    url: "/services/digital-engineering/",
    images: [{ url: "/og-image.png?v=4", width: 1200, height: 630, alt: "Ascendus" }],
  },
  title: "Digital Engineering & Software Development",
  twitter: {
    card: "summary_large_image",
    title: "Digital Engineering & Software Development | Ascendus",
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
  const breadcrumbSchema = generateBreadcrumbSchema(buildBreadcrumbItems("/services/digital-engineering/"));
  const serviceSchema = generateServiceSchema({
    name: "Digital Engineering & Product Development",
    description,
    url: "/services/digital-engineering/",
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
