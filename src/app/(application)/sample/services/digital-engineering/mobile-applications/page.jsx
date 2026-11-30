import PageClient from "./PageClient";

// Sample page for review, kept out of the index. Once approved, move it to
// /services/digital-engineering/mobile-applications/.
export const metadata = {
  alternates: { canonical: "/services/digital-engineering/mobile-applications/" },
  title: "Mobile Application Development Services",
  description: "Mobile apps can support field teams, customers, suppliers and employees when access, usability and integration are planned.",
  openGraph: {
    title: "Mobile Application Development Services | Ascendus",
    description: "Mobile apps can support field teams, customers, suppliers and employees when access, usability and integration are planned.",
    url: "/services/digital-engineering/mobile-applications/",
    images: [{ url: "/og-image.png?v=4", width: 1200, height: 630, alt: "Ascendus" }],
  },
  robots: { index: false, follow: false },
};

export default function Page() {
  return <PageClient />;
}
