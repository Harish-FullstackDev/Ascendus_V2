import PageClient from "./PageClient";
import { generateBreadcrumbSchema, generateServiceSchema } from "@/lib/seo";
import { buildBreadcrumbItems } from "@/lib/breadcrumbs";

export const metadata = {
  alternates: { canonical: "/services/sap/application-management/" },
  description: "SAP application management services (AMS) for ECC and S/4HANA: SLA-based support, root-cause fixes and carry-forward support hours for predictable SAP costs.",
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "Ascendus",
    title: "SAP AMS & Support Services in Saudi Arabia & UAE | Ascendus",
    description: "SAP application management services (AMS) for ECC and S/4HANA: SLA-based support, root-cause fixes and carry-forward support hours for predictable SAP costs.",
    url: "/services/sap/application-management/",
    images: [{ url: "/og-image.png?v=4", width: 1200, height: 630, alt: "Ascendus" }],
  },
  title: "SAP AMS & Support Services in Saudi Arabia & UAE",
  twitter: {
    card: "summary_large_image",
    title: "SAP AMS & Support Services in Saudi Arabia & UAE | Ascendus",
    description: "SAP application management services (AMS) for ECC and S/4HANA: SLA-based support, root-cause fixes and carry-forward support hours for predictable SAP costs.",
    images: ["/og-image.png?v=4"],
  },
};

export default function Page() {
  const breadcrumbSchema = generateBreadcrumbSchema(
    buildBreadcrumbItems("/services/sap/application-management/")
  );
  const serviceSchema = generateServiceSchema({
    name: "SAP Application Management Services (AMS)",
    description: metadata.description,
    url: "/services/sap/application-management/",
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
