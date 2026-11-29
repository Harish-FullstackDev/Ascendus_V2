import PageClient from "./PageClient";
import { generateBreadcrumbSchema, generateServiceSchema } from "@/lib/seo";
import { buildBreadcrumbItems } from "@/lib/breadcrumbs";

export const metadata = {
  alternates: { canonical: "/services/microsoft/dynamics-365/" },
  description: "Microsoft Dynamics 365 Business Central implementation using the Sure Step methodology, from implementation strategy and configuration to guided setup.",
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "Ascendus",
    title: "Dynamics 365 Business Central Implementation | Ascendus",
    description: "Microsoft Dynamics 365 Business Central implementation using the Sure Step methodology, from implementation strategy and configuration to guided setup.",
    url: "/services/microsoft/dynamics-365/",
    images: [{ url: "/og-image.png?v=4", width: 1200, height: 630, alt: "Ascendus" }],
  },
  title: "Dynamics 365 Business Central Implementation",
  twitter: {
    card: "summary_large_image",
    title: "Dynamics 365 Business Central Implementation | Ascendus",
    description: "Microsoft Dynamics 365 Business Central implementation using the Sure Step methodology, from implementation strategy and configuration to guided setup.",
    images: ["/og-image.png?v=4"],
  },
};

export default function Page() {
  const breadcrumbSchema = generateBreadcrumbSchema(
    buildBreadcrumbItems("/services/microsoft/dynamics-365/")
  );
  const serviceSchema = generateServiceSchema({
    name: "Microsoft Dynamics 365 Business Central Implementation",
    description: metadata.description,
    url: "/services/microsoft/dynamics-365/",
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
