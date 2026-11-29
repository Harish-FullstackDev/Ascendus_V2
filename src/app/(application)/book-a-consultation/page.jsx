import PageClient from "./PageClient";
import { generateBreadcrumbSchema } from "@/lib/seo";
import { buildBreadcrumbItems } from "@/lib/breadcrumbs";

export const metadata = {
  title: "Book a Consultation",
  description: "Book a working session with an Ascendus architect or practice lead. Choose the consultation type and tell us what your SAP, cloud or IT estate looks like now.",
  alternates: { canonical: "/book-a-consultation/" },
  openGraph: {
    type: "website",
    siteName: "Ascendus",
    locale: "en_US",
    title: "Book a Consultation | Ascendus",
    description: "Book a working session with an Ascendus architect or practice lead. Choose the consultation type and tell us what your SAP, cloud or IT estate looks like now.",
    url: "/book-a-consultation/",
    images: [{ url: "/og-image.png?v=4", width: 1200, height: 630, alt: "Ascendus" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Book a Consultation | Ascendus",
    description: "Book a working session with an Ascendus architect or practice lead. Choose the consultation type and tell us what your SAP, cloud or IT estate looks like now.",
    images: ["/og-image.png?v=4"],
  },
};

export default function Page() {
  const breadcrumbSchema = generateBreadcrumbSchema(buildBreadcrumbItems("/book-a-consultation/"));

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
