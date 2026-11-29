import PageClient from "./PageClient";
import { generateBreadcrumbSchema } from "@/lib/seo";
import { buildBreadcrumbItems } from "@/lib/breadcrumbs";

export const metadata = {
  title: "Industry Reports & Benchmarks",
  description: "Benchmark data and market analysis on SAP adoption, cloud infrastructure spending, cybersecurity threats and AI adoption across the industries we serve.",
  alternates: { canonical: "/industry-reports/" },
  openGraph: {
    type: "website",
    siteName: "Ascendus",
    locale: "en_US",
    title: "Industry Reports & Benchmarks | Ascendus",
    description: "Benchmark data and market analysis on SAP adoption, cloud infrastructure spending, cybersecurity threats and AI adoption across the industries we serve.",
    url: "/industry-reports/",
    images: [{ url: "/og-image.png?v=4", width: 1200, height: 630, alt: "Ascendus" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Industry Reports & Benchmarks | Ascendus",
    description: "Benchmark data and market analysis on SAP adoption, cloud infrastructure spending, cybersecurity threats and AI adoption across the industries we serve.",
    images: ["/og-image.png?v=4"],
  },
};

export default function Page() {
  const breadcrumbSchema = generateBreadcrumbSchema(buildBreadcrumbItems("/industry-reports/"));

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
