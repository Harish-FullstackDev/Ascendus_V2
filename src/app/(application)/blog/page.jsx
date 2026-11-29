import PageClient from "./PageClient";
import { generateBreadcrumbSchema } from "@/lib/seo";
import { buildBreadcrumbItems } from "@/lib/breadcrumbs";

export const metadata = {
  title: "Enterprise Technology Blog",
  description: "Practitioner analysis of enterprise technology decisions from Ascendus: SAP modernisation, cloud operating models, data foundations and applied AI in practice.",
  alternates: { canonical: "/blog/" },
  openGraph: {
    type: "website",
    siteName: "Ascendus",
    locale: "en_US",
    title: "Enterprise Technology Blog | Ascendus",
    description: "Practitioner analysis of enterprise technology decisions from Ascendus: SAP modernisation, cloud operating models, data foundations and applied AI in practice.",
    url: "/blog/",
    images: [{ url: "/og-image.png?v=4", width: 1200, height: 630, alt: "Ascendus" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Enterprise Technology Blog | Ascendus",
    description: "Practitioner analysis of enterprise technology decisions from Ascendus: SAP modernisation, cloud operating models, data foundations and applied AI in practice.",
    images: ["/og-image.png?v=4"],
  },
};

export default function Page() {
  const breadcrumbSchema = generateBreadcrumbSchema(buildBreadcrumbItems("/blog/"));

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <PageClient />
    </>
  );
}
