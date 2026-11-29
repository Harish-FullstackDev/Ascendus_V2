import PageClient from "./PageClient";

// Confirmation page shown after a form is submitted: kept out of search
// results and the sitemap.
export const metadata = {
  title: "Thank You",
  description: "Thank you for contacting Ascendus. Your enquiry has been received and a specialist from the relevant practice will be in touch shortly to discuss next steps.",
  alternates: { canonical: "/thank-you/" },
  robots: { index: false, follow: true },
  openGraph: {
    type: "website",
    siteName: "Ascendus",
    locale: "en_US",
    title: "Thank You | Ascendus",
    description: "Thank you for contacting Ascendus. Your enquiry has been received and a specialist from the relevant practice will be in touch shortly to discuss next steps.",
    url: "/thank-you/",
    images: [{ url: "/og-image.png?v=4", width: 1200, height: 630, alt: "Ascendus" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Thank You | Ascendus",
    description: "Thank you for contacting Ascendus. Your enquiry has been received and a specialist from the relevant practice will be in touch shortly to discuss next steps.",
    images: ["/og-image.png?v=4"],
  },
};

export default function Page() {
  return <PageClient />;
}
