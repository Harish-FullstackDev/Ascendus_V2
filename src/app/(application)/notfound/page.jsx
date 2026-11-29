import Errors from '@/components/sstErrorPage/Errors'
import React from 'react'

export const metadata = {
  title: "Page Not Found",
  description: "The page you are looking for could not be found on the Ascendus website. It may have moved or no longer exist. Return to the homepage or browse our services.",
  alternates: { canonical: "/notfound/" },
  robots: { index: false, follow: false },
  openGraph: {
    type: "website",
    siteName: "Ascendus",
    locale: "en_US",
    title: "Page Not Found | Ascendus",
    description: "The page you are looking for could not be found on the Ascendus website. It may have moved or no longer exist. Return to the homepage or browse our services.",
    url: "/notfound/",
    images: [{ url: "/og-image.png?v=4", width: 1200, height: 630, alt: "Ascendus" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Page Not Found | Ascendus",
    description: "The page you are looking for could not be found on the Ascendus website. It may have moved or no longer exist. Return to the homepage or browse our services.",
    images: ["/og-image.png?v=4"],
  },
};

const page = () => {
  return (
    <div>
       <Errors />
    </div>
  )
}

export default page
