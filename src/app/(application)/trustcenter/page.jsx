import PageClient from "./PageClient";
import { generateBreadcrumbSchema } from "@/lib/seo";
import { buildBreadcrumbItems } from "@/lib/breadcrumbs";

export const metadata = {
  title: "Trust Center: Security & Compliance",
  description: "Ascendus security practices, data protection commitments, ethics and compliance posture in one place: the reference point for a procurement or security review.",
  alternates: { canonical: "/trustcenter/" },
  openGraph: {
    type: "website",
    siteName: "Ascendus",
    locale: "en_US",
    title: "Trust Center: Security & Compliance | Ascendus",
    description: "Ascendus security practices, data protection commitments, ethics and compliance posture in one place: the reference point for a procurement or security review.",
    url: "/trustcenter/",
    images: [{ url: "/og-image.png?v=4", width: 1200, height: 630, alt: "Ascendus" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Trust Center: Security & Compliance | Ascendus",
    description: "Ascendus security practices, data protection commitments, ethics and compliance posture in one place: the reference point for a procurement or security review.",
    images: ["/og-image.png?v=4"],
  },
};

export default function Page() {
  const breadcrumbSchema = generateBreadcrumbSchema(buildBreadcrumbItems("/trustcenter/"));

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
