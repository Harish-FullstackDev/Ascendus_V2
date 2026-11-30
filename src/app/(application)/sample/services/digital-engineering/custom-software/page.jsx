import PageClient from "./PageClient";

// Sample page for review, kept out of the index. Built in the site's own visual
// language; once approved, move it to /services/digital-engineering/custom-software/.
export const metadata = {
  alternates: { canonical: "/services/digital-engineering/custom-software/" },
  title: "Custom Software Development Services",
  description: "Custom applications can help when generic software does not fit the process or integration requirement.",
  openGraph: {
    title: "Custom Software Development Services | Ascendus",
    description: "Custom applications can help when generic software does not fit the process or integration requirement.",
    url: "/services/digital-engineering/custom-software/",
    images: [{ url: "/og-image.png?v=4", width: 1200, height: 630, alt: "Ascendus" }],
  },
  robots: { index: false, follow: false },
};

export default function Page() {
  return <PageClient />;
}
