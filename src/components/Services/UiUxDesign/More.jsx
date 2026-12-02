"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Archive, BadgeCheck, Check, FileSearch, MonitorSmartphone, Network } from "lucide-react";
import { ExampleLabel, Heading, Lead, Photo, Tag, ease, section, shadow } from "@/components/Services/DigitalEngineering/Common";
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
    { id: "fiori", name: "SAP Fiori", note: "For SAP S/4HANA and BTP apps, following the SAP Fiori design guidelines: an object page with label and value pairs, semantic status colours and actions in a footer toolbar." },
    { id: "fluent", name: "Microsoft Fluent", note: "For Microsoft 365, Teams and Power Apps, following Fluent 2: a card in the chat, a fact list and actions right under it." },
    { id: "own", name: "Your own design system", note: "For web and mobile products with their own brand, built as a design system: your colours, type and components." },
];

// The same approval, drawn in each design language's own structure (styles
// only, no product logos).
const APPROVAL = { supplier: "Gulf Cooling Supplies", invoice: "INV-2210", amount: "SAR 61,900", due: "18 Dec 2026", po: "4500018231" };

function FioriCard() {
    const a = APPROVAL;
    return (
        <div className="w-full max-w-[420px] overflow-hidden rounded-[4px] border border-[#D9D9D9] bg-white text-[#1D2D3E] shadow-[0_0_2px_rgba(34,53,72,0.2)]">
            <div className="flex items-center gap-2 bg-[#354A5F] px-4 py-2 text-sm text-white">
                <span className="font-medium">Approve Supplier Invoices</span>
            </div>
            <div className="flex flex-col gap-1 border-b border-[#E5E5E5] px-4 py-3">
                <p className="text-lg font-medium">{a.supplier}</p>
                <p className="text-sm text-[#556B82]">Invoice {a.invoice}</p>
            </div>
            <dl className="grid grid-cols-2 gap-x-6 gap-y-3 px-4 py-4 text-sm">
                <div><dt className="text-[#556B82]">Amount</dt><dd className="text-base font-medium">{a.amount}</dd></div>
                <div><dt className="text-[#556B82]">Status</dt><dd className="flex items-center gap-1.5 font-medium text-[#256F3A]"><Check aria-hidden className="size-4" strokeWidth={2.5} />Matched</dd></div>
                <div><dt className="text-[#556B82]">Purchase order</dt><dd>{a.po}</dd></div>
                <div><dt className="text-[#556B82]">Due</dt><dd>{a.due}</dd></div>
            </dl>
            <div className="flex justify-end gap-2 border-t border-[#E5E5E5] bg-[#F7F7F7] px-4 py-2.5">
                <span className="rounded-[4px] bg-[#0064D9] px-4 py-1.5 text-sm font-medium text-white">Approve</span>
                <span className="rounded-[4px] px-4 py-1.5 text-sm font-medium text-[#0064D9]">Reject</span>
            </div>
        </div>
    );
}

function FluentCard() {
    const a = APPROVAL;
    return (
        <div className="flex w-full max-w-[420px] gap-3">
            <span aria-hidden className="grid size-8 shrink-0 place-items-center rounded-full bg-[#E8EBFA] text-xs font-semibold text-[#5B5FC7]">AP</span>
            <div className="flex min-w-0 flex-1 flex-col gap-1">
                <p className="text-xs text-[#616161]"><span className="font-semibold text-[#242424]">Approvals</span> &nbsp;10:42</p>
                <div className="overflow-hidden rounded-[8px] bg-white text-[#242424] shadow-[0_2px_4px_rgba(0,0,0,0.14),0_0_2px_rgba(0,0,0,0.12)]">
                    <div className="flex flex-col gap-3 p-4">
                        <p className="text-base font-semibold">Invoice approval requested</p>
                        <dl className="grid grid-cols-[auto_1fr] gap-x-4 gap-y-1.5 text-sm">
                            <dt className="font-semibold">Supplier</dt><dd>{a.supplier}</dd>
                            <dt className="font-semibold">Amount</dt><dd>{a.amount}</dd>
                            <dt className="font-semibold">Due</dt><dd>{a.due}</dd>
                            <dt className="font-semibold">Check</dt><dd>Matches PO {a.po}</dd>
                        </dl>
                    </div>
                    <div className="flex gap-2 border-t border-[#E0E0E0] p-3">
                        <span className="flex-1 rounded-[4px] bg-[#5B5FC7] py-1.5 text-center text-sm font-semibold text-white">Approve</span>
                        <span className="flex-1 rounded-[4px] border border-[#D1D1D1] py-1.5 text-center text-sm font-semibold">Reject</span>
                    </div>
                </div>
            </div>
        </div>
    );
}

function OwnCard() {
    const a = APPROVAL;
    return (
        <div className="w-full max-w-[420px] overflow-hidden rounded-ui-md border border-[#D3DAE2] bg-white text-[#2E3033] shadow-[0px_10px_28px_rgba(10,58,82,0.10)]">
            <div className="flex items-center justify-between gap-3 bg-[#00223D] px-5 py-3 text-white">
                <span className="text-sm text-white/75">Invoice to approve</span>
                <Tag tone="green">Matched</Tag>
            </div>
            <div className="flex flex-col gap-1 px-5 pt-4">
                <p className="text-base font-medium">{a.supplier}</p>
                <p className="text-[28px] font-medium leading-tight tabular-nums text-[#0061AF]">{a.amount}</p>
                <p className="text-sm text-[#55595E]">Due {a.due} · PO {a.po}</p>
            </div>
            <div className="flex gap-2 p-5">
                <span className="flex min-h-11 flex-1 items-center justify-center rounded-ui-sm bg-[#0061AF] text-sm font-medium text-white">Approve</span>
                <span className="flex min-h-11 flex-1 items-center justify-center rounded-ui-sm border border-[#C9CFD6] text-sm font-medium">Ask a question</span>
            </div>
        </div>
    );
}

const CARDS = { fiori: FioriCard, fluent: FluentCard, own: OwnCard };

const TOOLS = [
    ["Design and prototyping", "Figma, FigJam"],
    ["Research and testing", "Moderated sessions, Maze, Microsoft Clarity"],
    ["Handover to developers", "Design tokens, Storybook, annotated specs"],
    ["Standards", "WCAG 2.2 AA, Apple and Android platform guidelines"],
];

export function Platforms() {
    const [sel, setSel] = useState(0);
    const l = LANGS[sel];
    const Card = CARDS[l.id];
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
                            <motion.div key={l.id} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} transition={{ duration: 0.3, ease }} className="flex w-full justify-center">
                                <Card />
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
                {/* The baseline is an inset shadow and the underline sits inside the
                    row, so nothing pokes out and no scrollbar appears; phones can
                    still swipe the row sideways (scrollbar hidden). */}
                <div role="tablist" aria-label="Industries" className="flex gap-1 overflow-x-auto shadow-[inset_0_-1px_0_#C9CFD6] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
                    {INDUSTRIES.map((ind, i) => (
                        <button key={ind.name} type="button" role="tab" aria-selected={i === sel} onMouseEnter={() => setSel(i)} onFocus={() => setSel(i)} onClick={() => setSel(i)} className={`relative min-h-12 shrink-0 px-4 text-base font-medium transition-colors after:absolute after:inset-x-0 after:bottom-0 after:h-[2px] after:transition-colors ${i === sel ? "text-[#0061AF] after:bg-[#0061AF]" : "text-[#55595E] after:bg-transparent hover:text-[#2E3033]"}`}>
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
