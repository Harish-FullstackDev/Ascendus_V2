"use client";

import { useLayoutEffect, useRef } from "react";
import Link from "next/link";
import { m as motion } from "framer-motion";
import { Cloud, CodeXml, Layers, ReceiptText } from "lucide-react";

// The five service divisions, read from the navbar's Services mega menu (its
// group headings), so this section, the navbar and the footer always list the
// same five. Each card links to its division overview page.
import { NAV_SERVICE_COLUMNS } from "@/components/Navbar/menuLinks";

// Custom mark for Digital Transformation: a square softening into a rounded
// square and then a circle, read left to right as "one form becoming another".
// Same API and stroke style as the lucide icons beside it.
function MorphIcon({ strokeWidth = 2, className }) {
    // A row of three shapes is short and wide, so it draws on a cropped
    // viewBox at 1.45x the width of the square icons; the stroke is scaled
    // down to match their line weight.
    return (
        <svg
            viewBox="0 7 24 10"
            fill="none"
            stroke="currentColor"
            strokeWidth={strokeWidth * 0.69}
            strokeLinejoin="round"
            className={`${className} !w-[58px]`}
        >
            <rect x="0.75" y="8.75" width="6.5" height="6.5" />
            <rect x="8.75" y="8.75" width="6.5" height="6.5" rx="1.8" />
            <circle cx="20" cy="12" r="3.25" />
        </svg>
    );
}

// One fine-line icon and a one-line summary per division, keyed by its
// overview page and written from the services listed under it in the menu.
const DETAILS = {
    "/services/sap": {
        icon: Layers,
        desc: "S/4HANA transformation, implementation, migration, AMS, BTP, integration and SAP line-of-business solutions.",
    },
    "/services/e-invoicing": {
        icon: ReceiptText,
        desc: "ZATCA and UAE e-invoicing, SAP and ERP integration, invoice automation and support.",
    },
    "/services/microsoft": {
        icon: Cloud,
        desc: "Azure, Microsoft 365, Power BI, Power Platform, SharePoint, cloud migration and security.",
    },
    "/services/digital-engineering": {
        icon: CodeXml,
        desc: "Custom software, web and mobile applications, SaaS, APIs, UI/UX and quality engineering.",
    },
    "/services/digital-transformation": {
        icon: MorphIcon,
        desc: "Process optimisation, data and AI, cybersecurity, managed IT and application support.",
    },
};

const CARDS = NAV_SERVICE_COLUMNS.flat().map((group) => ({
    id: group.href,
    title: group.name,
    desc: DETAILS[group.href]?.desc,
    icon: DETAILS[group.href]?.icon ?? Layers,
    href: `${group.href}/`,
}));

const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.1, delayChildren: 0.1 } },
};

const itemVariants = {
    hidden: { opacity: 0, y: 24 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
};

// Image-free navy card, the home page's take on the Migration Scenarios card
// (navy #0A2B3E/#003756, deep blue #1C5F85, brand blue #2D8EC5 only as a line).
// Everything on hover is slow and soft, nothing swaps:
// - the card rises 3px onto a shadow that fades in (opacity, not box-shadow,
//   so the move stays smooth); the Link itself stays put so the hover area
//   never slides out from under the cursor,
// - a deep-blue lift from the foot, one light sweep, and a 1px hairline frame
//   that draws itself (top, then sides, then bottom),
// - the icon, title and summary run the sequence described at CARD_MOTION,
//   and the "Explore" arrow eases right.
const EASE = "ease-[cubic-bezier(0.22,1,0.36,1)]";

function Hairline({ className, delay }) {
    return (
        <span
            className={`absolute bg-[#2D8EC5]/80 transition-transform duration-700 ease-out delay-0 group-hover:[transition-delay:var(--d)] group-focus-visible:[transition-delay:var(--d)] ${className}`}
            style={{ "--d": delay }}
        />
    );
}

// Hover choreography (pointer devices with motion allowed):
// 1. a 60ms settle, so sweeping across the row does not fire every card;
// 2. the icon accelerates away to the left, softening as it goes;
// 3. as it clears, the title glides up from above "Explore" into its place
//    (the distance is measured per card, since titles and summaries differ);
// 4. the summary is uncovered from the top down, just under the title,
//    sharpening from a slight blur as it settles.
// Leaving reverses it faster: summary away first, the icon back last.
// Touch screens and reduced motion get the plain stack (icon, title, summary)
// with nothing hidden.
export const CARD_MOTION = `
.svc-icon { margin-bottom: 24px; }
.svc-title { margin-top: auto; }
.svc-desc { margin-top: 12px; }
@media (hover: hover) and (prefers-reduced-motion: no-preference) {
  .svc-icon {
    transition: translate 420ms cubic-bezier(0.16, 1, 0.3, 1) 220ms,
                opacity 360ms ease-out 220ms, filter 360ms ease-out 220ms;
  }
  .svc-title {
    transition: translate 480ms cubic-bezier(0.16, 1, 0.3, 1) 120ms;
  }
  .svc-desc {
    position: absolute; inset-inline: 0; top: var(--desc-top); margin-top: 0;
    opacity: 0; translate: 0 10px; filter: blur(3px);
    clip-path: inset(0 0 100% 0);
    transition: opacity 110ms ease-out, translate 0ms linear 120ms,
                filter 0ms linear 120ms, clip-path 0ms linear 120ms;
  }
  .group:is(:hover, :focus-visible) .svc-icon {
    translate: -32px 0; opacity: 0; filter: blur(2px);
    transition: translate 380ms cubic-bezier(0.55, 0, 0.8, 0.4) 60ms,
                opacity 300ms ease-in 60ms, filter 300ms ease-in 60ms;
  }
  .group:is(:hover, :focus-visible) .svc-title {
    translate: 0 calc(-1 * var(--lift, 0px));
    transition: translate 620ms cubic-bezier(0.45, 0, 0.15, 1) 160ms;
  }
  .group:is(:hover, :focus-visible) .svc-desc {
    opacity: 1; translate: 0 0; filter: blur(0); clip-path: inset(0 0 0 0);
    transition: opacity 450ms ease-out 500ms, translate 600ms cubic-bezier(0.16, 1, 0.3, 1) 480ms,
                filter 500ms ease-out 520ms, clip-path 600ms cubic-bezier(0.16, 1, 0.3, 1) 500ms;
  }
}
`;

export function ServiceCard({ card }) {
    const Icon = card.icon;
    const contentRef = useRef(null);
    const titleRef = useRef(null);

    // How far the title travels (its resting offset from the top of the
    // content box) and where the summary sits under it once it has arrived.
    useLayoutEffect(() => {
        const content = contentRef.current;
        const title = titleRef.current;
        if (!content || !title) return undefined;
        const measure = () => {
            content.style.setProperty("--lift", `${title.offsetTop}px`);
            content.style.setProperty("--desc-top", `${title.offsetHeight + 12}px`);
        };
        measure();
        const observer = new ResizeObserver(measure);
        observer.observe(content);
        observer.observe(title);
        return () => observer.disconnect();
    }, []);

    return (
        <Link href={card.href} className="group relative block h-full focus-visible:outline-none">
            <div
                aria-hidden="true"
                className={`pointer-events-none absolute inset-x-4 -bottom-1 top-1/2 bg-[#0A2B3E]/45 blur-2xl opacity-0 transition-opacity duration-700 ${EASE} group-hover:opacity-100 group-focus-visible:opacity-100`}
            />
            <div
                className={`relative flex h-full min-h-[320px] lg:min-h-[340px] flex-col overflow-hidden bg-[linear-gradient(to_top_right,#0A2B3E,#003756)] p-6 lg:p-5 xl:p-6 will-change-transform transition-transform duration-700 rounded-ui-md ${EASE} group-hover:-translate-y-[3px] group-focus-visible:-translate-y-[3px]`}
            >
                <div aria-hidden="true" className="pointer-events-none absolute inset-0">
                    <div className="absolute inset-0 opacity-0 transition-opacity duration-700 ease-out group-hover:opacity-100 group-focus-visible:opacity-100 bg-[linear-gradient(to_top,rgba(28,95,133,0.45),rgba(28,95,133,0)_70%)]" />
                    {/* One light sweep on enter; snaps back invisibly on leave. */}
                    <div className="motion-reduce:hidden absolute inset-y-0 -left-1/2 w-1/2 -skew-x-12 bg-[linear-gradient(to_right,transparent,rgba(255,255,255,0.08),transparent)] transition-transform duration-0 ease-out group-hover:translate-x-[300%] group-hover:duration-[1400ms]" />
                    <Hairline delay="0ms" className="inset-x-0 top-0 h-px origin-left scale-x-0 group-hover:scale-x-100 group-focus-visible:scale-x-100" />
                    <Hairline delay="150ms" className="inset-y-0 right-0 w-px origin-top scale-y-0 group-hover:scale-y-100 group-focus-visible:scale-y-100" />
                    <Hairline delay="150ms" className="inset-y-0 left-0 w-px origin-top scale-y-0 group-hover:scale-y-100 group-focus-visible:scale-y-100" />
                    <Hairline delay="300ms" className="inset-x-0 bottom-0 h-px origin-left scale-x-0 group-hover:scale-x-100 group-focus-visible:scale-x-100" />
                </div>

                <div ref={contentRef} className="relative flex flex-1 flex-col items-start">
                    <div className="svc-icon">
                        <Icon aria-hidden="true" strokeWidth={1} className="size-8 sm:size-10 text-white opacity-80" />
                    </div>

                    <h3 ref={titleRef} className="svc-title text-white text-xl font-medium leading-[1.4]">
                        {card.title}
                    </h3>

                    <p className="svc-desc text-white/80 text-base font-normal leading-[1.5]">{card.desc}</p>

                    <span className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-white">
                        Explore
                        <svg
                            viewBox="0 0 24 24"
                            fill="none"
                            aria-hidden="true"
                            className={`size-5 transition-transform duration-700 ${EASE} group-hover:translate-x-1`}
                        >
                            <path d="M4 12H20M20 12L14 6M20 12L14 18" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                    </span>
                </div>
            </div>
        </Link>
    );
}

export default function Services() {
    return (
        <section id="sst-services" className="w-full bg-white py-10 sm:py-16 px-8 sm:px-16">
            <style>{CARD_MOTION}</style>
            <div className="flex flex-col gap-8 sm:gap-16">
                {/* Capped at the same 1280px as the "Built for Enterprise Execution" row
                    so "Explore Our Services" lines up under "More About Us". */}
                <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between md:gap-10 max-w-[1280px]">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.3 }}
                        transition={{ duration: 0.6, ease: "easeOut" }}
                        className="flex flex-col gap-2 max-w-[808px]"
                    >
                        {/* Same size, weight and accent as the other home headings
                            (Our Proud Partners, Questions Enterprise Buyers Actually Ask). */}
                        <h2 className="text-2xl sm:text-[28px] font-medium leading-[1.4]">
                            <span className="text-[#2E3033]">Everything an </span>
                            <span className="text-[#2D8EC5]">Enterprise Needs</span>
                            <span className="text-[#2E3033]"> to Run on Modern Technology</span>
                        </h2>
                        <p className="text-[#55595E] text-base sm:text-lg font-normal leading-[1.5] max-w-[600px]">
                            A complete technology foundation that connects strategy, systems, security, data, and
                            operations to help enterprises scale with confidence.
                        </p>
                    </motion.div>

                    {/* Same button as "More About Us" in Built for Enterprise Execution.
                        This label is ~45px wider, so the negative right margin shifts the
                        button 45px right and its left edge lines up with "More About Us". */}
                    <Link
                        href="/services"
                        className="self-start md:self-end shrink-0 md:-mr-[45px] btn-premium px-8 py-3 text-lg font-normal text-center rounded-ui-sm"
                    >
                        Explore Our Services
                    </Link>
                </div>

                {/* All five cards in view at once: one row on desktop, wrapping on
                    tablets, stacked on phones. */}
                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.2 }}
                    className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 w-full"
                >
                    {CARDS.map((card) => (
                        <motion.div key={card.id} variants={itemVariants} className="h-full">
                            <ServiceCard card={card} />
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
}
