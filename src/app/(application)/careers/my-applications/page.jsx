import CandidateShell from "@/components/Careers/CandidateShell";
import MyApplications from "@/components/Careers/MyApplications";

// Per-candidate page with no public content, so it stays out of search.
export const metadata = {
  title: "My Applications",
  description: "Track the status of the job applications you have submitted to Ascendus, see where each one stands in the hiring process and what happens next as a candidate.",
  alternates: { canonical: "/careers/my-applications/" },
  robots: { index: false, follow: true },
  openGraph: {
    type: "website",
    siteName: "Ascendus",
    locale: "en_US",
    title: "My Applications | Ascendus",
    description: "Track the status of the job applications you have submitted to Ascendus, see where each one stands in the hiring process and what happens next as a candidate.",
    url: "/careers/my-applications/",
    images: [{ url: "/og-image.png?v=4", width: 1200, height: 630, alt: "Ascendus" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "My Applications | Ascendus",
    description: "Track the status of the job applications you have submitted to Ascendus, see where each one stands in the hiring process and what happens next as a candidate.",
    images: ["/og-image.png?v=4"],
  },
};

export default function Page() {
  return (
    <CandidateShell>
      <MyApplications />
    </CandidateShell>
  );
}
