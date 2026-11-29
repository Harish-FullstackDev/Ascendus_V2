import AccessibilityContent from "@/components/Accessibility/AccessibilityContent";
import Navbar from "@/components/Navbar/Navbar";
import Footer from "@/components/Footer/Footer";
import { generateBreadcrumbSchema } from "@/lib/seo";
import { buildBreadcrumbItems } from "@/lib/breadcrumbs";

export const metadata = {
  title: "Accessibility Statement",
  description: "How Ascendus works to make its website accessible: the WCAG standard we work towards, known limitations, and how to report an accessibility issue to us.",
  alternates: { canonical: "/accessibility/" },
  openGraph: {
    type: "website",
    siteName: "Ascendus",
    locale: "en_US",
    title: "Accessibility Statement | Ascendus",
    description: "How Ascendus works to make its website accessible: the WCAG standard we work towards, known limitations, and how to report an accessibility issue to us.",
    url: "/accessibility/",
    images: [{ url: "/og-image.png?v=4", width: 1200, height: 630, alt: "Ascendus" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Accessibility Statement | Ascendus",
    description: "How Ascendus works to make its website accessible: the WCAG standard we work towards, known limitations, and how to report an accessibility issue to us.",
    images: ["/og-image.png?v=4"],
  },
};

export default function Page() {
  const breadcrumbSchema = generateBreadcrumbSchema(buildBreadcrumbItems("/accessibility/"));

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <div>
        <Navbar />
        <AccessibilityContent />
        <Footer />
      </div>
    </>
  );
}
