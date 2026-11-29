import Image from "next/image";
import Link from "next/link";

import Navbar from "@/components/Navbar/Navbar";
import Footer from "@/components/Footer/Footer";
import { NAV_SERVICE_COLUMNS, SOLUTIONS, flattenLinks } from "@/components/Navbar/menuLinks";
import headerImg from "@/assets/cta-bg.webp";
import { generateBreadcrumbSchema } from "@/lib/seo";
import { buildBreadcrumbItems } from "@/lib/breadcrumbs";

// Human-readable sitemap. Services and Solutions come from the navbar data so
// this page always lists the same pages as the menus; the rest are fixed.
// Industries are left out until their pages exist.
export const metadata = {
  title: "Sitemap",
  description: "Every page on the Ascendus website in one place: services, SAP solutions, company information, insights, careers and legal policies, grouped for quick access.",
  alternates: { canonical: "/sitemap/" },
  openGraph: {
    type: "website",
    siteName: "Ascendus",
    locale: "en_US",
    title: "Sitemap | Ascendus",
    description: "Every page on the Ascendus website in one place: services, SAP solutions, company information, insights, careers and legal policies, grouped for quick access.",
    url: "/sitemap/",
    images: [{ url: "/og-image.png?v=4", width: 1200, height: 630, alt: "Ascendus" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Sitemap | Ascendus",
    description: "Every page on the Ascendus website in one place: services, SAP solutions, company information, insights, careers and legal policies, grouped for quick access.",
    images: ["/og-image.png?v=4"],
  },
};

const SERVICE_GROUPS = NAV_SERVICE_COLUMNS.flat();

const SOLUTION_LINKS = flattenLinks(SOLUTIONS);

const SECTIONS = [
  {
    title: "Company",
    links: [
      { name: "Home", href: "/" },
      { name: "About Us", href: "/about-us/" },
      { name: "Why Ascendus", href: "/why-ascendus/" },
      { name: "Partnership", href: "/partnership/" },
      { name: "Partner Program", href: "/ascendus-partner/" },
      { name: "Trust Center", href: "/trustcenter/" },
    ],
  },
  {
    title: "Insights",
    links: [
      { name: "Blog", href: "/blog/" },
      { name: "Case Studies", href: "/case-studies/" },
      { name: "Industry Reports", href: "/industry-reports/" },
      { name: "Whitepapers", href: "/whitepapers/" },
    ],
  },
  {
    title: "Careers & Contact",
    links: [
      { name: "Careers", href: "/careers/" },
      { name: "Open Positions", href: "/careers/open-positions/" },
      { name: "Contact", href: "/contact/" },
      { name: "Book a Consultation", href: "/book-a-consultation/" },
    ],
  },
  {
    title: "Legal",
    links: [
      { name: "Privacy Policy", href: "/legal/privacy/" },
      { name: "Our Privacy Commitment", href: "/legal/privacyCommitment/" },
      { name: "Terms & Conditions", href: "/legal/terms/" },
      { name: "Security and Privacy Policy", href: "/legal/security/" },
      { name: "Cookie Policy", href: "/legal/cookies/" },
      { name: "Disclaimer", href: "/legal/disclaimer/" },
      { name: "Accessibility Statement", href: "/accessibility/" },
    ],
  },
];

const withSlash = (href) => (href.endsWith("/") ? href : `${href}/`);

function LinkList({ links }) {
  return (
    <ul className="flex flex-col gap-2.5">
      {links.map((link) => (
        <li key={link.href + link.name}>
          <Link
            href={withSlash(link.href)}
            className="text-[#55595E] text-base font-normal leading-[1.4] transition-colors hover:text-[#2D8EC5] hover:underline underline-offset-4"
          >
            {link.name}
          </Link>
        </li>
      ))}
    </ul>
  );
}

function SectionHeading({ children, count }) {
  return (
    <div className="flex items-baseline justify-between gap-4 border-b border-[#2E3033] pb-3">
      <h2 className="text-[#2E3033] text-2xl sm:text-[28px] font-medium">{children}</h2>
      {count ? <span className="text-sm font-normal text-[#8A9099]">{count} pages</span> : null}
    </div>
  );
}

export default function Page() {
  const serviceCount = SERVICE_GROUPS.reduce((sum, group) => sum + group.items.length + 1, 0) + 1;
  const breadcrumbSchema = generateBreadcrumbSchema(buildBreadcrumbItems("/sitemap/"));

  return (
    <div className="min-h-screen bg-white flex flex-col font-sans">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <Navbar />

      <section className="relative -mt-[64px] lg:-mt-[68px] overflow-hidden bg-[#10161d]">
        <Image src={headerImg} alt="" fill priority className="object-cover object-bottom" />
        <div className="absolute inset-0 bg-black/60" />
        <div className="relative px-8 sm:px-[64px] pt-[130px] sm:pt-[160px] pb-12 sm:pb-16">
          <p className="text-white/90 text-sm sm:text-lg uppercase tracking-wide font-light">Sitemap</p>
          <div className="mt-3 h-px w-full max-w-[640px] bg-white/40" />
          <h1 className="mt-6 text-white text-[28px] sm:text-4xl lg:text-5xl font-medium leading-tight">
            Every Page, in One Place.
          </h1>
        </div>
      </section>

      <main className="w-full px-8 sm:px-[64px] py-12 sm:py-16 flex flex-col gap-14 sm:gap-20">
        {/* Services */}
        <section aria-labelledby="sitemap-services" className="flex flex-col gap-8">
          <SectionHeading count={serviceCount}>
            <Link id="sitemap-services" href="/services/" className="hover:text-[#2D8EC5]">Services</Link>
          </SectionHeading>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-x-8 gap-y-10">
            {SERVICE_GROUPS.map((group) => (
              <div key={group.name} className="flex flex-col gap-4">
                <Link
                  href={withSlash(group.href)}
                  className="text-[#2E3033] text-lg font-semibold leading-snug border-l-[3px] border-[#2D8EC5] pl-3 transition-colors hover:text-[#2D8EC5]"
                >
                  {group.name}
                </Link>
                <div className="pl-[15px]">
                  <LinkList links={group.items} />
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Solutions */}
        <section aria-labelledby="sitemap-solutions" className="flex flex-col gap-8">
          <SectionHeading count={SOLUTION_LINKS.length + 1}>
            <Link id="sitemap-solutions" href="/solutions/" className="hover:text-[#2D8EC5]">Solutions</Link>
          </SectionHeading>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-x-8 gap-y-10">
            {SOLUTIONS.map((category) => (
              <div key={category.id} className="flex flex-col gap-4">
                <p className="text-[#2E3033] text-lg font-medium leading-snug border-l-[3px] border-[#2D8EC5] pl-3">
                  {category.name}
                </p>
                <div className="pl-[15px]">
                  <LinkList links={category.items} />
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Everything else */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-14">
          {SECTIONS.map((section) => (
            <section key={section.title} className="flex flex-col gap-6">
              <SectionHeading>{section.title}</SectionHeading>
              <LinkList links={section.links} />
            </section>
          ))}
        </div>

        <p className="text-sm font-normal text-[#8A9099]">
          Looking for something you cannot find?{" "}
          <Link href="/contact/" className="text-[#2D8EC5] underline underline-offset-2">Contact our team</Link>.
        </p>
      </main>

      <Footer />
    </div>
  );
}
