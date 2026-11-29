export const validRoutes = [
  "/",
  "/blog/",
  "/case-studies/",
  "/whitepapers/",
  "/industry-reports/",
  "/about-us/",
  "/why-ascendus/",
  "/book-a-consultation/",
  "/careers/",
  "/contact/",
  "/legal/privacy/",
  "/sst-errors/",
  "/ascendus-partner/",
  "/partnership/",
  "/legal/terms/",
  "/legal/disclaimer/",
  "/trustcenter/",
  "/services/",
  "/solutions/",
];

// Dynamic routes that reuse CareersLayout's dark parallax hero (job
// description pages, the application form) need the same navbar theme as
// "/careers/" itself, but their slug can't be listed literally above.
// Every /services/* and /solutions/* page opens on the same dark hero, so
// they share the dark navbar theme too.
// Sample review pages under /sample/services/ open on the same dark hero as
// the real service pages.
const isDarkHeroSample = (pathname) => pathname.startsWith("/sample/services/");

export const isValidRoute = (pathname) =>
  validRoutes.includes(pathname) ||
  isDarkHeroSample(pathname) ||
  pathname.startsWith("/careers/") ||
  pathname.startsWith("/services/") ||
  pathname.startsWith("/solutions/");
