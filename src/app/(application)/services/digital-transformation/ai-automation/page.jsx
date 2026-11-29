import PageClient from "./PageClient";
import { generateBreadcrumbSchema, generateServiceSchema } from "@/lib/seo";
import { buildBreadcrumbItems } from "@/lib/breadcrumbs";

export const metadata = {
  alternates: { canonical: "/services/digital-transformation/ai-automation/" },
  description: "AI and machine learning services: NLP, computer vision, predictive analytics, recommendation engines, RPA and chatbots that turn data into decisions.",
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "Ascendus",
    title: "AI & Machine Learning Services | Ascendus",
    description: "AI and machine learning services: NLP, computer vision, predictive analytics, recommendation engines, RPA and chatbots that turn data into decisions.",
    url: "/services/digital-transformation/ai-automation/",
    images: [{ url: "/og-image.png?v=4", width: 1200, height: 630, alt: "Ascendus" }],
  },
  title: "AI & Machine Learning Services",
  twitter: {
    card: "summary_large_image",
    title: "AI & Machine Learning Services | Ascendus",
    description: "AI and machine learning services: NLP, computer vision, predictive analytics, recommendation engines, RPA and chatbots that turn data into decisions.",
    images: ["/og-image.png?v=4"],
  },
};

export default function Page() {
  const breadcrumbSchema = generateBreadcrumbSchema(
    buildBreadcrumbItems("/services/digital-transformation/ai-automation/")
  );
  const serviceSchema = generateServiceSchema({
    name: "AI & Machine Learning",
    description: metadata.description,
    url: "/services/digital-transformation/ai-automation/",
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
      <PageClient />
    </>
  );
}
