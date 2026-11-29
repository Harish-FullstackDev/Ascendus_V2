import TermsContent from '@/components/TermsOfService/TermsContent'
import Navbar from '@/components/Navbar/Navbar'
import Footer from '@/components/Footer/Footer'
import React from 'react'
import { generateBreadcrumbSchema } from "@/lib/seo";
import { buildBreadcrumbItems } from "@/lib/breadcrumbs";

export const metadata = {
  title: "Terms & Conditions",
  description: "The terms governing your use of the Ascendus website, including acceptable use, intellectual property rights, limitation of liability and governing law.",
  alternates: { canonical: "/legal/terms/" },
  openGraph: {
    type: "website",
    siteName: "Ascendus",
    locale: "en_US",
    title: "Terms & Conditions | Ascendus",
    description: "The terms governing your use of the Ascendus website, including acceptable use, intellectual property rights, limitation of liability and governing law.",
    url: "/legal/terms/",
    images: [{ url: "/og-image.png?v=4", width: 1200, height: 630, alt: "Ascendus" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Terms & Conditions | Ascendus",
    description: "The terms governing your use of the Ascendus website, including acceptable use, intellectual property rights, limitation of liability and governing law.",
    images: ["/og-image.png?v=4"],
  },
};

const page = () => {
  const breadcrumbSchema = generateBreadcrumbSchema(buildBreadcrumbItems("/legal/terms/"));

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <div>
        <Navbar />
        <TermsContent />
        <Footer />
      </div>
    </>
  )
}

export default page