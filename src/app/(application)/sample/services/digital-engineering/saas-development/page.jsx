import PageClient from "./PageClient";

// Sample page for review, kept out of the index. Once approved, move it to
// /services/digital-engineering/saas-development/.
export const metadata = {
  alternates: { canonical: "/services/digital-engineering/saas-development/" },
  title: "SaaS Product Development Services",
  description: "SaaS products need architecture, user and tenant management, security, analytics and continuous releases.",
  openGraph: {
    title: "SaaS Product Development Services | Ascendus",
    description: "SaaS products need architecture, user and tenant management, security, analytics and continuous releases.",
    url: "/services/digital-engineering/saas-development/",
    images: [{ url: "/og-image.png?v=4", width: 1200, height: 630, alt: "Ascendus" }],
  },
  robots: { index: false, follow: false },
};

export default function Page() {
  return <PageClient />;
}
