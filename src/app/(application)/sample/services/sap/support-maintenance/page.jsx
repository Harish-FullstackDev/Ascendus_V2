import PageClient from "./PageClient";

// Sample page for review, kept out of the index. Built in the site's own visual
// language; once approved, move it to /services/sap/support-maintenance/.
export const metadata = {
  alternates: { canonical: "/services/sap/support-maintenance/" },
  title: "SAP Support & Maintenance Services",
  description: "When SAP processes are disrupted, finance, procurement, supply chain and operations can be affected.",
  openGraph: {
    title: "SAP Support & Maintenance Services | Ascendus",
    description: "When SAP processes are disrupted, finance, procurement, supply chain and operations can be affected.",
    url: "/services/sap/support-maintenance/",
    images: [{ url: "/og-image.png?v=4", width: 1200, height: 630, alt: "Ascendus" }],
  },
  robots: { index: false, follow: false },
};

export default function Page() {
  return <PageClient />;
}
