import Brokenlink from '@/components/sstErrorPage/Brokenlink'
import Errors from '@/components/sstErrorPage/Errors'
import OppsPage from '@/components/sstErrorPage/OppsPage'
import SessionExpired from '@/components/sstErrorPage/SessionExpired'
import React from 'react'

export const metadata = {
  title: "Something Went Wrong",
  description: "Something went wrong while loading this Ascendus page. Your session may have expired or the link may be broken. Please try again or return to the homepage.",
  alternates: { canonical: "/sst-errors/" },
  robots: { index: false, follow: false },
  openGraph: {
    type: "website",
    siteName: "Ascendus",
    locale: "en_US",
    title: "Something Went Wrong | Ascendus",
    description: "Something went wrong while loading this Ascendus page. Your session may have expired or the link may be broken. Please try again or return to the homepage.",
    url: "/sst-errors/",
    images: [{ url: "/og-image.png?v=4", width: 1200, height: 630, alt: "Ascendus" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Something Went Wrong | Ascendus",
    description: "Something went wrong while loading this Ascendus page. Your session may have expired or the link may be broken. Please try again or return to the homepage.",
    images: ["/og-image.png?v=4"],
  },
};

const page = () => {
  return (
    <div>
      <SessionExpired />
      <OppsPage />
      <Brokenlink />
    </div>
  )
}

export default page
