import PageClient from "./PageClient";
import { generateBreadcrumbSchema, generateServiceSchema } from "@/lib/seo";
import { buildBreadcrumbItems } from "@/lib/breadcrumbs";

export const metadata = {
  alternates: { canonical: "/services/digital-engineering/web-applications/" },
  description: "A web application should simplify a process, give users the right information and integrate with supporting systems.",
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "Ascendus",
    title: "Web Application Development | Ascendus",
    description: "A web application should simplify a process, give users the right information and integrate with supporting systems.",
    url: "/services/digital-engineering/web-applications/",
    images: [{ url: "/og-image.png?v=4", width: 1200, height: 630, alt: "Ascendus" }],
  },
  title: "Web Application Development",
  twitter: {
    card: "summary_large_image",
    title: "Web Application Development | Ascendus",
    description: "A web application should simplify a process, give users the right information and integrate with supporting systems.",
    images: ["/og-image.png?v=4"],
  },
};

export default function Page() {
  const breadcrumbSchema = generateBreadcrumbSchema(
    buildBreadcrumbItems("/services/digital-engineering/web-applications/")
  );
  const serviceSchema = generateServiceSchema({
    name: "Web Application Development",
    description: metadata.description,
    url: "/services/digital-engineering/web-applications/",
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
