import PageClient from "./PageClient";
import { generateBreadcrumbSchema, generateServiceSchema } from "@/lib/seo";
import { buildBreadcrumbItems } from "@/lib/breadcrumbs";

export const metadata = {
  alternates: { canonical: "/services/sap/customer-experience/" },
  description: "SAP Customer Experience (CX) services that unify sales, marketing, commerce and service in one solution for personalised, seamless customer experiences.",
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "Ascendus",
    title: "SAP Customer Experience (SAP CX) Services | Ascendus",
    description: "SAP Customer Experience (CX) services that unify sales, marketing, commerce and service in one solution for personalised, seamless customer experiences.",
    url: "/services/sap/customer-experience/",
    images: [{ url: "/og-image.png?v=4", width: 1200, height: 630, alt: "Ascendus" }],
  },
  title: "SAP Customer Experience (SAP CX) Services",
  twitter: {
    card: "summary_large_image",
    title: "SAP Customer Experience (SAP CX) Services | Ascendus",
    description: "SAP Customer Experience (CX) services that unify sales, marketing, commerce and service in one solution for personalised, seamless customer experiences.",
    images: ["/og-image.png?v=4"],
  },
};

export default function Page() {
  const breadcrumbSchema = generateBreadcrumbSchema(
    buildBreadcrumbItems("/services/sap/customer-experience/")
  );
  const serviceSchema = generateServiceSchema({
    name: "SAP Customer Experience (CX)",
    description: metadata.description,
    url: "/services/sap/customer-experience/",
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
