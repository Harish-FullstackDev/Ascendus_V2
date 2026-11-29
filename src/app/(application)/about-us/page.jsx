import PageClient from "./PageClient";
import { generateBreadcrumbSchema } from "@/lib/seo";
import { buildBreadcrumbItems } from "@/lib/breadcrumbs";

export const metadata = {
  title: { absolute: "About Ascendus | Enterprise Technology Partner" },
  description: "Ascendus helps organisations modernise enterprise systems and processes, combining SAP, e-invoicing and digital engineering around clear business priorities.",
  alternates: { canonical: "/about-us/" },
  openGraph: {
    type: "website",
    siteName: "Ascendus",
    locale: "en_US",
    title: "About Ascendus | Enterprise Technology Partner",
    description: "Ascendus helps organisations modernise enterprise systems and processes, combining SAP, e-invoicing and digital engineering around clear business priorities.",
    url: "/about-us/",
    images: [{ url: "/og-image.png?v=4", width: 1200, height: 630, alt: "Ascendus" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "About Ascendus | Enterprise Technology Partner",
    description: "Ascendus helps organisations modernise enterprise systems and processes, combining SAP, e-invoicing and digital engineering around clear business priorities.",
    images: ["/og-image.png?v=4"],
  },
};

export default function Page() {
  const breadcrumbSchema = generateBreadcrumbSchema(buildBreadcrumbItems("/about-us/"));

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
