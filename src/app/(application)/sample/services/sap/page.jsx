import PageClient from "./PageClient";

// Sample page for review, kept out of the index. Built in the site's own visual
// language; once approved, move it to /services/sap/.
export const metadata = {
  alternates: { canonical: "/services/sap/" },
  title: "SAP Consulting & Services in GCC",
  description:
    "Your ERP should help the business operate with clarity, control and agility. Ascendus supports SAP planning, implementation, migration, integration, application management and optimisation.",
  openGraph: {
    title: "SAP Consulting & Services in GCC | Ascendus",
    description:
      "Ascendus supports SAP planning, implementation, migration, integration, application management and optimisation.",
    url: "/services/sap/",
    images: [{ url: "/og-image.png?v=4", width: 1200, height: 630, alt: "Ascendus" }],
  },
  robots: { index: false, follow: false },
};

export default function Page() {
  return <PageClient />;
}
