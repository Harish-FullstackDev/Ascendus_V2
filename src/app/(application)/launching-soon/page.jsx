import LaunchingSoon from "@/components/LaunchingSoon/LaunchingSoon";

export const metadata = {
  title: "Launching Soon",
  description: "Ascendus is launching something new. This page is a placeholder while it is prepared; sign up to be notified as soon as it is live and ready to explore.",
  alternates: { canonical: "/launching-soon/" },
  robots: { index: false, follow: false },
  openGraph: {
    type: "website",
    siteName: "Ascendus",
    locale: "en_US",
    title: "Launching Soon | Ascendus",
    description: "Ascendus is launching something new. This page is a placeholder while it is prepared; sign up to be notified as soon as it is live and ready to explore.",
    url: "/launching-soon/",
    images: [{ url: "/og-image.png?v=4", width: 1200, height: 630, alt: "Ascendus" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Launching Soon | Ascendus",
    description: "Ascendus is launching something new. This page is a placeholder while it is prepared; sign up to be notified as soon as it is live and ready to explore.",
    images: ["/og-image.png?v=4"],
  },
};

export default function Page() {
    return <LaunchingSoon />;
}

