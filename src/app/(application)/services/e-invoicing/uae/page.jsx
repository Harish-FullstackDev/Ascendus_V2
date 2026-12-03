import PageClient from "./PageClient";
import { generateBreadcrumbSchema, generateServiceSchema } from "@/lib/seo";
import { buildBreadcrumbItems } from "@/lib/breadcrumbs";

const description = "The UAE is rolling out electronic invoicing in phases. Understand applicability, timelines, data requirements, ERP integration and the role of an Accredited Service Provider.";

export const metadata = {
  alternates: { canonical: "/services/e-invoicing/uae/" },
  description,
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "Ascendus",
    title: "UAE E-Invoicing Readiness & Integration | Ascendus",
    description,
    url: "/services/e-invoicing/uae/",
    images: [{ url: "/og-image.png?v=4", width: 1200, height: 630, alt: "Ascendus" }],
  },
  title: "UAE E-Invoicing Readiness & Integration",
  twitter: {
    card: "summary_large_image",
    title: "UAE E-Invoicing Readiness & Integration | Ascendus",
    description,
    images: ["/og-image.png?v=4"],
  },
};

export default function Page() {
  const breadcrumbSchema = generateBreadcrumbSchema(
    buildBreadcrumbItems("/services/e-invoicing/uae/")
  );
  const serviceSchema = generateServiceSchema({
    name: "UAE E-Invoicing Readiness & Integration",
    description,
    url: "/services/e-invoicing/uae/",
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
