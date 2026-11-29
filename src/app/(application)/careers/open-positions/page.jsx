import PageClient from "./PageClient";
import { generateBreadcrumbSchema } from "@/lib/seo";
import { buildBreadcrumbItems } from "@/lib/breadcrumbs";

export const metadata = {
  title: { absolute: "Open Positions at Ascendus" },
  description: "Search open roles at Ascendus by department, location, experience level and work type, across SAP, cloud, data, engineering and delivery teams. Apply online.",
  alternates: { canonical: "/careers/open-positions/" },
  openGraph: {
    type: "website",
    siteName: "Ascendus",
    locale: "en_US",
    title: "Open Positions at Ascendus",
    description: "Search open roles at Ascendus by department, location, experience level and work type, across SAP, cloud, data, engineering and delivery teams. Apply online.",
    url: "/careers/open-positions/",
    images: [{ url: "/og-image.png?v=4", width: 1200, height: 630, alt: "Ascendus" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Open Positions at Ascendus",
    description: "Search open roles at Ascendus by department, location, experience level and work type, across SAP, cloud, data, engineering and delivery teams. Apply online.",
    images: ["/og-image.png?v=4"],
  },
};

export default function Page() {
  const breadcrumbSchema = generateBreadcrumbSchema(buildBreadcrumbItems("/careers/open-positions/"));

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
