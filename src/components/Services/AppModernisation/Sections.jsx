"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Braces, Check, ChevronDown, ClipboardList, CloudUpload, CodeXml, ScanSearch, Server } from "lucide-react";
import { ExampleLabel, Heading, Lead, Photo, Tag, ease, section, shadow } from "@/components/Services/DigitalEngineering/Common";
import reviewPhoto from "@/assets/Services/BigData/advantages.webp";

// Application Modernisation (playbook section 52). One example runs down the
// page: a warehouse management application built in-house in 2009 that three
// warehouses still depend on every day.

// ---------------------------------------------------------------------------
// Business challenges: the application's health report. Each finding opens to
// the evidence behind it.
// ---------------------------------------------------------------------------

const FINDINGS = [
    {
        title: "Unsupported technology",
        status: "Critical",
        tone: "amber",
        summary: "The platform it runs on no longer receives security updates.",
        evidence: ["Windows Server 2008: extended support ended January 2020", "SQL Server 2008: extended support ended July 2019", "VB.NET on .NET Framework 3.5"],
    },
    {
        title: "Technical debt",
        status: "High",
        tone: "amber",
        summary: "Fifteen years of changes, no automated tests, and logic copied in many places.",
        evidence: ["No automated tests: every change is tested by hand", "Business rules duplicated across screens and stored procedures", "Documentation last updated in 2014"],
    },
    {
        title: "Poor performance",
        status: "High",
        tone: "amber",
        summary: "Month-end slows the warehouse floor down.",
        evidence: ["Pick list generation takes minutes at month-end peaks", "Nightly file to SAP runs into the morning shift", "Reports lock tables while they run"],
    },
    {
        title: "Security and skills constraints",
        status: "Critical",
        tone: "amber",
        summary: "Weak sign-in, and the knowledge sits with one person.",
        evidence: ["Shared logins on scanner terminals, no multi-factor sign-in", "One developer understands the core code", "Hiring for VB.NET and Windows Forms is getting harder"],
    },
];

export function Challenges() {
    const [open, setOpen] = useState(0);
    return (
        <section className={`${section} bg-[#F3F6F9]`}>
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-16">
                <div className="flex flex-col gap-6 lg:col-span-5">
                    <div className="flex flex-col gap-3">
                        <Heading accent="Nobody Wants to Touch">The Application Everyone Depends On and </Heading>
                        <Lead>Legacy applications may be costly to maintain, difficult to integrate and slow to change. Most organisations have at least one. This is what its health report usually says.</Lead>
                    </div>
                    <ul className="flex flex-col gap-2 text-base text-[#55595E]">
                        <li>Used daily by three warehouses</li>
                        <li>Feeds stock and shipments to SAP every night</li>
                        <li>Built in-house in 2009, changed ever since</li>
                    </ul>
                </div>
                <div className="flex flex-col gap-3 lg:col-span-7">
                    <ExampleLabel>Example: health report for a warehouse management application</ExampleLabel>
                    <div className={`overflow-hidden rounded-ui-lg border border-[#D3DAE2] bg-white ${shadow}`}>
                        <div className="flex items-center justify-between gap-4 border-b border-[#E2E7EC] bg-[#F8FAFC] px-5 py-3 text-sm">
                            <span className="font-medium text-[#2E3033]">Application health report</span>
                            <span className="text-[#55595E]">WMS, version 3</span>
                        </div>
                        <ul>
                            {FINDINGS.map((f, i) => {
                                const isOpen = open === i;
                                return (
                                    <li key={f.title} className="border-b border-[#EEF1F4] last:border-0">
                                        <button type="button" onClick={() => setOpen(isOpen ? -1 : i)} aria-expanded={isOpen} className="flex w-full items-center gap-4 px-5 py-4 text-left">
                                            <span className="flex flex-1 flex-col gap-0.5">
                                                <span className="text-base font-medium text-[#2E3033] sm:text-lg">{f.title}</span>
                                                <span className="text-sm text-[#55595E]">{f.summary}</span>
                                            </span>
                                            <Tag tone={f.status === "Critical" ? "amber" : "grey"}>{f.status}</Tag>
                                            <ChevronDown aria-hidden className={`size-5 shrink-0 text-[#55595E] transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`} />
                                        </button>
                                        <div className={`grid transition-[grid-template-rows] duration-500 ease-[cubic-bezier(.16,1,.3,1)] ${isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}>
                                            <div className="overflow-hidden px-5">
                                                <ul className="flex flex-col gap-2 pb-5">
                                                    {f.evidence.map((e) => (
                                                        <li key={e} className="flex gap-3 rounded-[6px] bg-[#F8FAFC] px-3 py-2 text-sm text-[#2E3033]">
                                                            <span aria-hidden className="mt-[7px] h-px w-3 shrink-0 bg-[#B26A00]" />{e}
                                                        </li>
                                                    ))}
                                                </ul>
                                            </div>
                                        </div>
                                    </li>
                                );
                            })}
                        </ul>
                    </div>
                </div>
            </div>
        </section>
    );
}

// ---------------------------------------------------------------------------
// Detailed service offerings: a photograph of an assessment review beside the
// six services, each a card with its icon. Cards rise in one after another.
// ---------------------------------------------------------------------------

const OFFERINGS = [
    { name: "Application assessment", text: "Code, architecture, dependencies, risks and running costs, with a recommendation per module.", Icon: ScanSearch },
    { name: "Architecture review", text: "A target architecture that fits your landscape, security rules and teams.", Icon: Server },
    { name: "Refactoring", text: "Code restructured and moved to supported technology without changing what the business sees.", Icon: CodeXml },
    { name: "Cloud readiness and migration", text: "What can move, in what order, and to which hosting option.", Icon: CloudUpload },
    { name: "API enablement", text: "Legacy functions exposed as APIs, so other systems stop relying on files and database links.", Icon: Braces },
    { name: "Testing and cutover", text: "Regression packs built before change, parallel runs and a rehearsed cutover.", Icon: ClipboardList },
];

export function Offerings() {
    const reduce = useReducedMotion();
    const rise = (i) =>
        reduce
            ? {}
            : {
                initial: { opacity: 0, y: 10 },
                whileInView: { opacity: 1, y: 0 },
                viewport: { once: true, amount: 0.3 },
                transition: { duration: 0.45, ease, delay: i * 0.07 },
            };

    return (
        <section id="services" className={`${section} scroll-mt-[68px] bg-white`}>
            <div className="flex flex-col gap-10">
                <div className="flex max-w-[720px] flex-col gap-3">
                    <Heading accent="at the Pace You Can Absorb">Modernisation Services, </Heading>
                    <Lead className="max-w-[620px]">Start with an assessment and a roadmap, or bring us in for one step of a programme already under way.</Lead>
                </div>
                <div className="grid grid-cols-1 gap-5 lg:grid-cols-12 lg:gap-6">
                    <Photo src={reviewPhoto} alt="Two colleagues reviewing assessment findings on paper and laptop" className="aspect-[4/3] lg:col-span-5 lg:aspect-auto lg:min-h-[480px]" />
                    <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-7 lg:gap-5">
                        {OFFERINGS.map(({ name, text, Icon }, i) => (
                            <motion.li
                                key={name}
                                {...rise(i)}
                                className="group flex flex-col gap-3 rounded-ui-md border border-[#E2E6EC] bg-white p-6 transition-[border-color,box-shadow,transform] duration-300 hover:-translate-y-0.5 hover:border-[#2D8EC5] hover:shadow-[0_8px_24px_rgba(10,58,82,0.08)]"
                            >
                                <Icon aria-hidden strokeWidth={1.6} className="size-6 text-[#0061AF]" />
                                <h3 className="mt-1 text-lg font-medium text-[#2E3033] transition-colors duration-300 group-hover:text-[#0061AF]">{name}</h3>
                                <p className="text-base font-light leading-[1.5] text-[#55595E]">{text}</p>
                            </motion.li>
                        ))}
                    </ul>
                </div>
            </div>
        </section>
    );
}

// ---------------------------------------------------------------------------
// Benefits and outcomes: modernised in phases. A new layer takes over one slice
// at a time while the old application keeps running; it is switched off only
// when nothing depends on it.
// ---------------------------------------------------------------------------

const PHASES = [
    { name: "Today", oldW: 100, newer: [], note: "Everything runs in the old application." },
    { name: "Phase 1", oldW: 74, newer: ["API layer", "SAP interface", "Company sign-in"], note: "An API layer goes in front; the nightly SAP file and old logins go." },
    { name: "Phase 2", oldW: 38, newer: ["API layer", "SAP interface", "Company sign-in", "Picking", "Receiving", "Reporting"], note: "Picking and receiving move to new services; reports move to your reporting tools." },
    { name: "Phase 3", oldW: 0, newer: ["API layer", "SAP interface", "Company sign-in", "Picking", "Receiving", "Reporting", "Inventory"], note: "Inventory moves last; the old application is switched off." },
];
const OUTCOMES = ["Warehouses keep working through every phase", "Supported technology and current security", "Changes in weeks, not quarters", "Lower cost to run and to hire for"];

export function Phased() {
    const [p, setP] = useState(0);
    const ph = PHASES[p];
    return (
        <section className={`${section} bg-[#F3F6F9]`}>
            <div className="flex flex-col gap-10 sm:gap-12">
                <div className="flex flex-col gap-3">
                    <Heading accent="the Business Keeps Running" className="max-w-[560px]">Modernised in Phases, While </Heading>
                    <Lead className="max-w-[767px]">A phased roadmap that considers continuity and risk: the new grows around the old, one slice at a time, until the old can be switched off.</Lead>
                </div>
                <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
                    <div className="flex flex-col gap-4 lg:col-span-8">
                        <ExampleLabel>Example: the warehouse application&apos;s roadmap</ExampleLabel>
                        <div role="tablist" aria-label="Phase" className="grid grid-cols-4 gap-2">
                            {PHASES.map((x, i) => (
                                <button key={x.name} type="button" role="tab" aria-selected={i === p} onClick={() => setP(i)} className={`min-h-11 rounded-ui-sm border text-sm font-medium transition-colors sm:text-base ${i === p ? "border-[#00223D] bg-[#00223D] text-white" : "border-[#C9CFD6] bg-white text-[#2E3033] hover:border-[#0061AF]"}`}>{x.name}</button>
                            ))}
                        </div>
                        <div className={`flex flex-col gap-4 rounded-ui-lg border border-[#D3DAE2] bg-white p-5 sm:p-6 ${shadow}`}>
                            <div className="rounded-[8px] border border-[#D3DAE2] bg-[#F8FAFC] px-4 py-3 text-center text-sm font-medium text-[#2E3033]">Warehouse staff, scanners and SAP</div>
                            <div className="flex min-h-[150px] gap-3">
                                <motion.div initial={false} animate={{ width: `${ph.oldW}%`, opacity: ph.oldW ? 1 : 0 }} transition={{ duration: 0.7, ease }} className="flex shrink-0 items-center justify-center overflow-hidden rounded-[8px] bg-[#F2D6AE] px-3 text-center text-sm font-medium text-[#6B4A1A]">
                                    <span className="whitespace-nowrap">Old application</span>
                                </motion.div>
                                <div className="flex flex-1 flex-wrap content-start gap-2">
                                    <AnimatePresence initial={false}>
                                        {ph.newer.map((n) => (
                                            <motion.span key={n} layout initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.4, ease }} className={`rounded-[6px] px-3 py-2 text-sm font-medium ${n === "API layer" ? "w-full bg-[#004174] text-center text-white" : "bg-[#E8F1FA] text-[#0061AF]"}`}>{n}</motion.span>
                                        ))}
                                    </AnimatePresence>
                                </div>
                            </div>
                            <div className="flex items-center gap-3 rounded-[6px] bg-[#E7F4EC] px-4 py-2.5 text-sm text-[#1C7A4A]"><Check aria-hidden className="size-4" strokeWidth={2.5} /> Warehouses operating normally</div>
                        </div>
                        <AnimatePresence mode="wait" initial={false}>
                            <motion.p key={p} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.25, ease }} className="text-lg leading-[1.5] text-[#2E3033]">{ph.note}</motion.p>
                        </AnimatePresence>
                    </div>
                    <div className="flex flex-col gap-3 lg:col-span-4">
                        <p className="text-sm text-[#55595E]">Outcomes</p>
                        <ul className="flex flex-col border-t border-[#C9CFD6]">
                            {OUTCOMES.map((t) => (
                                <li key={t} className="flex items-start gap-3 border-b border-[#C9CFD6] py-4 text-base text-[#2E3033] sm:text-lg"><Check aria-hidden className="mt-1 size-5 shrink-0 text-[#0061AF]" strokeWidth={2.25} />{t}</li>
                            ))}
                        </ul>
                    </div>
                </div>
            </div>
        </section>
    );
}
