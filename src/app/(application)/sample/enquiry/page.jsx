import PageClient from "./PageClient";

// Sample page for review: kept out of the index.
export const metadata = {
  alternates: { canonical: "/sample/enquiry/" },
  description: "Tell Ascendus about your business challenge and the right specialist will get back to you.",
  robots: { index: false, follow: false },
  title: "Enquiry",
};

export default function Page() {
  return <PageClient />;
}
