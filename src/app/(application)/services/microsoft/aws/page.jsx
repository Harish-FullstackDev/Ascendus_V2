import PageClient from "./PageClient";
import { generateBreadcrumbSchema, generateServiceSchema } from "@/lib/seo";
import { buildBreadcrumbItems } from "@/lib/breadcrumbs";

export const metadata = {
  alternates: { canonical: "/services/microsoft/aws/" },
  description: "Amazon Web Services consulting from certified solutions architects: EC2, S3, RDS, Lambda, VPC and CloudFront, designed for scale, security and cost efficiency.",
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "Ascendus",
    title: "AWS Cloud Services & Consulting | Ascendus",
    description: "Amazon Web Services consulting from certified solutions architects: EC2, S3, RDS, Lambda, VPC and CloudFront, designed for scale, security and cost efficiency.",
    url: "/services/microsoft/aws/",
    images: [{ url: "/og-image.png?v=4", width: 1200, height: 630, alt: "Ascendus" }],
  },
  title: "AWS Cloud Services & Consulting",
  twitter: {
    card: "summary_large_image",
    title: "AWS Cloud Services & Consulting | Ascendus",
    description: "Amazon Web Services consulting from certified solutions architects: EC2, S3, RDS, Lambda, VPC and CloudFront, designed for scale, security and cost efficiency.",
    images: ["/og-image.png?v=4"],
  },
};

export default function Page() {
  const breadcrumbSchema = generateBreadcrumbSchema(
    buildBreadcrumbItems("/services/microsoft/aws/")
  );
  const serviceSchema = generateServiceSchema({
    name: "Amazon Web Services (AWS)",
    description: metadata.description,
    url: "/services/microsoft/aws/",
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
