import PageClient from "./PageClient";

// Sample page for review, kept out of the index. Built in the site's own visual
// language; once approved, move it to /services/sap/btp/.
export const metadata = {
  alternates: { canonical: "/services/sap/btp/" },
  title: "SAP Business Technology Platform Services",
  description: "Enterprise extensions should solve real process problems without unnecessary core complexity.",
  openGraph: {
    title: "SAP Business Technology Platform Services | Ascendus",
    description: "Enterprise extensions should solve real process problems without unnecessary core complexity.",
    url: "/services/sap/btp/",
    images: [{ url: "/og-image.png?v=4", width: 1200, height: 630, alt: "Ascendus" }],
  },
  robots: { index: false, follow: false },
};

export default function Page() {
  return <PageClient />;
}
