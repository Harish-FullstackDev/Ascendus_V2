import PageClient from "./PageClient";
import { generateBreadcrumbSchema } from "@/lib/seo";
import { buildBreadcrumbItems } from "@/lib/breadcrumbs";

export const metadata = {
  title: "Job Application",
  description: "Submit your application for an open role at Ascendus. Share your experience, upload your CV and tell us what you would bring to the team and the role you chose.",
  alternates: { canonical: "/careers/apply/" },
  robots: { index: false, follow: true },
  openGraph: {
    type: "website",
    siteName: "Ascendus",
    locale: "en_US",
    title: "Job Application | Ascendus",
    description: "Submit your application for an open role at Ascendus. Share your experience, upload your CV and tell us what you would bring to the team and the role you chose.",
    url: "/careers/apply/",
    images: [{ url: "/og-image.png?v=4", width: 1200, height: 630, alt: "Ascendus" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Job Application | Ascendus",
    description: "Submit your application for an open role at Ascendus. Share your experience, upload your CV and tell us what you would bring to the team and the role you chose.",
    images: ["/og-image.png?v=4"],
  },
};

export default function Page() {
  const breadcrumbSchema = generateBreadcrumbSchema(buildBreadcrumbItems("/careers/apply/"));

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
