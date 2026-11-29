import PageClient from "./PageClient";
import { generateBreadcrumbSchema } from "@/lib/seo";
import { buildBreadcrumbItems } from "@/lib/breadcrumbs";

export const metadata = {
  title: "Become a Partner: Partner Program",
  description: "Apply to the Ascendus partner program. Review the qualification criteria and engagement model, submit your details, and see the next steps for new partners.",
  alternates: { canonical: "/ascendus-partner/" },
  openGraph: {
    type: "website",
    siteName: "Ascendus",
    locale: "en_US",
    title: "Become a Partner: Partner Program | Ascendus",
    description: "Apply to the Ascendus partner program. Review the qualification criteria and engagement model, submit your details, and see the next steps for new partners.",
    url: "/ascendus-partner/",
    images: [{ url: "/og-image.png?v=4", width: 1200, height: 630, alt: "Ascendus" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Become a Partner: Partner Program | Ascendus",
    description: "Apply to the Ascendus partner program. Review the qualification criteria and engagement model, submit your details, and see the next steps for new partners.",
    images: ["/og-image.png?v=4"],
  },
};

export default function Page() {
  const breadcrumbSchema = generateBreadcrumbSchema(buildBreadcrumbItems("/ascendus-partner/"));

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
