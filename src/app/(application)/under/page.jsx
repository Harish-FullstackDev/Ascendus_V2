import PageClient from "./PageClient";

export const metadata = {
  title: "Under Maintenance",
  description: "The Ascendus website is currently down for scheduled maintenance. We will be back shortly and appreciate your patience. Follow us for updates meanwhile.",
  alternates: { canonical: "/under/" },
  robots: { index: false, follow: false },
  openGraph: {
    type: "website",
    siteName: "Ascendus",
    locale: "en_US",
    title: "Under Maintenance | Ascendus",
    description: "The Ascendus website is currently down for scheduled maintenance. We will be back shortly and appreciate your patience. Follow us for updates meanwhile.",
    url: "/under/",
    images: [{ url: "/og-image.png?v=4", width: 1200, height: 630, alt: "Ascendus" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Under Maintenance | Ascendus",
    description: "The Ascendus website is currently down for scheduled maintenance. We will be back shortly and appreciate your patience. Follow us for updates meanwhile.",
    images: ["/og-image.png?v=4"],
  },
};

export default function Page() {
  return <PageClient />;
}
