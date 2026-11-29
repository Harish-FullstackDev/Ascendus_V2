import PageClient from "./PageClient";
import { generateBreadcrumbSchema, generateServiceSchema } from "@/lib/seo";
import { buildBreadcrumbItems } from "@/lib/breadcrumbs";

export const metadata = {
  alternates: { canonical: "/services/digital-engineering/ui-ux-design/" },
  description: "UI/UX design services covering user research, wireframing, prototyping, visual design and usability testing for intuitive enterprise and customer-facing apps.",
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "Ascendus",
    title: "UI/UX Design Services in Saudi Arabia & UAE | Ascendus",
    description: "UI/UX design services covering user research, wireframing, prototyping, visual design and usability testing for intuitive enterprise and customer-facing apps.",
    url: "/services/digital-engineering/ui-ux-design/",
    images: [{ url: "/og-image.png?v=4", width: 1200, height: 630, alt: "Ascendus" }],
  },
  title: "UI/UX Design Services in Saudi Arabia & UAE",
  twitter: {
    card: "summary_large_image",
    title: "UI/UX Design Services in Saudi Arabia & UAE | Ascendus",
    description: "UI/UX design services covering user research, wireframing, prototyping, visual design and usability testing for intuitive enterprise and customer-facing apps.",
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
