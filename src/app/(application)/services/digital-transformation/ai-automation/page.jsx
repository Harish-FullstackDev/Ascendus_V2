import PageClient from "./PageClient";
import { generateBreadcrumbSchema, generateServiceSchema } from "@/lib/seo";
import { buildBreadcrumbItems } from "@/lib/breadcrumbs";

export const metadata = {
  alternates: { canonical: "/services/digital-transformation/ai-automation/" },
  description: "AI initiatives need a defined business case, usable data, integration, governance and human oversight.",
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "Ascendus",
    title: "AI & Intelligent Automation for Business | Ascendus",
    description: "AI initiatives need a defined business case, usable data, integration, governance and human oversight.",
    url: "/services/digital-transformation/ai-automation/",
    images: [{ url: "/og-image.png?v=4", width: 1200, height: 630, alt: "Ascendus" }],
  },
  title: "AI & Intelligent Automation for Business",
  twitter: {
    card: "summary_large_image",
    title: "AI & Intelligent Automation for Business | Ascendus",
    description: "AI initiatives need a defined business case, usable data, integration, governance and human oversight.",
    images: ["/og-image.png?v=4"],
  },
};

export default function Page() {
  const breadcrumbSchema = generateBreadcrumbSchema(
    buildBreadcrumbItems("/services/digital-transformation/ai-automation/")
  );
  const serviceSchema = generateServiceSchema({
    name: "AI & Intelligent Automation for Business",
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
