import PageClient from "./PageClient";
import { generateBreadcrumbSchema } from "@/lib/seo";
import { buildBreadcrumbItems } from "@/lib/breadcrumbs";

export const metadata = {
  title: "Security and Privacy Policy",
  description: "The technical and organisational controls Ascendus applies to protect the confidentiality, integrity and availability of data across its systems and services.",
  alternates: { canonical: "/legal/security/" },
  openGraph: {
    type: "website",
    siteName: "Ascendus",
    locale: "en_US",
    title: "Security and Privacy Policy | Ascendus",
    description: "The technical and organisational controls Ascendus applies to protect the confidentiality, integrity and availability of data across its systems and services.",
    url: "/legal/security/",
    images: [{ url: "/og-image.png?v=4", width: 1200, height: 630, alt: "Ascendus" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Security and Privacy Policy | Ascendus",
    description: "The technical and organisational controls Ascendus applies to protect the confidentiality, integrity and availability of data across its systems and services.",
    images: ["/og-image.png?v=4"],
  },
};

export default function Page() {
  const breadcrumbSchema = generateBreadcrumbSchema(buildBreadcrumbItems("/legal/security/"));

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
