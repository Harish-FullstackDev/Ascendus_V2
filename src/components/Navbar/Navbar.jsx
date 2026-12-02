"use client";

import React, { useState, useEffect, useLayoutEffect, useRef } from "react";
import { IoMdMenu, IoMdClose } from "react-icons/io";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import logoOnDark from "../../assets/Navbar/Ascendus_Secondary_logo.png";
import logoOnLight from "../../assets/Navbar/Ascendus_Primary_Logo.png";
import chevronDown from "../../assets/Navbar/chevron-down.svg";
import { isValidRoute } from "../Constants/Routes/routes";
import CalendlyModal from "../CommonComponents/CommonCalendy";
import { NAV_LINKS, navMegaLinks, navMenuItems } from "./menuLinks";

const trimSlash = (path) => (path && path.length > 1 ? path.replace(/\/+$/, "") : path || "/");

// Is the current page this link, or somewhere under it?
const isUnder = (pathname, href) => {
  const here = trimSlash(pathname);
  const target = trimSlash(href);
  return target === "/" ? here === "/" : here === target || here.startsWith(`${target}/`);
};

const isEntryActive = (entry, pathname) =>
  (entry.match ?? [entry.href]).some((href) => isUnder(pathname, href)) ||
  navMegaLinks(entry).some((link) => isUnder(pathname, link.href));

// Figma's 24px chevron asset, used as a mask so it takes the text colour
// (white, the link-on-dark blue, or dark on the scrolled navbar).
const Chevron = ({ open, className = "size-6" }) => (
  <span
    aria-hidden="true"
    className={`${className} shrink-0 bg-current transition-transform duration-300 ${open ? "rotate-180" : ""}`}
    style={{
      maskImage: `url(${chevronDown.src})`,
      WebkitMaskImage: `url(${chevronDown.src})`,
      maskSize: "100% 100%",
      WebkitMaskSize: "100% 100%",
    }}
  />
);

// Figma's 16px chevron-right on the Services category rows (2px stroke).
const ChevronRight = () => (
  <svg aria-hidden="true" viewBox="0 0 16 16" fill="none" className="size-4 shrink-0">
    <path d="M6 4l4 4-4 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

// Services groups in category-list order.
const serviceGroups = (entry) => entry.columns.flat();

const Navbar = () => {
  const pathname = usePathname();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [showCalendly, setShowCalendly] = useState(false);
  // Mobile drawer: which top-level menu (by label) and which Services group are expanded.
  const [openMobileMenu, setOpenMobileMenu] = useState(null);
  const [openMobileGroup, setOpenMobileGroup] = useState(null);
  const [visible, setVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);
  const [isScrolled, setIsScrolled] = useState(false);

  const lightThemeRoutes = ["/legal/privacy/", "/sst-errors/", "/legal/terms/", "/legal/disclaimer/"];
  // Careers sub-pages (open positions, saved jobs, a job, the apply form) have
  // no dark hero, so the navbar is light from the top; /careers/ itself has one.
  const isCareersSubpage = pathname?.startsWith("/careers/") && pathname !== "/careers/";
  const isLight = lightThemeRoutes.includes(pathname) || isCareersSubpage || !isValidRoute(pathname);
  const isNavbarLight = isLight || isScrolled;

  useEffect(() => {
    document.body.style.overflow = isMenuOpen ? "hidden" : "unset";
  }, [isMenuOpen]);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      setIsScrolled(currentScrollY > 50);

      // A section holding the page for its own inner scroll (data-scroll-lock
      // on <html>) has the whole screen: the navbar slides away, and the
      // page's small corrective moves while held never bring it back. The
      // baseline follows along so nothing jumps on release.
      if (document.documentElement.hasAttribute("data-scroll-lock")) {
        setVisible(false);
        setLastScrollY(currentScrollY);
        return;
      }

      // Always show the navbar near the top of the page.
      if (currentScrollY <= 10) {
        setVisible(true);
        setLastScrollY(currentScrollY);
        return;
      }

      // At least 10px of travel before reacting, to prevent jitter.
      const scrollDifference = currentScrollY - lastScrollY;
      if (Math.abs(scrollDifference) < 10) return;

      setVisible(scrollDifference < 0);
      setLastScrollY(currentScrollY);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [lastScrollY]);

  // Desktop mega menu (Services / Industries), opened on hover or focus.
  const [openMegaMenu, setOpenMegaMenu] = useState(null);
  const megaCloseTimer = useRef(null);
  // Services panel: the category whose pages show on the right. Opens on the
  // current page's category, else the first one; hover or focus switches it.
  const [activeGroup, setActiveGroup] = useState(null);

  const openMega = (label) => {
    clearTimeout(megaCloseTimer.current);
    if (label !== openMegaMenu) {
      const entry = NAV_LINKS.find((e) => e.label === label);
      if (entry?.mega === "columns") {
        const groups = serviceGroups(entry);
        const here = groups.find((g) => g.items.some((item) => isUnder(pathname, item.href)));
        setActiveGroup((here ?? groups[0]).name);
      }
    }
    setOpenMegaMenu(label);
  };

  const closeMega = () => {
    clearTimeout(megaCloseTimer.current);
    setOpenMegaMenu(null);
  };

  // The pointer crosses the navbar's bottom padding between the trigger and
  // the panel; the delay covers that gap.
  const scheduleMegaClose = () => {
    clearTimeout(megaCloseTimer.current);
    megaCloseTimer.current = setTimeout(() => setOpenMegaMenu(null), 150);
  };

  useEffect(() => () => clearTimeout(megaCloseTimer.current), []);

  // The open panel fills the screen from under the bar to the bottom edge, so
  // it needs the bar's real height (88px at xl, a little less at lg).
  const barRef = useRef(null);
  const [barHeight, setBarHeight] = useState(88);
  useEffect(() => {
    const bar = barRef.current;
    if (!bar) return;
    const observer = new ResizeObserver(([entry]) => setBarHeight(entry.target.offsetHeight));
    observer.observe(bar);
    return () => observer.disconnect();
  }, []);

  // Close on navigation, and whenever the navbar hides itself on scroll.
  useEffect(() => {
    closeMega();
  }, [pathname]);

  useEffect(() => {
    if (!visible) closeMega();
  }, [visible]);

  // Any page scroll closes an open panel, upward included: the bar stays on
  // screen when scrolling up, but the panel would keep covering the page the
  // user is trying to see. A few px of tolerance ignores trackpad jitter.
  useEffect(() => {
    if (!openMegaMenu) return undefined;
    const startY = window.scrollY;
    const handleScroll = () => {
      if (Math.abs(window.scrollY - startY) > 4) closeMega();
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [openMegaMenu]);

  // Publish the navbar's height (--nav-height) and how much of the screen top
  // it covers right now (--nav-offset) on <html>. The navbar itself and sticky
  // bars under it (SectionAnchorNav) both position from --nav-offset, so they
  // slide together.
  const navRef = useRef(null);
  const [navHeight, setNavHeight] = useState(0);
  useEffect(() => {
    const nav = navRef.current;
    if (!nav) return;
    const observer = new ResizeObserver(([entry]) => setNavHeight(entry.target.offsetHeight));
    observer.observe(nav);
    return () => observer.disconnect();
  }, []);

  // Layout effect: written before paint, in the same frame the state changes.
  useLayoutEffect(() => {
    const root = document.documentElement.style;
    root.setProperty("--nav-height", `${navHeight}px`);
    root.setProperty("--nav-offset", `${visible || isMenuOpen ? navHeight : 0}px`);
  }, [visible, isMenuOpen, navHeight]);

  const toggleMenu = () => {
    if (!isMenuOpen) {
      // Unfold the drawer down to the current page.
      const current = NAV_LINKS.find((entry) => entry.mega && isEntryActive(entry, pathname));
      setOpenMobileMenu(current?.label ?? null);
      const group = current?.columns?.flat().find((g) => g.items.some((item) => isUnder(pathname, item.href)));
      setOpenMobileGroup(group?.name ?? null);
    }
    setIsMenuOpen(!isMenuOpen);
  };

  const closeMenu = () => {
    setIsMenuOpen(false);
    setOpenMobileMenu(null);
  };

  // Colours per navbar state. Dark (over a hero) and light (scrolled / light
  // page) both follow Figma. Light: navy #0E2B4B text, the open/current item
  // and its underline go Ascendus blue together, intro title in the same blue.
  // Dark: text and underline go #68C2F2 together (underline is bg-current).
  const tone = isNavbarLight
    ? {
      text: "text-[#0E2B4B]",
      accent: "text-[#0061AF]",
      accentText: "text-[#0061AF]",
      hoverAccent: "hover:text-[#0061AF]",
      panel: "bg-white/80 text-[#0E2B4B]",
      introTitle: "text-[#0061AF]",
      subLink: "text-[#4B5563] hover:text-[#0061AF]",
      groupLink: "hover:text-[#0061AF]",
      divider: "bg-[#3D5066]",
      categoryIdle: "hover:bg-[#F3F6F9]",
      serviceLink: "hover:text-[#0061AF]",
    }
    : {
      text: "text-white",
      accent: "text-[#68C2F2]",
      accentText: "text-[#68C2F2]",
      hoverAccent: "hover:text-[#68C2F2]",
      panel: "bg-black/70 text-white",
      introTitle: "",
      subLink: "text-[#D5E2F2] hover:text-[#68C2F2]",
      groupLink: "hover:text-[#68C2F2]",
      divider: "bg-[#3D5066]",
      categoryIdle: "hover:bg-white/5",
      serviceLink: "hover:text-[#68C2F2]",
    };

  // Each top-level item: 6px padding, 18px Medium, and a 2px underline in the
  // text's own colour that draws in from the left (as on the SST site) on
  // hover and stays drawn while the item is current or open. Every item is a
  // fixed 38px (Figma's Services box) so the plain links, whose text alone is
  // 21.6px tall, don't land the line on a fractional pixel, where it rendered
  // thinner than under the chevron items. The line grows by width, not
  // scale-x: a running transform blurs it across an extra pixel row. No colour
  // transition: the colour switches the moment the line starts drawing.
  const navItemClass = (isAccent) =>
    `relative flex items-center gap-[6px] h-[38px] px-[6px] whitespace-nowrap after:absolute after:left-0 after:bottom-0 after:h-[2px] after:bg-current after:transition-[width] after:duration-300 after:content-[''] ${isAccent ? `after:w-full ${tone.accent}` : `after:w-0 hover:after:w-full ${tone.text} ${tone.hoverAccent}`
    }`;

  // Services and Industries page links: a plain 1px underline (no draw-in) in the link's own
  // colour, on hover/focus and on the current page; colour and line switch together.
  const serviceLinkClass = (isHere) =>
    `whitespace-nowrap text-[16px] font-semibold leading-[1.4] decoration-1 underline-offset-4 ${isHere ? `underline ${tone.accentText}` : `hover:underline focus-visible:underline ${tone.serviceLink}`
    }`;

  const megaLinkProps = (href) => ({
    href,
    onClick: closeMega,
    "aria-current": isUnder(pathname, href) ? "page" : undefined,
  });

  // Services (Figma "SAP Menu"): intro on the left, the five categories, a
  // hairline, then the chosen category's pages in up to two columns.
  const renderServicesPanel = (entry) => {
    const groups = serviceGroups(entry);
    const group = groups.find((g) => g.name === activeGroup) ?? groups[0];
    const { intro } = entry;

    return (
      <div className="flex flex-col gap-[24px]">
        <Link
          href={entry.href}
          onClick={closeMega}
          className="w-fit text-[14px] font-medium leading-[16px] tracking-[0.05em] uppercase text-[#5C7088] transition-colors hover:text-current"
        >
          {entry.label}
        </Link>

        <div className="flex gap-[24px] min-[1440px]:gap-[40px]">
          {/* Intro: 320px in Figma; gives way first on narrower desktops (the
              40px gaps also tighten to 24 below 1440) and
              drops out below xl, where the menu needs the whole row. */}
          <div className="hidden xl:flex flex-col gap-[48px] basis-[320px] min-w-[220px]">
            <div className="flex flex-col gap-[12px]">
              <p className={`text-[32px] font-medium leading-[1.2] capitalize ${tone.introTitle}`}>{intro.title}</p>
              <p className="text-[14px] font-normal leading-[1.6]">{intro.text}</p>
            </div>
            <Link
              href={intro.cta.href}
              onClick={closeMega}
              className={`w-fit text-[18px] font-medium leading-[1.2] transition-colors ${tone.groupLink}`}
            >
              {intro.cta.label} <span aria-hidden="true">&rarr;</span>
            </Link>
          </div>

          <div className="flex-1 flex gap-[24px] min-[1440px]:gap-[40px]">
            {/* Category list: five 64px rows, the open one on navy. */}
            <ul className="flex flex-col w-[296px] shrink-0">
              {groups.map((g) => {
                const isActive = g.name === group.name;
                return (
                  <li key={g.name} className="flex-1 flex">
                    <Link
                      href={g.href}
                      onClick={closeMega}
                      onMouseEnter={() => setActiveGroup(g.name)}
                      onFocus={() => setActiveGroup(g.name)}
                      aria-current={isUnder(pathname, g.href) ? "page" : undefined}
                      className={`flex-1 min-h-[64px] flex items-center justify-between gap-[4px] p-[12px] text-[16px] font-bold leading-[1.5] capitalize transition-colors duration-200 ${isActive ? "bg-[#00223D] text-white" : tone.categoryIdle
                        }`}
                    >
                      {g.menuLabel ?? g.name}
                      <ChevronRight />
                    </Link>
                  </li>
                );
              })}
            </ul>

            <span aria-hidden="true" className={`w-px shrink-0 self-stretch ${tone.divider}`} />

            {/* Pages, two columns 68px apart (after the first column's widest
                link, not pushed out to the logo edge). SAP fills down seven
                rows first; groups marked menuFlow "rows" fill across. */}
            <ul
              className={`flex-1 grid justify-start content-start gap-x-[68px] gap-y-[24px] py-[8px] ${group.menuFlow === "rows" ? "grid-cols-[repeat(2,auto)]" : "grid-flow-col grid-rows-[repeat(7,auto)]"
                }`}
            >
              {navMenuItems(group).map((item) => (
                <li key={item.href}>
                  <Link
                    {...megaLinkProps(item.href)}
                    className={serviceLinkClass(isUnder(pathname, item.href))}
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    );
  };

  // Industries: same eyebrow and height as Services, then a four-column grid
  // whose first row starts where Services' "Complexity to Clarity" sits. Links
  // use the Services page-link type (16px Semibold).
  const renderIndustriesPanel = (entry) => (
    <div className="flex flex-col gap-[24px]">
      <Link
        href={entry.href}
        onClick={closeMega}
        className="w-fit text-[14px] font-medium leading-[16px] tracking-[0.05em] uppercase text-[#5C7088] transition-colors hover:text-current"
      >
        {entry.label}
      </Link>
      {/* 320px = the Services body (five 64px category rows), so both panels
          come out the same height. */}
      <ul className="min-h-[320px] grid grid-cols-4 content-start gap-[24px]">
        {entry.links.map((link) => (
          <li key={link.href}>
            <Link
              {...megaLinkProps(link.href)}
              className={serviceLinkClass(isUnder(pathname, link.href))}
            >
              {link.name}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );

  return (
    <>
      <nav
        ref={navRef}
        className="font-switzer w-full z-50 fixed left-0 transition-[top] duration-300 ease-in-out"
        // Slides off by animating `top`, the same property and timing the sticky
        // SectionAnchorNav uses, so the two move in the same frames. A transform
        // here runs on the compositor and pulls ahead of the sticky bar's `top`,
        // opening a gap between them for a moment.
        style={{ top: "calc(var(--nav-offset, 0px) - var(--nav-height, 0px))" }}
      >
        {/* Desktop: links on the left, logo on the right, 64px in from each edge. */}
        <div className="hidden lg:block">
          <div ref={barRef} className="relative w-full flex items-center justify-between gap-6 py-[24px] px-8 xl:px-[64px]">
            {/* Sibling background layer to avoid the nested backdrop-filter bug.
                While Services or Industries is open the bar takes the panel's
                background, so bar and panel read as one surface. */}
            <div
              className={`absolute inset-0 -z-10 backdrop-blur-[12px] transition-colors duration-300 ease-in-out ${openMegaMenu
                ? isNavbarLight ? "bg-white/80" : "bg-black/70"
                : isNavbarLight ? "bg-white/80 shadow-md" : "bg-black/10"
                }`}
            />

            {/* Not positioned: the mega panels anchor to the full-width row. */}
            <ul className="flex items-center gap-3 xl:gap-6 text-[16px] xl:text-[18px] font-medium leading-[1.2]">
              {NAV_LINKS.map((entry) => {
                // The current page stays lit while a mega menu is open too.
                const isActive = isEntryActive(entry, pathname);

                if (!entry.mega) {
                  return (
                    <li key={entry.label}>
                      <Link
                        href={entry.href}
                        aria-current={isActive ? "page" : undefined}
                        className={navItemClass(isActive)}
                      >
                        {entry.label}
                      </Link>
                    </li>
                  );
                }

                const isOpen = openMegaMenu === entry.label;
                return (
                  <li
                    key={entry.label}
                    onMouseEnter={() => openMega(entry.label)}
                    onMouseLeave={scheduleMegaClose}
                    onKeyDown={(e) => e.key === "Escape" && closeMega()}
                  >
                    <Link
                      href={entry.href}
                      onFocus={() => openMega(entry.label)}
                      onClick={closeMega}
                      aria-expanded={isOpen}
                      className={navItemClass(isOpen || isActive)}
                    >
                      {entry.label}
                      <Chevron open={isOpen} />
                    </Link>

                    {/* Full-width panel flush under the navbar row. The scroll sits on
                        the inner box: a backdrop-filter element that is itself a
                        scroll container loses its blur in Chrome. */}
                    <div
                      className={`absolute left-0 top-full w-full transition-all duration-300 ${isOpen ? "visible opacity-100 translate-y-0" : "invisible opacity-0 -translate-y-2"
                        }`}
                    >
                      {entry.mega === "columns" ? (
                        // Services: content height (408px in Figma), the hero shows
                        // below; capped at the screen so short screens scroll inside.
                        <div className={`backdrop-blur-[12px] transition-colors duration-500 ${tone.panel}`}>
                          <div
                            className="overflow-y-auto px-8 xl:px-[64px] py-[24px]"
                            style={{ maxHeight: `calc(100dvh - ${barHeight}px)` }}
                          >
                            {renderServicesPanel(entry)}
                          </div>
                        </div>
                      ) : (
                        // Industries: same height and padding as Services.
                        <div className={`backdrop-blur-[12px] transition-colors duration-500 ${tone.panel}`}>
                          <div
                            className="overflow-y-auto px-8 xl:px-[64px] py-[24px]"
                            style={{ maxHeight: `calc(100dvh - ${barHeight}px)` }}
                          >
                            {renderIndustriesPanel(entry)}
                          </div>
                        </div>
                      )}
                    </div>
                  </li>
                );
              })}
            </ul>

            <Link href="/" onClick={closeMenu} className="shrink-0" aria-label="Ascendus Company home">
              <Image
                src={isNavbarLight ? logoOnLight : logoOnDark}
                alt="Ascendus Company logo"
                priority
                className="h-8 xl:h-10 w-auto"
              />
            </Link>
          </div>
        </div>

        {/* Mobile / tablet header */}
        <div
          className={`flex justify-between items-center lg:hidden w-full px-8 py-4 md:py-5 shadow-md transition-colors duration-500 ease-in-out backdrop-blur-[12px] ${isNavbarLight ? "bg-white/80 text-[#2E3033]" : "bg-black/70 text-white"
            }`}
        >
          {/* Menu button on the left, logo on the right. */}
          <button
            className="flex items-center justify-center p-2 -ml-2"
            onClick={toggleMenu}
            aria-label={isMenuOpen ? "Close menu" : "Open menu"}
          >
            <IoMdMenu className="text-3xl sm:text-4xl" />
          </button>

          <Link href="/" onClick={closeMenu} className="flex items-center" aria-label="Ascendus Company home">
            <Image
              src={isNavbarLight ? logoOnLight : logoOnDark}
              alt="Ascendus Company logo"
              priority
              className="h-8 md:h-10 w-auto"
            />
          </Link>
        </div>
      </nav>

      {/* Full-screen mobile menu, slides in from the left (the side its button is on). */}
      <div
        className={`font-switzer fixed inset-0 lg:hidden transform transition-transform duration-500 ease-in-out ${isMenuOpen ? "translate-x-0" : "-translate-x-full"
          } bg-white z-[60] flex flex-col`}
      >
        {/* Close sits where the menu button was; logo stays on the right. */}
        <div className="flex justify-between items-center px-8 py-4 md:py-5">
          <button onClick={closeMenu} aria-label="Close menu" className="flex items-center justify-center p-2 -ml-2">
            <IoMdClose className="text-3xl sm:text-4xl text-[#2E3033]" />
          </button>
          <Link href="/" onClick={closeMenu} aria-label="Ascendus Company home">
            <Image src={logoOnLight} alt="Ascendus Company logo" className="h-8 md:h-10 w-auto" />
          </Link>
        </div>

        <div className="flex-1 overflow-y-auto px-8 py-6">
          <ul className="flex flex-col gap-2">
            {NAV_LINKS.map((entry) => {
              const isActive = isEntryActive(entry, pathname);
              const rowClass = `w-full flex items-center justify-between py-3 text-xl font-medium text-left transition-colors duration-300 ${isActive ? "text-[#0061AF]" : "text-[#2E3033] hover:text-[#0061AF]"
                }`;

              if (!entry.mega) {
                return (
                  <li key={entry.label}>
                    <Link href={entry.href} onClick={closeMenu} aria-current={isActive ? "page" : undefined} className={rowClass}>
                      {entry.label}
                    </Link>
                  </li>
                );
              }

              const isOpen = openMobileMenu === entry.label;
              const subLinkClass = (href) =>
                `block py-1.5 ${isUnder(pathname, href) ? "text-[#0061AF] font-medium" : "text-[#4B5563] hover:text-[#0061AF]"}`;

              return (
                <li key={entry.label}>
                  <button
                    type="button"
                    onClick={() => setOpenMobileMenu(isOpen ? null : entry.label)}
                    aria-expanded={isOpen}
                    className={rowClass}
                  >
                    {entry.label}
                    <Chevron open={isOpen} />
                  </button>

                  <div className={`overflow-hidden transition-all duration-300 ${isOpen ? "max-h-[3000px] pb-3" : "max-h-0"}`}>
                    <ul className="border-l-2 border-[#E5E7EB] pl-4 flex flex-col">
                      <li>
                        <Link href={entry.href} onClick={closeMenu} className="block py-2 font-medium text-[#2E3033] hover:text-[#0061AF]">
                          All {entry.label.toLowerCase()}
                        </Link>
                      </li>

                      {entry.mega === "columns"
                        ? entry.columns.flat().map((group) => {
                          const isGroupOpen = openMobileGroup === group.name;
                          const isGroupHere = group.items.some((item) => isUnder(pathname, item.href));
                          return (
                            <li key={group.name}>
                              <button
                                type="button"
                                onClick={() => setOpenMobileGroup(isGroupOpen ? null : group.name)}
                                aria-expanded={isGroupOpen}
                                className={`w-full flex items-center justify-between gap-4 py-2 text-left font-medium hover:text-[#0061AF] ${isGroupHere ? "text-[#0061AF]" : "text-[#2E3033]"}`}
                              >
                                {group.name}
                                <Chevron open={isGroupOpen} className="size-5" />
                              </button>
                              {isGroupOpen && (
                                <ul className="pl-4 pb-2 text-[15px]">
                                  {navMenuItems(group).map((item) => (
                                    <li key={item.href}>
                                      <Link href={item.href} onClick={closeMenu} aria-current={isUnder(pathname, item.href) ? "page" : undefined} className={subLinkClass(item.href)}>
                                        {item.name}
                                      </Link>
                                    </li>
                                  ))}
                                </ul>
                              )}
                            </li>
                          );
                        })
                        : entry.links.map((link) => (
                          <li key={link.href}>
                            <Link href={link.href} onClick={closeMenu} aria-current={isUnder(pathname, link.href) ? "page" : undefined} className={subLinkClass(link.href)}>
                              {link.name}
                            </Link>
                          </li>
                        ))}
                    </ul>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </div>

      {/* Spacer so light pages start below the navbar. Dark-hero pages cancel it
          with a matching -mt-[64px] lg:-mt-[68px] on their hero wrapper, so the
          hero runs up under the see-through bar as in Figma. Keep the two in
          step: any mismatch leaves a strip of white page behind the bar. */}
      <div className="h-[64px] lg:h-[68px] w-full" />

      {/* Calendly modal: kept wired for the Book-a-call button when it returns. */}
      <CalendlyModal
        isOpen={showCalendly}
        onClose={() => setShowCalendly(false)}
        calendlyUrl={process.env.NEXT_PUBLIC_CALENDLY_URL}
        pageSettings={{
          backgroundColor: "ffffff",
          primaryColor: "#2d8ec5",
          textColor: "#2d8ec5",
        }}
      />
    </>
  );
};

export default Navbar;
