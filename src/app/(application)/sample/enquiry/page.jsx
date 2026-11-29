import PageClient from "./PageClient";

// Sample page for review: kept out of the index.
export const metadata = {
  title: "Enquiry (Sample)",
  description: "Sample enquiry page for review. Tell Ascendus about your business challenge and the right specialist will review your enquiry and get back to you shortly.",
  alternates: { canonical: "/sample/enquiry/" },
  robots: { index: false, follow: false },
  openGraph: {
    type: "website",
    siteName: "Ascendus",
    locale: "en_US",
    title: "Enquiry (Sample) | Ascendus",
    description: "Sample enquiry page for review. Tell Ascendus about your business challenge and the right specialist will review your enquiry and get back to you shortly.",
    url: "/sample/enquiry/",
    images: [{ url: "/og-image.png?v=4", width: 1200, height: 630, alt: "Ascendus" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Enquiry (Sample) | Ascendus",
    description: "Sample enquiry page for review. Tell Ascendus about your business challenge and the right specialist will review your enquiry and get back to you shortly.",
    images: ["/og-image.png?v=4"],
  },
};

export default function Page() {
  return <PageClient />;
}
