"use client";

import { Fragment, useState } from "react";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { Intro, Panel, section } from "@/components/Services/DigitalEngineering/Common";
import retail from "@/assets/HomePage/Industries/retail_consumer.webp";
import manufacturing from "@/assets/HomePage/Industries/manufacturing.webp";
import logistics from "@/assets/HomePage/Industries/transportation_logistics.webp";
import healthcare from "@/assets/HomePage/Industries/healthcare_life_sciences.webp";
import construction from "@/assets/HomePage/Industries/engineering_construction.webp";
import energy from "@/assets/HomePage/Industries/energy_utilities.webp";

// Sections for the Enterprise Website Development page
// (ref/enterprise_website_development.html, design: ref/Acsendus Company/
// Enterprise Website Development.svg). Backgrounds alternate white / #F3F6F9.

const grey = `${section} bg-[#F3F6F9]`;
const white = `${section} bg-white`;
const bar = "block h-1.5 rounded-full bg-[#E4E7EB]";
const focus = "outline-none focus-visible:ring-2 focus-visible:ring-[#5189C5]";

// ---------------------------------------------------------------------------
// A B2B homepage wireframe with five numbered problems. Hover a reason to
// light its marker on the page.
// ---------------------------------------------------------------------------

const REASONS = [
    ["Vague headline", "A buyer cannot tell what you do or for whom."],
    ["No proof", "Nothing shows that others have trusted you."],
    ["Buried call to action", "The next step is hard to find."],
    ["Twelve-field form", "Too much to ask before the first conversation."],
    ["Slow hero image", "The page loads after the buyer has left."],
];

function Marker({ n, sel }) {
    return (
        <span className={`flex size-[18px] shrink-0 items-center justify-center rounded-[3px] border text-[11px] font-medium transition-colors duration-300 ${sel === n ? "border-[#1A3454] bg-[#1A3454] text-white" : "border-[#8A939D] bg-white text-[#2E3033]"}`}>{n}</span>
    );
}

export function FiveReasons() {
    const [sel, setSel] = useState(1);
    const zone = (n) => `rounded-[4px] border bg-white transition-colors duration-300 ${sel === n ? "border-[#0061AF]" : "border-[#E4E7EB]"}`;
    return (
        <section id="five-reasons" className={`${white} scroll-mt-[68px]`}>
            <div className="flex flex-col gap-10">
                <Intro title="Five Reasons " accent="a Buyer Leaves" lead="The site gets visits. Few turn into consultation requests. The reasons are usually visible on the homepage." />
                <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-[1.25fr_1fr] lg:gap-8">
                    <Panel note="Illustrative example: the homepage of a B2B services company." className="!p-5 sm:!p-6">
                        <div aria-hidden className="flex flex-col gap-2.5 rounded-ui-sm border border-[#E4E7EB] bg-[#F3F6F9] p-2.5">
                            <div className="flex items-center justify-between rounded-[4px] bg-white px-3 py-2.5">
                                <span className={`${bar} w-24`} />
                                <span className="flex gap-1.5"><span className={`${bar} w-10`} /><span className={`${bar} w-10`} /><span className={`${bar} w-10`} /></span>
                            </div>
                            <div className="grid grid-cols-1 gap-3 rounded-[4px] bg-white p-3 sm:grid-cols-[1fr_1fr]">
                                <div className="flex flex-col justify-between gap-6">
                                    <span className={`flex items-start gap-2 p-1 ${zone(1)}`}>
                                        <Marker n={1} sel={sel} />
                                        <span className="text-sm leading-snug text-[#2E3033] sm:text-base">Innovative solutions for a digital world</span>
                                    </span>
                                    <span className="flex items-center gap-2">
                                        <Marker n={3} sel={sel} />
                                        <span className={`px-2.5 py-1 text-xs text-[#55595E] ${zone(3)}`}>Contact</span>
                                    </span>
                                </div>
                                <div className={`relative flex min-h-[96px] items-center justify-center bg-[#F3F6F9] text-xs text-[#55595E] ${zone(5)}`}>
                                    <span className="absolute right-2 top-2"><Marker n={5} sel={sel} /></span>
                                    Hero image, 4.8 MB
                                </div>
                            </div>
                            <div className={`flex items-center justify-between gap-3 px-3 py-2.5 ${zone(2)}`}>
                                <span className="flex items-center gap-2 text-xs text-[#55595E]"><Marker n={2} sel={sel} />Logos coming soon</span>
                                <span className="hidden gap-1.5 sm:flex"><span className="h-4 w-10 rounded-[3px] bg-[#EEF0F3]" /><span className="h-4 w-10 rounded-[3px] bg-[#EEF0F3]" /><span className="h-4 w-10 rounded-[3px] bg-[#EEF0F3]" /></span>
                            </div>
                            <div className={`flex flex-col gap-2.5 px-3 py-2.5 ${zone(4)}`}>
                                <span className="flex items-center gap-2 text-xs text-[#55595E]"><Marker n={4} sel={sel} />Enquiry form (12 fields)</span>
                                <span className="grid grid-cols-2 gap-x-2 gap-y-2">
                                    {Array.from({ length: 12 }, (_, i) => <span key={i} className={bar} />)}
                                </span>
                            </div>
                        </div>
                    </Panel>
                    <ol className="flex flex-col border-t border-[#E4E7EB]" onMouseLeave={() => setSel(1)}>
                        {REASONS.map(([name, text], i) => (
                            <li
                                key={name}
                                tabIndex={0}
                                onMouseEnter={() => setSel(i + 1)}
                                onFocus={() => setSel(i + 1)}
                                className={`flex gap-3 border-b border-[#E4E7EB] py-4 ${focus}`}
                            >
                                <Marker n={i + 1} sel={sel} />
                                <span className="flex flex-col gap-1">
                                    <span className={`text-sm font-medium transition-colors duration-300 ${sel === i + 1 ? "text-[#0061AF]" : "text-[#2E3033]"}`}>{name}</span>
                                    <span className="text-sm font-light leading-[1.5] text-[#55595E]">{text}</span>
                                </span>
                            </li>
                        ))}
                    </ol>
                </div>
            </div>
        </section>
    );
}

// ---------------------------------------------------------------------------
// Sitemap tree: four levels, each answering one buyer question. The buyer's
// path to one service page is filled blue. x is a percentage of the tree.
// ---------------------------------------------------------------------------

const TREE = [
    { q: "What do you do, and for whom?", nodes: [["Home", 50]], on: 0 },
    { q: "Where do I look?", nodes: [["Services", 12], ["Industries", 37], ["Insights", 62], ["Contact", 87]], on: 0, from: 50 },
    { q: "Which of your services fits my problem?", nodes: [["Advisory", 12], ["Implementation", 44], ["Managed support", 76]], on: 1, from: 12 },
    { q: "Can you solve this, and can I trust you?", nodes: [["ERP implementation", 14], ["Data migration", 44], ["Integration", 74]], on: 0, from: 44, prefix: "Service page:" },
];
const ROW = 76;
const NODE = 40;

export function BuyerQuestions() {
    const height = ROW * (TREE.length - 1) + NODE;
    return (
        <section className={grey}>
            <div className="flex flex-col gap-10">
                <Intro title="Content Built Around " accent="Buyer Questions" lead="Every level of the site answers one question a buyer is already asking, and the path to a service page is short." />
                <Panel note="Illustrative example: the path a buyer takes to one service page.">
                    <div className="overflow-x-auto">
                        <div className="grid min-w-[820px] grid-cols-[170px_1fr] gap-4">
                            <ol className="relative" style={{ height }}>
                                {TREE.map((l, i) => (
                                    <li key={l.q} className="absolute inset-x-0 flex flex-col justify-center text-xs leading-snug" style={{ top: i * ROW, height: NODE }}>
                                        <span className="text-[#2E3033]">Level {i + 1}</span>
                                        <span className="text-[#55595E]">{l.q}</span>
                                    </li>
                                ))}
                            </ol>
                            <div className="relative" style={{ height }}>
                                <svg aria-hidden className="absolute inset-0 h-full w-full" viewBox={`0 0 100 ${height}`} preserveAspectRatio="none">
                                    {TREE.slice(1).map((l, i) =>
                                        l.nodes.map(([name, x], j) => {
                                            const top = (i + 1) * ROW;
                                            const mid = top - (ROW - NODE) / 2;
                                            const lit = j === l.on;
                                            return <path key={name} d={`M${l.from} ${top - ROW + NODE} V${mid} H${x} V${top}`} fill="none" stroke={lit ? "#0061AF" : "#D3DAE2"} strokeWidth={lit ? 2 : 1} vectorEffect="non-scaling-stroke" />;
                                        })
                                    )}
                                </svg>
                                {TREE.map((l, i) =>
                                    l.nodes.map(([name, x], j) => {
                                        const lit = j === l.on;
                                        return (
                                            <span
                                                key={name}
                                                className={`absolute flex -translate-x-1/2 flex-col items-center justify-center rounded-[4px] border px-3 text-center text-xs leading-tight ${l.prefix ? "w-[170px]" : "w-[118px]"} ${lit ? "border-[#0061AF] bg-[#0061AF] font-medium text-white" : "border-[#C9D0D8] bg-white text-[#2E3033]"}`}
                                                style={{ left: `${x}%`, top: i * ROW, height: NODE }}
                                            >
                                                {l.prefix && <span>{l.prefix}</span>}
                                                {name}
                                            </span>
                                        );
                                    })
                                )}
                            </div>
                        </div>
                    </div>
                </Panel>
            </div>
        </section>
    );
}

// ---------------------------------------------------------------------------
// Funnel from search to the thank-you page: step boxes joined by tapering
// bands. The largest loss is the dark band, with its callout.
// ---------------------------------------------------------------------------

const FUNNEL = [["Search", 1000], ["Service page", 620], ["Proof", 400], ["Form", 120], ["Thank-you", 70]];
const DROP = 2; // band after "Proof"

export function SearchToConsultation() {
    return (
        <section className={white}>
            <div className="flex flex-col gap-10">
                <Intro title="From Search to " accent="Consultation" lead="Each step loses some visitors. The aim is to find the largest loss and fix that one first." />
                <Panel note="Illustrative example. Real figures come from your analytics.">
                    <div className="overflow-x-auto">
                        <ol className="flex min-w-[760px] items-center pb-12 pt-6">
                            {FUNNEL.map(([step, n], i) => {
                                const next = FUNNEL[i + 1]?.[1];
                                const inset = next ? (1 - next / n) * 50 : 0;
                                const big = i === DROP;
                                return (
                                    <Fragment key={step}>
                                        <li className="flex h-[66px] w-[150px] shrink-0 flex-col items-center justify-center rounded-ui-sm border border-[#D3DAE2] bg-white text-sm">
                                            <span className="text-[#2E3033]">{step}</span>
                                            <span className="text-xs tabular-nums text-[#55595E]">{n.toLocaleString("en-US")}</span>
                                        </li>
                                        {next && (
                                            <li aria-label={`${Math.round(inset * 2)}% drop`} className="relative h-[50px] min-w-[60px] flex-1">
                                                <span className={`absolute -top-6 left-1/2 -translate-x-1/2 text-xs ${big ? "font-medium text-[#1A3454]" : "text-[#55595E]"}`}>-{Math.round(inset * 2)}%</span>
                                                <svg aria-hidden className="h-full w-full" viewBox="0 0 100 100" preserveAspectRatio="none">
                                                    <polygon points={`0,0 100,${inset} 100,${100 - inset} 0,100`} fill={big ? "#1A3454" : "#E1EBF6"} stroke={big ? "#1A3454" : "#8BB0DA"} strokeWidth="1" vectorEffect="non-scaling-stroke" />
                                                </svg>
                                                {big && (
                                                    <span className="absolute left-1/2 top-full flex -translate-x-1/2 flex-col items-center">
                                                        <span className="h-6 border-l border-dashed border-[#55595E]" />
                                                        <span className="whitespace-nowrap rounded-[4px] border border-[#1A3454] bg-[#E9EDF2] px-3 py-1 text-xs text-[#2E3033]">Largest drop: buyers see the form and leave</span>
                                                    </span>
                                                )}
                                            </li>
                                        )}
                                    </Fragment>
                                );
                            })}
                        </ol>
                    </div>
                </Panel>
            </div>
        </section>
    );
}

// ---------------------------------------------------------------------------
// Core Web Vitals: one bar per measure, split into Google's three bands, with
// our target in "good". Hover a measure to mark it.
// ---------------------------------------------------------------------------

const VITALS = [
    ["LCP, loading speed", ["Good up to 2.5 s", "Needs improvement 2.5 s to 4 s", "Poor over 4 s"]],
    ["INP, responsiveness", ["Good up to 200 ms", "Needs improvement 200 ms to 500 ms", "Poor over 500 ms"]],
    ["CLS, visual stability", ["Good up to 0.1", "Needs improvement 0.1 to 0.25", "Poor over 0.25"]],
];

export function CoreWebVitals() {
    const [sel, setSel] = useState(0);
    return (
        <section className={grey}>
            <div className="flex flex-col gap-10">
                <Intro title="Fast Enough for " accent="Google's Thresholds" lead="Slow pages lose buyers before they read a word. Three published measures set the bar." />
                <Panel note="Thresholds are Google's published Core Web Vitals thresholds, not Ascendus claims.">
                    <ul className="flex flex-col gap-6" onMouseLeave={() => setSel(0)}>
                        {VITALS.map(([name, bands], i) => (
                            <li key={name} tabIndex={0} onMouseEnter={() => setSel(i)} onFocus={() => setSel(i)} className={`flex flex-col gap-2 rounded-[4px] ${focus}`}>
                                <span className="flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
                                    <span className="text-sm font-medium text-[#2E3033]">{name}</span>
                                    <span className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-[#55595E]">{bands.map((b) => <span key={b}>{b}</span>)}</span>
                                </span>
                                <span className="grid h-10 grid-cols-3 overflow-hidden rounded-[3px] text-xs">
                                    <span className="flex items-center bg-[#E6F4EA] px-2">
                                        <span className={`rounded-[4px] border px-2 py-0.5 font-medium transition-colors duration-300 ${sel === i ? "border-[#0061AF] bg-[#0061AF] text-white" : "border-[#0061AF] bg-white text-[#0061AF]"}`}>Our target</span>
                                    </span>
                                    <span className="flex items-center justify-center bg-[#E4E7EB] text-[#2E3033]">Needs improvement</span>
                                    <span className="flex items-center justify-center bg-[#1A3454] text-white">Poor</span>
                                </span>
                            </li>
                        ))}
                    </ul>
                </Panel>
            </div>
        </section>
    );
}

// ---------------------------------------------------------------------------
// Enquiry form: twelve fields before, eight after. Four move to discovery.
// ---------------------------------------------------------------------------

const BEFORE = ["Full name", "Business email", "Phone number", "Company", "Job title", "Country", "Service", "Budget", "Timeline", "ERP version", "Description", "Consent"];
const MOVED = ["Phone number", "Budget", "Timeline", "ERP version"];
const AFTER = ["Full Name", "Business Email", "Company", "Job Title", "Country", "Service", "Description", "Consent"];

export function FewerFields() {
    const field = "rounded-[4px] border border-[#E4E7EB] bg-white px-2.5 py-2 text-xs text-[#2E3033]";
    const card = "flex flex-col gap-1.5 rounded-ui-sm border border-[#E4E7EB] bg-[#F3F6F9] p-4";
    const title = "mb-1.5 border-b border-[#E4E7EB] pb-2.5 text-xs font-medium text-[#2E3033]";
    return (
        <section className={white}>
            <div className="flex flex-col gap-10">
                <Intro title="Fewer Fields, " accent="More Enquiries" lead="A first form should ask only what is needed to start a conversation. Everything else can wait for discovery." />
                <Panel note="Illustrative example. Field list based on the short enquiry form we recommend.">
                    <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-[1fr_auto_1fr] lg:gap-10">
                        <ul className={card}>
                            <li className={title}>Before: 12 fields</li>
                            {BEFORE.map((f) => MOVED.includes(f) ? (
                                <li key={f} className="flex items-center justify-between gap-2 rounded-[4px] border border-dashed border-[#D3DAE2] bg-[#F8FAFC] px-2.5 py-1.5 text-xs">
                                    <s className="text-[#55595E]">{f}</s>
                                    <span className="whitespace-nowrap rounded-[3px] border border-[#E4E7EB] bg-[#EEF0F3] px-1.5 py-0.5 text-[11px] text-[#55595E]">Asked in discovery</span>
                                </li>
                            ) : <li key={f} className={field}>{f}</li>)}
                        </ul>
                        <ArrowRight aria-hidden strokeWidth={1.5} className="mx-auto size-5 rotate-90 text-[#55595E] lg:rotate-0" />
                        <ul className={card}>
                            <li className={title}>After: 8 fields</li>
                            {AFTER.map((f) => <li key={f} className={field}>{f}</li>)}
                            <li className="mt-2.5 rounded-[4px] bg-[#0061AF] px-4 py-2.5 text-center text-xs text-white">Request a Consultation</li>
                        </ul>
                    </div>
                </Panel>
            </div>
        </section>
    );
}

// ---------------------------------------------------------------------------
// Publishing workflow: five steps, each with a named owner, looping back from
// Measure to Draft. Hover a step to fill it.
// ---------------------------------------------------------------------------

const WORKFLOW = [
    ["Draft", "Content editor", "Writes the page"],
    ["Review", "Subject expert", "Checks the facts"],
    ["Approve", "Marketing lead", "Signs off the message"],
    ["Publish", "Content editor", "Releases the page"],
    ["Measure", "Marketing analyst", "Reads the results"],
];

export function Publishes() {
    const [sel, setSel] = useState(2);
    return (
        <section className={grey}>
            <div className="flex flex-col gap-10">
                <Intro title="Your Team Publishes, " accent="Safely" lead="Content moves through five steps, and every step has a named owner. Nothing goes live without approval." />
                <Panel note="Illustrative example. Roles and approvals are agreed with you.">
                    <div className="overflow-x-auto">
                        <div className="min-w-[760px] pb-4">
                            <ol className="flex items-start" onMouseLeave={() => setSel(2)}>
                                {WORKFLOW.map(([step, owner, text], i) => {
                                    const on = sel === i;
                                    return (
                                        <Fragment key={step}>
                                            {i > 0 && <li aria-hidden className="mt-[25px] h-px flex-1 bg-[#8A939D]" />}
                                            <li tabIndex={0} onMouseEnter={() => setSel(i)} onFocus={() => setSel(i)} className={`flex w-[150px] shrink-0 flex-col items-center gap-2 rounded-[4px] text-center ${focus}`}>
                                                <span className={`flex h-[50px] w-full items-center justify-center rounded-[4px] border text-sm transition-colors duration-300 ${on ? "border-[#0061AF] bg-[#0061AF] font-medium text-white" : "border-[#D3DAE2] bg-white text-[#2E3033]"}`}>{step}</span>
                                                <span className={`rounded-[3px] border px-2.5 py-0.5 text-[11px] transition-colors duration-300 ${on ? "border-[#0061AF] bg-[#ECF2F9] text-[#0061AF]" : "border-[#E4E7EB] bg-[#F3F6F9] text-[#55595E]"}`}>{owner}</span>
                                                <span className="text-xs text-[#55595E]">{text}</span>
                                            </li>
                                        </Fragment>
                                    );
                                })}
                            </ol>
                            <div aria-hidden className="relative mx-[75px] mt-3 h-6 rounded-b-[2px] border-x border-b border-[#55595E]">
                                <span className="absolute left-1/2 top-full -translate-x-1/2 -translate-y-1/2 whitespace-nowrap rounded-[4px] border border-[#D3DAE2] bg-white px-4 py-1 text-[11px] text-[#2E3033]">Results shape the next draft</span>
                            </div>
                            <p className="sr-only">Results shape the next draft.</p>
                        </div>
                    </div>
                </Panel>
            </div>
        </section>
    );
}

// ---------------------------------------------------------------------------
// Platforms we work with, grouped by job. Hover a group to mark it.
// ---------------------------------------------------------------------------

const PLATFORMS = [
    ["Build", [["Next.js", "/logos/tech/nextjs.svg"]]],
    ["Manage", [["Headless CMS"]]],
    ["Measure", [["Google Analytics 4"], ["Google Tag Manager"], ["Google Search Console"]]],
];

export function Platforms() {
    const [sel, setSel] = useState(2);
    return (
        <section className={white}>
            <div className="flex flex-col gap-10">
                <Intro title="Platforms " accent="We Work With" lead="Chosen so your team can run the site after launch." />
                <Panel className="!p-5 sm:!p-8">
                    <div className="grid grid-cols-1 rounded-ui-sm border border-[#E4E7EB] md:grid-cols-[1fr_1fr_2fr]">
                        {PLATFORMS.map(([group, names], i) => (
                            <div key={group} onMouseEnter={() => setSel(i)} className="flex flex-col gap-3 border-[#E4E7EB] p-4 max-md:border-t max-md:first:border-t-0 md:border-l md:first:border-l-0">
                                <span className={`text-xs font-medium transition-colors duration-300 ${sel === i ? "text-[#0061AF]" : "text-[#2E3033]"}`}>{group}</span>
                                <ul className="flex flex-wrap gap-2">
                                    {names.map(([n, logo]) => (
                                        <li key={n} className="flex items-center gap-2 rounded-[4px] border border-[#D3DAE2] bg-white px-4 py-2 text-xs text-[#2E3033]">
                                            {logo && <Image src={logo} alt="" width={14} height={14} className="size-3.5" />}
                                            {n}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        ))}
                    </div>
                    <p className="mt-6 border-t border-[#E4E7EB] pt-4 text-xs leading-[1.5] text-[#55595E]">Names describe platforms we work with. They do not imply a vendor partnership, accreditation or certification. Logos are trademarks of their owners.</p>
                </Panel>
            </div>
        </section>
    );
}

// ---------------------------------------------------------------------------
// Page content for the shared sections.
// ---------------------------------------------------------------------------

export const INDUSTRIES = {
    title: { text: "What Each Industry's Buyer ", accent: "Needs to Find" },
    lead: "Every sector's buyer arrives with one question. The site should answer it within two clicks.",
    labels: ["Today", "After"],
    items: [
        { name: "Retail", photo: retail, alt: "A retail store interior", today: "Store locations and offers buried in PDFs", after: "Branches, offers and contact on one clear page" },
        { name: "Manufacturing", photo: manufacturing, alt: "A worker on a factory floor", today: "Product specifications sent by email on request", after: "Specifications and datasheets on each product page" },
        { name: "Logistics & Distribution", photo: logistics, alt: "A container port with a truck", today: "Coverage and services described in one long page", after: "Routes, services and quote requests by region" },
        { name: "Healthcare", photo: healthcare, alt: "A clinician in a laboratory", today: "Certifications hard to find or out of date", after: "Approvals and certificates kept current by editors" },
        { name: "Construction", photo: construction, alt: "An engineer on a construction site", today: "Project references listed without detail", after: "Project pages with scope, sector and outcome" },
        { name: "Energy & Utilities", photo: energy, alt: "Power lines against the sky", today: "Tender and supplier information scattered", after: "One section for tenders, suppliers and contacts" },
    ],
};

export const RELATED = [
    { name: "E-Commerce Development", text: "Sell online, connected to your ERP.", href: "/services/digital-transformation/ecommerce-development" },
    { name: "UI/UX Design", text: "Journeys buyers can finish.", href: "/services/digital-engineering/ui-ux-design" },
    { name: "Data & Analytics", text: "See where visitors drop and why.", href: "/services/digital-transformation/data-analytics" },
    { name: "Cybersecurity Solutions", text: "Keep the site and its forms secure.", href: "/services/digital-transformation/cybersecurity" },
];

export const FAQ = [
    { q: "Will our team be able to update the site without a developer?", a: "Yes. Content lives in a CMS with roles and an approval step, so editors publish pages without touching code." },
    { q: "Do you write the content as well?", a: "We structure page copy around buyer questions and draft service pages with your subject-matter leads, or refine drafts your team provides." },
    { q: "Can the site support Arabic and English?", a: "Yes. Both right-to-left Arabic and left-to-right English layouts are built into the same CMS structure and component library." },
    { q: "What happens after launch?", a: "We hand over documentation, train your editors on the publishing workflow, and monitor Core Web Vitals and enquiry conversion through the first quarter." },
    { q: "How do we know whether the site is working?", a: "Analytics tracks each step from search impression to service page, proof interaction, and completed consultation request so drop-offs are visible." },
];
