import DisclaimerContent from '@/components/Disclaimer/DisclaimerContent'
import Navbar from '@/components/Navbar/Navbar'
import Footer from '@/components/Footer/Footer'
import React from 'react'
import { generateBreadcrumbSchema } from "@/lib/seo";
import { buildBreadcrumbItems } from "@/lib/breadcrumbs";

export const metadata = {
  title: "Disclaimer",
  description: "The disclaimer governing use of information published on the Ascendus website, including accuracy of content, limitation of liability and third-party links.",
  alternates: { canonical: "/legal/disclaimer/" },
  openGraph: {
    type: "website",
    siteName: "Ascendus",
    locale: "en_US",
    title: "Disclaimer | Ascendus",
    description: "The disclaimer governing use of information published on the Ascendus website, including accuracy of content, limitation of liability and third-party links.",
    url: "/legal/disclaimer/",
    images: [{ url: "/og-image.png?v=4", width: 1200, height: 630, alt: "Ascendus" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Disclaimer | Ascendus",
    description: "The disclaimer governing use of information published on the Ascendus website, including accuracy of content, limitation of liability and third-party links.",
    images: ["/og-image.png?v=4"],
  },
};

const page = () => {
  const breadcrumbSchema = generateBreadcrumbSchema(buildBreadcrumbItems("/legal/disclaimer/"));

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <div>
        <Navbar />
        <DisclaimerContent />
        <Footer />
      </div>
    </>
  )
}

export default page
