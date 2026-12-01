"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Archive, BadgeCheck, Check, FileSearch, MonitorSmartphone, Network } from "lucide-react";
import { ExampleLabel, Heading, Lead, Photo, ease, section, shadow } from "@/components/Services/DigitalEngineering/Common";
import workshopPhoto from "@/assets/Services/UiUxDesign/wireframing.jpg";
import manufacturing from "@/assets/HomePage/Industries/manufacturing.webp";
import healthcare from "@/assets/HomePage/Industries/healthcare_life_sciences.webp";
import banking from "@/assets/HomePage/Industries/banking_financial_services.webp";
import government from "@/assets/HomePage/Industries/government_public_sector.webp";
import retail from "@/assets/HomePage/Industries/retail_consumer.webp";
import energy from "@/assets/HomePage/Industries/energy_utilities.webp";

// ---------------------------------------------------------------------------
// Technologies and platforms. The same approval card drawn in three design
// languages we design for, beside the tools and standards we work with.
// ---------------------------------------------------------------------------

const LANGS = [
    {
        id: "fiori",
        name: "SAP Fiori",
        note: "For SAP S/4HANA and BTP apps, following the SAP Fiori design guidelines.",
        card: "rounded-[4px] border border-[#D9D9D9] bg-white",
        head: "bg-[#F7F7F7] border-b border-[#E5E5E5] text-[#1D2D3E]",
        primary: "rounded-[4px] bg-[#0064D9] text-white",
        secondary: "rounded-[4px] border border-[#0064D9] text-[#0064D9]",
        font: "text-[#1D2D3E]",
    },
    {
        id: "fluent",
        name: "Microsoft Fluent",
        note: "For Microsoft 365, Teams and Power Apps, following Fluent 2.",
        card: "rounded-[8px] bg-white shadow-[0_2px_4px_rgba(0,0,0,0.14),0_0_2px_rgba(0,0,0,0.12)]",
        head: "text-[#242424]",
        primary: "rounded-[4px] bg-[#0F6CBD] text-white",
        secondary: "rounded-[4px] border border-[#D1D1D1] text-[#242424]",
        font: "text-[#242424]",
    },
    {
        id: "own",
        name: "Your own design system",
        note: "For web and mobile products with their own brand, built as a design system.",
        card: "rounded-ui-md border border-[#D3DAE2] bg-white",
        head: "text-[#2E3033]",
        primary: "rounded-ui-sm bg-[#0061AF] text-white",
        secondary: "rounded-ui-sm border border-[#C9CFD6] text-[#2E3033]",
        font: "text-[#2E3033]",
    },
];

const TOOLS = [
    ["Design and prototyping", "Figma, FigJam"],
    ["Research and testing", "Moderated sessions, Maze, Microsoft Clarity"],
    ["Handover to developers", "Design tokens, Storybook, annotated specs"],
    ["Standards", "WCAG 2.2 AA, Apple and Android platform guidelines"],
];

export function Platforms() {
    const [sel, setSel] = useState(0);
    const l = LANGS[sel];
    return (
        <section className={`${section} bg-white`}>
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-16">
                <div className="flex flex-col gap-8 lg:col-span-5">
                    <div className="flex flex-col gap-3">
                        <Heading accent="Your Users Already Know">Designed for the Platforms </Heading>
                        <Lead>An approver in SAP expects Fiori; a Teams user expects Fluent. We design in the language of the platform, so new screens feel familiar.</Lead>
                    </div>
                    <dl className="flex flex-col border-t border-[#E2E7EC]">
                        {TOOLS.map(([k, v]) => (
                            <div key={k} className="grid grid-cols-1 gap-1 border-b border-[#E2E7EC] py-4 sm:grid-cols-[200px_1fr] sm:gap-6">
                                <dt className="text-sm text-[#55595E]">{k}</dt>
                                <dd className="text-base font-medium text-[#2E3033]">{v}</dd>
                            </div>
                        ))}
                    </dl>
                </div>

                <div className="flex flex-col gap-5 rounded-ui-lg bg-[#F3F6F9] p-5 sm:p-8 lg:col-span-7">
                    <div role="tablist" aria-label="Design language" className="flex flex-wrap gap-2">
                        {LANGS.map((x, i) => (
                            <button key={x.id} type="button" role="tab" aria-selected={i === sel} onClick={() => setSel(i)} onMouseEnter={() => setSel(i)} className={`min-h-10 rounded-ui-sm border px-4 text-sm font-medium transition-colors ${i === sel ? "border-[#00223D] bg-[#00223D] text-white" : "border-[#C9CFD6] bg-white text-[#2E3033] hover:border-[#0061AF]"}`}>
                                {x.name}
                            </button>
                        ))}
                    </div>
                    <ExampleLabel>Illustrative: the same approval card in each language</ExampleLabel>
                    <div className="flex min-h-[300px] items-center justify-center">
                        <AnimatePresence mode="wait" initial={false}>
                            <motion.div key={l.id} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} transition={{ duration: 0.3, ease }} className={`w-full max-w-[400px] overflow-hidden ${l.card} ${l.font}`}>
                                <div className={`px-5 py-3 ${l.head}`}>
                                    <p className="text-xs opacity-70">Invoice to approve</p>
                                    <p className="text-base font-medium">Gulf Cooling Supplies</p>
                                </div>
                                <div className="flex flex-col gap-3 px-5 pb-5 pt-3">
                                    <p className="text-2xl font-medium tabular-nums">SAR 61,900</p>
                                    <p className="flex items-center gap-2 text-sm"><Check className="size-4 text-[#1C7A4A]" strokeWidth={2.5} /> Matches purchase order</p>
                                    <div className="flex gap-2 pt-1">
                                        <span className={`flex min-h-10 flex-1 items-center justify-center text-sm font-medium ${l.primary}`}>Approve</span>
                                        <span className={`flex min-h-10 flex-1 items-center justify-center text-sm font-medium ${l.secondary}`}>Ask a question</span>
                                    </div>
                                </div>
                            </motion.div>
                        </AnimatePresence>
                    </div>
                    <p className="text-sm leading-[1.5] text-[#55595E]">{l.note}</p>
                </div>
            </div>
        </section>
    );
}

// ---------------------------------------------------------------------------
// Industry applications: one everyday workflow per industry that design can
// make easier, each with its photograph.
// ---------------------------------------------------------------------------

const INDUSTRIES = [
    { name: "Manufacturing", photo: manufacturing, alt: "A worker on a factory floor", flow: "Confirming production orders on the shop floor", change: "Big targets and three fields instead of a desktop form on a shared terminal." },
    { name: "Healthcare", photo: healthcare, alt: "A clinician working in a laboratory", flow: "Discharge checklists for ward staff", change: "One screen that shows what is missing, so nothing waits on a phone call." },
    { name: "Banking", photo: banking, alt: "A banking district at dusk", flow: "Reviewing credit applications", change: "The documents, the checks and the decision in one view, with a clear audit trail." },
    { name: "Government", photo: government, alt: "A government building", flow: "Citizen service requests", change: "Plain-language forms in Arabic and English that people finish without calling." },
    { name: "Retail", photo: retail, alt: "A retail store interior", flow: "Store replenishment approvals", change: "Suggested orders a store manager can check and approve in a minute." },
    { name: "Energy and utilities", photo: energy, alt: "Engineers checking solar panels with a tablet", flow: "Field inspection forms", change: "Inspection steps that follow the asset, usable outdoors and offline." },
];

export function Industries() {
    const [sel, setSel] = useState(0);
    const x = INDUSTRIES[sel];
    return (
        <section className={`${section} bg-[#F3F6F9]`}>
            <div className="flex flex-col gap-10">
                <div className="flex flex-col gap-3">
                    <Heading accent="Every Industry Has One" className="max-w-[560px]">A Workflow That Needs Fixing: </Heading>
                    <Lead className="max-w-[767px]">The screens differ by industry; the problem is the same. These are workflows where better design pays back quickly.</Lead>
                </div>
                <div role="tablist" aria-label="Industries" className="flex gap-1 overflow-x-auto border-b border-[#C9CFD6]">
                    {INDUSTRIES.map((ind, i) => (
                        <button key={ind.name} type="button" role="tab" aria-selected={i === sel} onClick={() => setSel(i)} className={`relative min-h-12 shrink-0 px-4 text-base font-medium transition-colors after:absolute after:inset-x-0 after:-bottom-px after:h-[2px] after:transition-colors ${i === sel ? "text-[#0061AF] after:bg-[#0061AF]" : "text-[#55595E] after:bg-transparent hover:text-[#2E3033]"}`}>
                            {ind.name}
                        </button>
                    ))}
                </div>
                <AnimatePresence mode="wait" initial={false}>
                    <motion.div key={x.name} role="tabpanel" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.3 }} className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center lg:gap-16">
                        <Photo src={x.photo} alt={x.alt} className="aspect-[16/10] lg:col-span-7" />
                        <div className="flex flex-col gap-4 lg:col-span-5">
                            <p className="text-sm text-[#55595E]">{x.name}</p>
                            <h3 className="text-2xl font-medium leading-snug text-[#2E3033] sm:text-[28px]">{x.flow}</h3>
                            <p className="text-base font-light leading-[1.6] text-[#55595E] sm:text-lg">{x.change}</p>
                        </div>
                    </motion.div>
                </AnimatePresence>
            </div>
        </section>
    );
}

// ---------------------------------------------------------------------------
// Delivery methodology: five phases beside a photograph of a wireframing
// session. Each phase column says who is in the room and what it hands you;
// columns are split by hairlines and rise in once, left to right.
// ---------------------------------------------------------------------------

const PHASES = [
    { name: "Discover", room: "Ascendus + Users & Process Owners", out: "Research findings", icon: FileSearch },
    { name: "Define", room: "Ascendus + Process Owners & Developers", out: "Journeys & structure", icon: Network },
    { name: "Design", room: "Ascendus + Process Owners & Developers", out: "Wireframes & screens", icon: MonitorSmartphone },
    { name: "Validate", room: "Ascendus + Users, Devs & Owners", out: "Usability validation", icon: BadgeCheck },
    { name: "Hand over", room: "Ascendus + Developers & Owners", out: "Specs & components", icon: Archive },
];

const label = "text-xs font-medium uppercase tracking-[0.06em]";

export function Methodology() {
    const reduce = useReducedMotion();
    return (
        <section className={`${section} bg-white`}>
            <div className="flex flex-col gap-10 sm:gap-12">
                <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-16">
                    <div className="flex flex-col justify-center gap-3 lg:col-span-5">
                        <Heading accent="with Your People in the Room">Five Phases, </Heading>
                        <Lead>Users and process owners take part where their knowledge matters most. Developers join early, so nothing is designed that cannot be built.</Lead>
                    </div>
                    <Photo src={workshopPhoto} alt="Wireframe sketches and pens spread across a work table" className="aspect-[16/9] lg:col-span-7 lg:aspect-[21/9]" />
                </div>

                <ol className="grid grid-cols-1 gap-x-8 sm:grid-cols-2 lg:grid-cols-5 lg:gap-x-0">
                    {PHASES.map((p, i) => {
                        const Icon = p.icon;
                        return (
                            <motion.li
                                key={p.name}
                                initial={reduce ? false : { opacity: 0, y: 12 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, margin: "-60px" }}
                                transition={{ duration: 0.5, ease, delay: i * 0.08 }}
                                className="flex flex-col gap-6 border-t border-[#E2E7EC] py-6 lg:border-l lg:border-t-0 lg:px-6 lg:py-2 lg:first:border-l-0 lg:first:pl-0"
                            >
                                <div className="flex flex-col gap-1">
                                    <span className={`${label} tabular-nums text-[#55595E]`}>Phase {i + 1}</span>
                                    <h3 className="text-2xl font-medium text-[#0061AF]">{p.name}</h3>
                                </div>
                                <div className="flex flex-col gap-2">
                                    <span className={`${label} text-[#55595E]`}>In the room</span>
                                    <p className="text-base leading-[1.5] text-[#2E3033]">{p.room}</p>
                                </div>
                                <div className="mt-auto flex flex-col gap-3 border-t border-[#E2E7EC] pt-5">
                                    <span className={`${label} text-[#0061AF]`}>Key deliverable</span>
                                    <p className="flex items-center gap-3 text-base font-medium leading-snug text-[#2E3033]">
                                        <span aria-hidden className="grid size-10 shrink-0 place-items-center rounded-ui-sm bg-[#E8F1FA] text-[#0061AF]">
                                            <Icon strokeWidth={1.75} className="size-5" />
                                        </span>
                                        {p.out}
                                    </p>
                                </div>
                            </motion.li>
                        );
                    })}
                </ol>
            </div>
        </section>
    );
}

// ---------------------------------------------------------------------------
// Related services and FAQ content (rendered by the shared template pieces).
// ---------------------------------------------------------------------------

export const RELATED = [
    { name: "Custom Software Development", text: "Build the redesigned workflow as an application of its own.", href: "/services/digital-engineering/custom-software" },
    { name: "Web Application Development", text: "Portals and workflow apps built on the new designs.", href: "/services/digital-engineering/web-applications" },
    { name: "Mobile Application Development", text: "Put the redesigned journeys on the phone.", href: "/services/digital-engineering/mobile-applications" },
    { name: "Quality Engineering & Testing", text: "Test the new screens against real business journeys.", href: "/services/digital-engineering/quality-engineering" },
];

export const FAQ = [
    { q: "Can you improve our SAP or Microsoft screens without replacing the system?", a: "Often, yes. Many improvements come from simpler layouts, fewer steps and better defaults within the platform's own design language, or from a focused app built beside the core system." },
    { q: "How long does a UX audit take?", a: "It depends on the size of the application and how many user groups it serves. We agree the scope, the journeys in focus and the timeline before we start." },
    { q: "Do we need to involve our users?", a: "Yes, briefly. A handful of interviews and test sessions with the people who do the work makes the difference between a design that looks right and one that works." },
    { q: "Will our developers be able to build what you design?", a: "Developers join from the define phase, review the wireframes and receive specs and components built for their framework." },
    { q: "Do you design in Arabic as well as English?", a: "Yes. We design bilingual interfaces with right-to-left layouts checked alongside the English ones, not converted at the end." },
    { q: "How do we know the redesign worked?", a: "We agree measures such as time to complete a task, errors and support requests before design starts, and compare them after release." },
];
