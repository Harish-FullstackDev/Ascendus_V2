import PageClient from "./PageClient";
import { generateBreadcrumbSchema } from "@/lib/seo";
import { buildBreadcrumbItems } from "@/lib/breadcrumbs";

export const metadata = {
  title: { absolute: "Contact Ascendus | Offices in KSA, UAE & India" },
  description: "Talk to Ascendus about a new engagement, a solution assessment or support for an existing one, and find the office closest to you in Saudi Arabia, UAE or India.",
  alternates: { canonical: "/contact/" },
  openGraph: {
    type: "website",
    siteName: "Ascendus",
    locale: "en_US",
    title: "Contact Ascendus | Offices in KSA, UAE & India",
    description: "Talk to Ascendus about a new engagement, a solution assessment or support for an existing one, and find the office closest to you in Saudi Arabia, UAE or India.",
    url: "/contact/",
    images: [{ url: "/og-image.png?v=4", width: 1200, height: 630, alt: "Ascendus" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Contact Ascendus | Offices in KSA, UAE & India",
    description: "Talk to Ascendus about a new engagement, a solution assessment or support for an existing one, and find the office closest to you in Saudi Arabia, UAE or India.",
    images: ["/og-image.png?v=4"],
  },
};

export default function Page() {
  const breadcrumbSchema = generateBreadcrumbSchema(buildBreadcrumbItems("/contact/"));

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
