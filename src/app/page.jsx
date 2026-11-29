import PageClient from "./PageClient";

export const metadata = {
  title: { absolute: "Ascendus | Enterprise SAP & IT Consulting in KSA & UAE" },
  description: "Ascendus designs, builds and runs enterprise technology in Saudi Arabia, the UAE and India: SAP, e-invoicing, cloud, data, AI, security and managed services.",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: "Ascendus",
    locale: "en_US",
    title: "Ascendus | Enterprise SAP & IT Consulting in KSA & UAE",
    description: "Ascendus designs, builds and runs enterprise technology in Saudi Arabia, the UAE and India: SAP, e-invoicing, cloud, data, AI, security and managed services.",
    url: "/",
    images: [{ url: "/og-image.png?v=4", width: 1200, height: 630, alt: "Ascendus" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Ascendus | Enterprise SAP & IT Consulting in KSA & UAE",
    description: "Ascendus designs, builds and runs enterprise technology in Saudi Arabia, the UAE and India: SAP, e-invoicing, cloud, data, AI, security and managed services.",
    images: ["/og-image.png?v=4"],
  },
};

export default function Page() {
    return <PageClient />;
}
