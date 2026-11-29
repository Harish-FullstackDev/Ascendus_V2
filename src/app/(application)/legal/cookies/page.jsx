import PageClient from "./PageClient";
import { generateBreadcrumbSchema } from "@/lib/seo";
import { buildBreadcrumbItems } from "@/lib/breadcrumbs";

export const metadata = {
  title: "Cookie Policy",
  description: "How Ascendus uses cookies and similar technologies on this website, what each cookie category does, how long they last, and how to manage your preferences.",
  alternates: { canonical: "/legal/cookies/" },
  openGraph: {
    type: "website",
    siteName: "Ascendus",
    locale: "en_US",
    title: "Cookie Policy | Ascendus",
    description: "How Ascendus uses cookies and similar technologies on this website, what each cookie category does, how long they last, and how to manage your preferences.",
    url: "/legal/cookies/",
    images: [{ url: "/og-image.png?v=4", width: 1200, height: 630, alt: "Ascendus" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Cookie Policy | Ascendus",
    description: "How Ascendus uses cookies and similar technologies on this website, what each cookie category does, how long they last, and how to manage your preferences.",
    images: ["/og-image.png?v=4"],
  },
};

export default function Page() {
  const breadcrumbSchema = generateBreadcrumbSchema(buildBreadcrumbItems("/legal/cookies/"));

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
