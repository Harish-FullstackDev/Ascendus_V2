import PageClient from "./PageClient";
import { generateBreadcrumbSchema, generateServiceSchema } from "@/lib/seo";
import { buildBreadcrumbItems } from "@/lib/breadcrumbs";

export const metadata = {
  alternates: { canonical: "/services/digital-engineering/ui-ux-design/" },
  description: "Enterprise software can reflect system complexity rather than the user's actual task. Research, journey mapping, information architecture, wireframes, design systems and usability review.",
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "Ascendus",
    title: "UI UX Design Services for Enterprise Applications | Ascendus",
    description: "Enterprise software can reflect system complexity rather than the user's actual task. Research, journey mapping, information architecture, wireframes, design systems and usability review.",
    url: "/services/digital-engineering/ui-ux-design/",
    images: [{ url: "/og-image.png?v=4", width: 1200, height: 630, alt: "Ascendus" }],
  },
  title: "UI UX Design Services for Enterprise Applications",
  twitter: {
    card: "summary_large_image",
    title: "UI UX Design Services for Enterprise Applications | Ascendus",
    description: "Enterprise software can reflect system complexity rather than the user's actual task. Research, journey mapping, information architecture, wireframes, design systems and usability review.",
    images: ["/og-image.png?v=4"],
  },
};

export default function Page() {
  const breadcrumbSchema = generateBreadcrumbSchema(
    buildBreadcrumbItems("/services/digital-engineering/ui-ux-design/")
  );
  const serviceSchema = generateServiceSchema({
    name: "UI/UX Design",
    description: metadata.description,
    url: "/services/digital-engineering/ui-ux-design/",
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
