import PageClient from "./PageClient";
import { generateBreadcrumbSchema, generateServiceSchema } from "@/lib/seo";
import { buildBreadcrumbItems } from "@/lib/breadcrumbs";

export const metadata = {
  title: "SAP Finance and Controlling (FICO)",
  description: "SAP Finance and Controlling (SAP FICO) streamlines financial processes and compliance, with integrated financial accounting, controlling and reporting.",
  alternates: { canonical: "/solutions/finance-and-controlling/" },
  openGraph: {
    type: "website",
    siteName: "Ascendus",
    locale: "en_US",
    title: "SAP Finance and Controlling (FICO) | Ascendus",
    description: "SAP Finance and Controlling (SAP FICO) streamlines financial processes and compliance, with integrated financial accounting, controlling and reporting.",
    url: "/solutions/finance-and-controlling/",
    images: [{ url: "/og-image.png?v=4", width: 1200, height: 630, alt: "Ascendus" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "SAP Finance and Controlling (FICO) | Ascendus",
    description: "SAP Finance and Controlling (SAP FICO) streamlines financial processes and compliance, with integrated financial accounting, controlling and reporting.",
    images: ["/og-image.png?v=4"],
  },
};

export default function Page() {
  const breadcrumbSchema = generateBreadcrumbSchema(
    buildBreadcrumbItems("/solutions/finance-and-controlling/")
  );
  const serviceSchema = generateServiceSchema({
    name: metadata.title,
    description: metadata.description,
    url: "/solutions/finance-and-controlling/",
  });

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
      />
      <PageClient />
    </>
  );
}
