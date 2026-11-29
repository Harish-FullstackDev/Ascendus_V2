import PageClient from "./PageClient";
import { generateBreadcrumbSchema } from "@/lib/seo";
import { buildBreadcrumbItems } from "@/lib/breadcrumbs";

export const metadata = {
  title: "Privacy Policy",
  description: "How Ascendus collects, uses, stores and protects personal data submitted through this website, who we share it with, and your rights under applicable law.",
  alternates: { canonical: "/legal/privacy/" },
  openGraph: {
    type: "website",
    siteName: "Ascendus",
    locale: "en_US",
    title: "Privacy Policy | Ascendus",
    description: "How Ascendus collects, uses, stores and protects personal data submitted through this website, who we share it with, and your rights under applicable law.",
    url: "/legal/privacy/",
    images: [{ url: "/og-image.png?v=4", width: 1200, height: 630, alt: "Ascendus" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Privacy Policy | Ascendus",
    description: "How Ascendus collects, uses, stores and protects personal data submitted through this website, who we share it with, and your rights under applicable law.",
    images: ["/og-image.png?v=4"],
  },
};

export default function Page() {
  const breadcrumbSchema = generateBreadcrumbSchema(buildBreadcrumbItems("/legal/privacy/"));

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
