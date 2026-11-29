import PageClient from "./PageClient";
import { generateBreadcrumbSchema } from "@/lib/seo";
import { buildBreadcrumbItems } from "@/lib/breadcrumbs";

export const metadata = {
  title: { absolute: "Careers at Ascendus | SAP, Cloud & Engineering Jobs" },
  description: "Explore engineering, SAP, cloud, data and delivery careers at Ascendus, with life at Ascendus, benefits, and the employing entity and location on every role.",
  alternates: { canonical: "/careers/" },
  openGraph: {
    type: "website",
    siteName: "Ascendus",
    locale: "en_US",
    title: "Careers at Ascendus | SAP, Cloud & Engineering Jobs",
    description: "Explore engineering, SAP, cloud, data and delivery careers at Ascendus, with life at Ascendus, benefits, and the employing entity and location on every role.",
    url: "/careers/",
    images: [{ url: "/og-image.png?v=4", width: 1200, height: 630, alt: "Ascendus" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Careers at Ascendus | SAP, Cloud & Engineering Jobs",
    description: "Explore engineering, SAP, cloud, data and delivery careers at Ascendus, with life at Ascendus, benefits, and the employing entity and location on every role.",
    images: ["/og-image.png?v=4"],
  },
};

export default function Page() {
  const breadcrumbSchema = generateBreadcrumbSchema(buildBreadcrumbItems("/careers/"));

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
