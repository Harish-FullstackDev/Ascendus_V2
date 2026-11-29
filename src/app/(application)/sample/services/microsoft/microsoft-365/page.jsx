import PageClient from "./PageClient";

// Sample page for review: kept out of the index. Once approved, move it to
// /services/microsoft/microsoft-365/ (replacing the ServiceComingSoon placeholder).
export const metadata = {
  alternates: { canonical: "/services/microsoft/microsoft-365/" },
  description: "Microsoft 365 services from Ascendus: assessment, Teams and SharePoint use cases, access considerations and adoption planning.",
  openGraph: {
    title: "Microsoft 365 | Ascendus",
    description: "Microsoft 365 services from Ascendus: assessment, Teams and SharePoint use cases, access considerations and adoption planning.",
    url: "/services/microsoft/microsoft-365/",
    images: [{ url: "/og-image.png?v=4", width: 1200, height: 630, alt: "Ascendus" }],
  },
  robots: { index: false, follow: false },
  title: "Microsoft 365",
};

export default function Page() {
  return <PageClient />;
}
