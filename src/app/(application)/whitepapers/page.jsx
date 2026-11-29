import PageClient from "./PageClient";
import { generateBreadcrumbSchema } from "@/lib/seo";
import { buildBreadcrumbItems } from "@/lib/breadcrumbs";

export const metadata = {
  title: "Whitepapers & Research",
  description: "In-depth research and frameworks on enterprise SAP, cloud and AI decisions for technology leaders. Assets are published as they are completed, so check back.",
  alternates: { canonical: "/whitepapers/" },
  openGraph: {
    type: "website",
    siteName: "Ascendus",
    locale: "en_US",
    title: "Whitepapers & Research | Ascendus",
    description: "In-depth research and frameworks on enterprise SAP, cloud and AI decisions for technology leaders. Assets are published as they are completed, so check back.",
    url: "/whitepapers/",
    images: [{ url: "/og-image.png?v=4", width: 1200, height: 630, alt: "Ascendus" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Whitepapers & Research | Ascendus",
    description: "In-depth research and frameworks on enterprise SAP, cloud and AI decisions for technology leaders. Assets are published as they are completed, so check back.",
    images: ["/og-image.png?v=4"],
  },
};

export default function Page() {
  const breadcrumbSchema = generateBreadcrumbSchema(buildBreadcrumbItems("/whitepapers/"));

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
