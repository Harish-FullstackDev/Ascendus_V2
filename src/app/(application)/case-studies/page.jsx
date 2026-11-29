import PageClient from "./PageClient";
import { generateBreadcrumbSchema } from "@/lib/seo";
import { buildBreadcrumbItems } from "@/lib/breadcrumbs";

export const metadata = {
  title: "Client Case Studies",
  description: "Documented delivery evidence from Ascendus enterprise technology programs, published with each client's approval and a clearly stated basis for every result.",
  alternates: { canonical: "/case-studies/" },
  openGraph: {
    type: "website",
    siteName: "Ascendus",
    locale: "en_US",
    title: "Client Case Studies | Ascendus",
    description: "Documented delivery evidence from Ascendus enterprise technology programs, published with each client's approval and a clearly stated basis for every result.",
    url: "/case-studies/",
    images: [{ url: "/og-image.png?v=4", width: 1200, height: 630, alt: "Ascendus" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Client Case Studies | Ascendus",
    description: "Documented delivery evidence from Ascendus enterprise technology programs, published with each client's approval and a clearly stated basis for every result.",
    images: ["/og-image.png?v=4"],
  },
};

export default function Page() {
  const breadcrumbSchema = generateBreadcrumbSchema(buildBreadcrumbItems("/case-studies/"));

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
