import PageClient from "./PageClient";
import { generateBreadcrumbSchema, generateServiceSchema } from "@/lib/seo";
import { buildBreadcrumbItems } from "@/lib/breadcrumbs";

export const metadata = {
  alternates: { canonical: "/services/digital-transformation/cybersecurity/" },
  description: "Cybersecurity solutions: posture assessment across identity, endpoints, cloud, applications and data, access reviews, backup and recovery, supplier access and a remediation roadmap.",
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "Ascendus",
    title: "Cybersecurity Services in Saudi Arabia & UAE | Ascendus",
    description: "Cybersecurity solutions: posture assessment across identity, endpoints, cloud, applications and data, access reviews, backup and recovery, supplier access and a remediation roadmap.",
    url: "/services/digital-transformation/cybersecurity/",
    images: [{ url: "/og-image.png?v=4", width: 1200, height: 630, alt: "Ascendus" }],
  },
  title: "Cybersecurity Services in Saudi Arabia & UAE",
  twitter: {
    card: "summary_large_image",
    title: "Cybersecurity Services in Saudi Arabia & UAE | Ascendus",
    description: "Cybersecurity solutions: posture assessment across identity, endpoints, cloud, applications and data, access reviews, backup and recovery, supplier access and a remediation roadmap.",
    images: ["/og-image.png?v=4"],
  },
};

export default function Page() {
  const breadcrumbSchema = generateBreadcrumbSchema(
    buildBreadcrumbItems("/services/digital-transformation/cybersecurity/")
  );
  const serviceSchema = generateServiceSchema({
    name: "Cybersecurity Solutions",
    description: metadata.description,
    url: "/services/digital-transformation/cybersecurity/",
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
