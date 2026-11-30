import PageClient from "./PageClient";
import { generateBreadcrumbSchema, generateServiceSchema } from "@/lib/seo";
import { buildBreadcrumbItems } from "@/lib/breadcrumbs";

const description =
  "Mobile app development for field teams, customers, suppliers and employees, with planned offline access, usability, integration and secure releases.";

export const metadata = {
  alternates: { canonical: "/services/digital-engineering/mobile-applications/" },
  description,
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "Ascendus",
    title: "Mobile App Development Services | Ascendus",
    description,
    url: "/services/digital-engineering/mobile-applications/",
    images: [{ url: "/og-image.png?v=4", width: 1200, height: 630, alt: "Ascendus" }],
  },
  title: "Mobile App Development Services",
  twitter: {
    card: "summary_large_image",
    title: "Mobile App Development Services | Ascendus",
    description,
    images: ["/og-image.png?v=4"],
  },
};

export default function Page() {
  const breadcrumbSchema = generateBreadcrumbSchema(buildBreadcrumbItems("/services/digital-engineering/mobile-applications/"));
  const serviceSchema = generateServiceSchema({
    name: "Mobile Application Development",
    description,
    url: "/services/digital-engineering/mobile-applications/",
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
