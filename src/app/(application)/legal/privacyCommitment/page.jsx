import PageClient from "./PageClient";
import { generateBreadcrumbSchema } from "@/lib/seo";
import { buildBreadcrumbItems } from "@/lib/breadcrumbs";

export const metadata = {
  title: "Our Privacy Commitment",
  description: "The privacy principles Ascendus follows when handling client, partner and candidate data, and how those principles are applied and enforced in practice.",
  alternates: { canonical: "/legal/privacyCommitment/" },
  openGraph: {
    type: "website",
    siteName: "Ascendus",
    locale: "en_US",
    title: "Our Privacy Commitment | Ascendus",
    description: "The privacy principles Ascendus follows when handling client, partner and candidate data, and how those principles are applied and enforced in practice.",
    url: "/legal/privacyCommitment/",
    images: [{ url: "/og-image.png?v=4", width: 1200, height: 630, alt: "Ascendus" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Our Privacy Commitment | Ascendus",
    description: "The privacy principles Ascendus follows when handling client, partner and candidate data, and how those principles are applied and enforced in practice.",
    images: ["/og-image.png?v=4"],
  },
};

export default function Page() {
  const breadcrumbSchema = generateBreadcrumbSchema(buildBreadcrumbItems("/legal/privacyCommitment/"));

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
