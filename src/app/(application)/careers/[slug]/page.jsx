import PageClient from "./PageClient";
import { getJobBySlug, getOtherJobs } from "@/lib/jobs";
import { fitTitle, generateBreadcrumbSchema } from "@/lib/seo";
import { buildBreadcrumbItems } from "@/lib/breadcrumbs";

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const job = await getJobBySlug(slug);
  if (!job) {
    return {
      title: "Job Not Found",
      alternates: { canonical: `/careers/${slug}/` },
      robots: { index: false, follow: true },
    };
  }
  const title = job.location ? `${job.title}, ${job.location}` : job.title;
  const description =
    job.aboutJob && job.aboutJob.length > 157
      ? `${job.aboutJob.slice(0, 157)}...`
      : job.aboutJob || `${job.title} — apply for this role at Ascendus.`;
  return {
    title: fitTitle(title),
    description,
    alternates: { canonical: `/careers/${slug}/` },
    openGraph: {
      type: "website",
      siteName: "Ascendus",
      locale: "en_US",
      title: `${title} | Ascendus`,
      description,
      url: `/careers/${slug}/`,
      images: [{ url: "/og-image.png?v=4", width: 1200, height: 630, alt: "Ascendus" }],
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} | Ascendus`,
      description,
      images: ["/og-image.png?v=4"],
    },
  };
}

export default async function Page({ params }) {
  const { slug } = await params;
  const job = await getJobBySlug(slug);
  const otherJobs = job ? await getOtherJobs(job.slug) : [];

  let breadcrumbSchema = null;
  if (job) {
    const crumbs = buildBreadcrumbItems(`/careers/${slug}/`);
    crumbs[crumbs.length - 1].name = job.title;
    breadcrumbSchema = generateBreadcrumbSchema(crumbs);
  }

  return (
    <>
      {breadcrumbSchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
        />
      )}
      <PageClient job={job} otherJobs={otherJobs} />
    </>
  );
}
