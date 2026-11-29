import CandidateShell from "@/components/Careers/CandidateShell";
import SavedJobs from "@/components/Careers/SavedJobs";

// Per-candidate page with no public content, so it stays out of search.
export const metadata = {
  title: "Saved Jobs",
  description: "Review the Ascendus job postings you have saved, compare roles by location and work type, then apply when you are ready. They stay on your candidate account.",
  alternates: { canonical: "/careers/saved-jobs/" },
  robots: { index: false, follow: true },
  openGraph: {
    type: "website",
    siteName: "Ascendus",
    locale: "en_US",
    title: "Saved Jobs | Ascendus",
    description: "Review the Ascendus job postings you have saved, compare roles by location and work type, then apply when you are ready. They stay on your candidate account.",
    url: "/careers/saved-jobs/",
    images: [{ url: "/og-image.png?v=4", width: 1200, height: 630, alt: "Ascendus" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Saved Jobs | Ascendus",
    description: "Review the Ascendus job postings you have saved, compare roles by location and work type, then apply when you are ready. They stay on your candidate account.",
    images: ["/og-image.png?v=4"],
  },
};

export default function Page() {
  return (
    <CandidateShell>
      <SavedJobs />
    </CandidateShell>
  );
}
