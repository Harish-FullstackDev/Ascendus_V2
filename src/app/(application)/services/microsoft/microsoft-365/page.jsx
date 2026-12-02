import PageClient from "./PageClient";
import { generateBreadcrumbSchema, generateServiceSchema } from "@/lib/seo";
import { buildBreadcrumbItems } from "@/lib/breadcrumbs";

const description =
  "Productivity platforms create value when collaboration, information management and security reflect how people work. Microsoft 365 assessment and adoption.";

export const metadata = {
  alternates: { canonical: "/services/microsoft/microsoft-365/" },
  description,
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "Ascendus",
    title: "Microsoft 365 Solutions & Adoption | Ascendus",
    description,
    url: "/services/microsoft/microsoft-365/",
    images: [{ url: "/og-image.png?v=4", width: 1200, height: 630, alt: "Ascendus" }],
  },
  title: "Microsoft 365 Solutions & Adoption",
  twitter: {
    card: "summary_large_image",
    title: "Microsoft 365 Solutions & Adoption | Ascendus",
    description,
    images: ["/og-image.png?v=4"],
  },
};

export default function Page() {
  const breadcrumbSchema = generateBreadcrumbSchema(buildBreadcrumbItems("/services/microsoft/microsoft-365/"));
  const serviceSchema = generateServiceSchema({
    name: "Microsoft 365 Solutions & Adoption",
    description,
    url: "/services/microsoft/microsoft-365/",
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
