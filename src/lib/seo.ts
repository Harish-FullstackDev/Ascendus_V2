/**
 * SEO Utility for generating JSON-LD Structured Data
 * Target: Enterprise search intent for IT and SAP consulting services.
 */

import { InquiryOrigin } from "@/types/database.types";
import { SITE_URL } from "@/lib/siteUrl";
import { SERVICES, SOLUTIONS } from "@/components/Navbar/menuLinks";

// serviceType for a page, taken from the menu category it sits under
// (e.g. /services/sap/ariba → "SAP", /solutions/procurement → "Supply Spend Management"),
// so each Service schema describes its own area instead of one shared label.
const categoryForPath = (url: string): string | undefined => {
  const path = url.replace(/^https?:\/\/[^/]+/, "").replace(/\/$/, "");
  for (const [kind, categories] of [["Services", SERVICES], ["Solutions", SOLUTIONS]] as const) {
    for (const category of categories as any[]) {
      const links = category.items.flatMap((item: any) => (item.children ? item.children : [item]));
      if (links.some((link: any) => link.href === path)) return `${category.name} ${kind}`;
    }
  }
  return undefined;
};

// Metadata title for content pages (blog, case study, whitepaper, report).
// The root layout appends " | Ascendus" (11 characters);
// when that would push the <title> past 60 characters, the title is used on
// its own so search results don't cut it off.
const TITLE_SUFFIX_LENGTH = " | Ascendus".length;
export const fitTitle = (title: string) =>
  title.length + TITLE_SUFFIX_LENGTH <= 60 ? title : { absolute: title };

// Absolute URL for a file or remote resource (images, logos): left as given.
const absolute = (url: string) => (url.startsWith("http") ? url : `${SITE_URL}${url}`);

// Absolute URL for a page on this site, with the trailing slash the canonical
// URLs use (trailingSlash is on), so schema URLs never point at a 308 redirect.
// Paths ending in a file extension, or carrying a query or hash, are left alone.
export const pageUrl = (url: string) => {
  const full = absolute(url);
  if (!full.startsWith(SITE_URL)) return full;
  const path = full.slice(SITE_URL.length);
  if (path.endsWith("/") || /[?#]/.test(path) || /\.[a-z0-9]+$/i.test(path)) return full;
  return `${full}/`;
};

const ORG_ID = `${SITE_URL}/#organization`;

export const generateOrganizationSchema = () => {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": ORG_ID,
    "name": "Ascendus",
    "url": `${SITE_URL}/`,
    "logo": `${SITE_URL}/logo.png`,
    "description": "Ascendus is a premium enterprise IT and SAP consulting firm providing digital transformation, cloud managed services, and S/4HANA migration across the UAE, Saudi Arabia, and the GCC.",
    // Riyadh: AboutUs/WhereWeWork.jsx. India: the map link in
    // Contact-us/WhereverYourBusinessTakesYou.jsx.
    "address": [
      {
        "@type": "PostalAddress",
        "streetAddress": "7731 King Saud Ibn Abdulaziz Saud, 2839 Al Murabba Dist.",
        "addressLocality": "Riyadh",
        "postalCode": "12624",
        "addressCountry": "SA"
      },
      {
        "@type": "PostalAddress",
        "streetAddress": "#192, Kamaraj Salai",
        "addressLocality": "Puducherry",
        "postalCode": "605013",
        "addressCountry": "IN"
      }
    ],
    "sameAs": [
      "https://www.linkedin.com/company/ascendus-company/",
      "https://www.instagram.com/ascendus.ksa",
      "https://x.com/ascendus_ksa"
    ],
    "contactPoint": [
      {
        "@type": "ContactPoint",
        "telephone": "+966573956334",
        "email": "info@ascendus.sa",
        "contactType": "customer service",
        "areaServed": ["AE", "SA", "BH", "QA", "OM", "KW"],
        "availableLanguage": ["en", "ar"]
      }
    ]
  };
};

export const generateWebsiteSchema = () => {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${SITE_URL}/#website`,
    "name": "Ascendus",
    "url": `${SITE_URL}/`,
    "inLanguage": "en",
    "publisher": { "@id": ORG_ID }
  };
};

// Crumbs with no page of their own (item: null, e.g. "What We Do", "Legal") are
// left out: Google expects every ListItem except the last to link to a real URL.
export const generateBreadcrumbSchema = (crumbs: { name: string; item: string | null }[]) => {
  const linked = crumbs.filter((crumb) => crumb.item);
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": linked.map((crumb, index) => ({
      "@type": "ListItem",
      "position": index + 1,
      "name": crumb.name,
      "item": pageUrl(crumb.item!)
    }))
  };
};

export const generateServiceSchema = (service: { name: string; description: string; url: string; category?: string }) => {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    "serviceType": service.category || categoryForPath(service.url) || "IT Consulting",
    "provider": {
      "@type": "Organization",
      "@id": ORG_ID,
      "name": "Ascendus",
      "url": `${SITE_URL}/`
    },
    "name": service.name,
    "description": service.description,
    "url": pageUrl(service.url),
    "areaServed": [
      { "@type": "Country", "name": "Saudi Arabia" },
      { "@type": "Country", "name": "United Arab Emirates" },
      { "@type": "Country", "name": "Qatar" },
      { "@type": "Country", "name": "Oman" },
      { "@type": "Country", "name": "Kuwait" },
      { "@type": "Country", "name": "Bahrain" }
    ]
  };
};

export const generateArticleSchema = (article: {
  title: string;
  description?: string;
  url: string;
  image?: string | null;
  author?: string | null;
  datePublished?: string | null;
  type?: "Article" | "BlogPosting" | "Report";
}) => ({
  "@context": "https://schema.org",
  "@type": article.type || "Article",
  "headline": article.title,
  "description": article.description,
  "url": pageUrl(article.url),
  "mainEntityOfPage": pageUrl(article.url),
  "image": absolute(article.image || "/og-image.png?v=4"),
  ...(article.datePublished ? { "datePublished": article.datePublished } : {}),
  "author": article.author
    ? { "@type": "Person", "name": article.author }
    : { "@type": "Organization", "name": "Ascendus" },
  "publisher": {
    "@type": "Organization",
    "name": "Ascendus",
    "logo": { "@type": "ImageObject", "url": `${SITE_URL}/logo.png` }
  }
});

export const generateJobPostingSchema = (job: {
  title: string;
  aboutJob?: string;
  responsibilities?: string[];
  qualifications?: string[];
  location?: string;
  typeOfWork?: string;
  modeOfWork?: string;
  postedAt?: string | null;
  closesOn?: string | null;
  slug: string;
}) => {
  const description = [
    job.aboutJob,
    job.responsibilities?.length ? `Responsibilities: ${job.responsibilities.join("; ")}` : "",
    job.qualifications?.length ? `Qualifications: ${job.qualifications.join("; ")}` : "",
  ].filter(Boolean).join("\n\n");
  const type = (job.typeOfWork || "").toLowerCase();
  const employmentType = type.includes("part") ? "PART_TIME"
    : type.includes("contract") ? "CONTRACTOR"
    : type.includes("intern") ? "INTERN"
    : type.includes("full") ? "FULL_TIME" : undefined;
  return {
    "@context": "https://schema.org",
    "@type": "JobPosting",
    "title": job.title,
    "description": description || job.title,
    ...(job.postedAt ? { "datePosted": job.postedAt } : {}),
    ...(job.closesOn ? { "validThrough": job.closesOn } : {}),
    ...(employmentType ? { "employmentType": employmentType } : {}),
    ...((job.modeOfWork || "").toLowerCase().includes("remote") ? { "jobLocationType": "TELECOMMUTE" } : {}),
    "hiringOrganization": {
      "@type": "Organization",
      "name": "Ascendus",
      "sameAs": `${SITE_URL}/`,
      "logo": `${SITE_URL}/logo.png`
    },
    ...(job.location ? {
      "jobLocation": { "@type": "Place", "address": { "@type": "PostalAddress", "addressLocality": job.location } }
    } : {}),
    "url": pageUrl(`/careers/${job.slug}/`)
  };
};
