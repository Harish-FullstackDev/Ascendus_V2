import PageClient from "./PageClient";
import { generateBreadcrumbSchema } from "@/lib/seo";
import { buildBreadcrumbItems } from "@/lib/breadcrumbs";

export const metadata = {
  title: { absolute: "Why Ascendus | Enterprise Transformation Partner" },
  description: "Ascendus starts with the business challenge, then brings SAP, e-invoicing, cloud and digital engineering together, with governance and support after go-live.",
  alternates: { canonical: "/why-ascendus/" },
  openGraph: {
    type: "website",
    siteName: "Ascendus",
    locale: "en_US",
    title: "Why Ascendus | Enterprise Transformation Partner",
    description: "Ascendus starts with the business challenge, then brings SAP, e-invoicing, cloud and digital engineering together, with governance and support after go-live.",
    url: "/why-ascendus/",
    images: [{ url: "/og-image.png?v=4", width: 1200, height: 630, alt: "Ascendus" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Why Ascendus | Enterprise Transformation Partner",
    description: "Ascendus starts with the business challenge, then brings SAP, e-invoicing, cloud and digital engineering together, with governance and support after go-live.",
    images: ["/og-image.png?v=4"],
  },
};

export default function Page() {
  const breadcrumbSchema = generateBreadcrumbSchema(buildBreadcrumbItems("/why-ascendus/"));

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
