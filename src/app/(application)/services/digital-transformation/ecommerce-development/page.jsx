import PageClient from "./PageClient";
import { generateBreadcrumbSchema, generateServiceSchema } from "@/lib/seo";
import { buildBreadcrumbItems } from "@/lib/breadcrumbs";

const URL = "/services/digital-transformation/ecommerce-development/";
const DESCRIPTION = "E-commerce development connected to your ERP: storefront, product data, payments, orders, warehouse and ZATCA e-invoicing on one blueprint, in Arabic and English.";

export const metadata = {
  alternates: { canonical: URL },
  description: DESCRIPTION,
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "Ascendus",
    title: "E-Commerce Development Services | Ascendus",
    description: DESCRIPTION,
    url: URL,
    images: [{ url: "/og-image.png?v=4", width: 1200, height: 630, alt: "Ascendus" }],
  },
  title: "E-Commerce Development Services",
  twitter: {
    card: "summary_large_image",
    title: "E-Commerce Development Services | Ascendus",
    description: DESCRIPTION,
    images: ["/og-image.png?v=4"],
  },
};

export default function Page() {
  const breadcrumbSchema = generateBreadcrumbSchema(buildBreadcrumbItems(URL));
  const serviceSchema = generateServiceSchema({ name: "E-Commerce Development", description: DESCRIPTION, url: URL });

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
