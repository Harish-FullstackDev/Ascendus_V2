import PageClient from "./PageClient";
import { generateBreadcrumbSchema } from "@/lib/seo";
import { buildBreadcrumbItems } from "@/lib/breadcrumbs";

export const metadata = {
  title: "Partnerships & Alliances",
  description: "Explore the Ascendus partner ecosystem: strategic, SAP, technology and alliance partnerships, and the ways to build, sell and go to market with us.",
  alternates: { canonical: "/partnership/" },
  openGraph: {
    type: "website",
    siteName: "Ascendus",
    locale: "en_US",
    title: "Partnerships & Alliances | Ascendus",
    description: "Explore the Ascendus partner ecosystem: strategic, SAP, technology and alliance partnerships, and the ways to build, sell and go to market with us.",
    url: "/partnership/",
    images: [{ url: "/og-image.png?v=4", width: 1200, height: 630, alt: "Ascendus" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Partnerships & Alliances | Ascendus",
    description: "Explore the Ascendus partner ecosystem: strategic, SAP, technology and alliance partnerships, and the ways to build, sell and go to market with us.",
    images: ["/og-image.png?v=4"],
  },
};

export default function Page() {
  const breadcrumbSchema = generateBreadcrumbSchema(buildBreadcrumbItems("/partnership/"));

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
