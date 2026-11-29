import PageClient from "./PageClient";
import { generateBreadcrumbSchema, generateServiceSchema } from "@/lib/seo";
import { buildBreadcrumbItems } from "@/lib/breadcrumbs";

export const metadata = {
  alternates: { canonical: "/services/sap/time-and-material/" },
  description: "SAP time and material (T&M) recording for project-based businesses: track hours and materials, calculate costs and flow approved work straight into billing.",
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "Ascendus",
    title: "SAP Time & Material Tracking for Projects | Ascendus",
    description: "SAP time and material (T&M) recording for project-based businesses: track hours and materials, calculate costs and flow approved work straight into billing.",
    url: "/services/sap/time-and-material/",
    images: [{ url: "/og-image.png?v=4", width: 1200, height: 630, alt: "Ascendus" }],
  },
  title: "SAP Time & Material Tracking for Projects",
  twitter: {
    card: "summary_large_image",
    title: "SAP Time & Material Tracking for Projects | Ascendus",
    description: "SAP time and material (T&M) recording for project-based businesses: track hours and materials, calculate costs and flow approved work straight into billing.",
    images: ["/og-image.png?v=4"],
  },
};

export default function Page() {
  const breadcrumbSchema = generateBreadcrumbSchema(
    buildBreadcrumbItems("/services/sap/time-and-material/")
  );
  const serviceSchema = generateServiceSchema({
    name: "SAP Time & Material (T&M)",
    description: metadata.description,
    url: "/services/sap/time-and-material/",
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
