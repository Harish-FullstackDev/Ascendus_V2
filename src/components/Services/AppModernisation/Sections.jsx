"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useInView, useReducedMotion } from "framer-motion";
import { Braces, Check, ClipboardList, CloudUpload, CodeXml, ScanSearch, Server } from "lucide-react";
import { ExampleLabel, Heading, Lead, Photo, Tag, ease, section, shadow } from "@/components/Services/DigitalEngineering/Common";
import reviewPhoto from "@/assets/Services/BigData/advantages.webp";
import { useCenterLock } from "./useCenterLock";

// Application Modernisation (playbook section 52). One example runs down the
// page: a warehouse management application built in-house in 2009 that three
// warehouses still depend on every day.

// ---------------------------------------------------------------------------
// Business challenges: the application's health report (findings data).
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

// Who depends on the application, drawn into it with arrows.
const DEPENDENTS = [
    { text: "Used daily by three warehouses" },
    { text: "Feeds stock and shipments to SAP every night", sap: true },
    { text: "Built in-house in 2009, changed ever since" },
];

const SEVERITY = {
    Critical: { bar: "bg-[#2A4361]", tag: "amber" },
    High: { bar: "bg-[#E2B66B]", tag: "grey" },
};

// Small drawn "SAP" tag (a plain mark, not SAP's artwork).
function SapMark() {
    return (
        <svg viewBox="0 0 44 20" role="img" aria-label="SAP" className="block h-3.5 w-auto shrink-0 text-[#8A9099]">
            <path d="M0.5 0.5H43.2L33.7 19.5H0.5V0.5Z" fill="currentColor" fillOpacity="0.14" stroke="currentColor" strokeWidth="1" />
            <text x="6" y="14" fill="currentColor" fontSize="10.5" fontWeight="700" letterSpacing="0.4">SAP</text>
        </svg>
    );
}

// Business challenges as a health report. Left: who depends on the
// application, with arrows into it. Right: the application, then its four
// risk layers stacked under it, each with a severity bar. A layer shows its
// evidence on hover or focus (tap on touch); the first is open at rest. On
// entry the arrows draw in, then the layers rise one by one.
export function Challenges() {
    const reduce = useReducedMotion();
    const [open, setOpen] = useState(0);
    const card = useRef(null);
    const app = useRef(null);
    const nodes = useRef([]);
    const [wires, setWires] = useState(null);
    const inView = useInView(card, { once: true, amount: 0.3 });
    const counts = ["Critical", "High"].map((k) => [k, FINDINGS.filter((f) => f.status === k).length]);

    // Curved arrows from each dependent's right edge into the application's
    // left edge. Each lands on its own point down that edge and arrives level,
    // so its open chevron points straight in and never overlaps another.
    // Re-measured whenever the card resizes.
    useEffect(() => {
        const el = card.current;
        if (!el) return undefined;
        const measure = () => {
            const c = el.getBoundingClientRect();
            const a = app.current?.getBoundingClientRect();
            if (!a || window.innerWidth < 1024) return setWires(null);
            const appX = a.left - c.left - 3; // tip stops just short of the edge
            const appY = a.top + a.height / 2 - c.top;
            const spread = Math.min(14, a.height / 2 - 10);
            setWires(
                nodes.current.map((n, i) => {
                    const r = n.getBoundingClientRect();
                    const x1 = r.right - c.left;
                    const y1 = r.top + r.height / 2 - c.top;
                    const y2 = appY + (i - (nodes.current.length - 1) / 2) * spread;
                    // One smooth curve: a short level start, a long level
                    // approach, so even the steepest arrow (from the lowest
                    // box) bends gently and arrives level under its pointer.
                    const w = appX - x1;
                    return {
                        line: `M${x1} ${y1} C${x1 + w * 0.4} ${y1}, ${appX - w * 0.7} ${y2}, ${appX} ${y2}`,
                        head: `M${appX - 6} ${y2 - 4.5} L${appX} ${y2} L${appX - 6} ${y2 + 4.5}`,
                    };
                })
            );
        };
        measure();
        // Again once the dependents have slid into place.
        const settle = inView ? setTimeout(measure, 900) : 0;
        const ro = new ResizeObserver(measure);
        ro.observe(el);
        return () => {
            clearTimeout(settle);
            ro.disconnect();
        };
    }, [inView]);

    const shown = inView ? "shown" : "hidden";
    const t = (duration, delay) => (reduce ? { duration: 0 } : { duration, ease, delay });

    return (
        <section className={`${section} bg-[#F3F6F9]`}>
            <div className="flex flex-col gap-10 sm:gap-12">
                <div className="flex flex-col gap-3">
                    <Heading accent="Nobody Wants to Touch" className="max-w-[640px]">The Application Everyone Depends On and </Heading>
                    <Lead className="max-w-[767px]">Legacy applications may be costly to maintain, difficult to integrate and slow to change. Most organisations have at least one. This is what its health report usually says.</Lead>
                </div>

                <div className="flex flex-col gap-3">
                    <ExampleLabel>Example: health report for a warehouse management application</ExampleLabel>
                    <div ref={card} className={`relative rounded-ui-lg border border-[#D3DAE2] bg-white p-5 sm:p-8 ${shadow}`}>
                        {wires && (
                            <svg aria-hidden className="pointer-events-none absolute inset-0 hidden h-full w-full overflow-visible lg:block">
                                {wires.map(({ line, head }, i) => (
                                    <g key={i}>
                                        <motion.path
                                            d={line}
                                            fill="none"
                                            stroke="#9FB4C7"
                                            strokeWidth="1.5"
                                            strokeLinecap="round"
                                            initial="hidden"
                                            animate={shown}
                                            variants={{ hidden: { pathLength: 0, opacity: 0 }, shown: { pathLength: 1, opacity: 1, transition: t(0.7, 0.15 + i * 0.1) } }}
                                        />
                                        {/* The pointer appears once its line has arrived. */}
                                        <motion.path
                                            d={head}
                                            fill="none"
                                            stroke="#7C93A8"
                                            strokeWidth="1.5"
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            initial="hidden"
                                            animate={shown}
                                            variants={{ hidden: { opacity: 0 }, shown: { opacity: 1, transition: t(0.2, 0.8 + i * 0.1) } }}
                                        />
                                    </g>
                                ))}
                            </svg>
                        )}

                        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-24">
                            {/* Who depends on it */}
                            <div className="flex flex-col gap-3 lg:col-span-4">
                                <p className="text-sm font-medium uppercase tracking-[0.05em] text-[#5C7088]">Who depends on it</p>
                                <ul className="flex flex-col gap-3">
                                    {DEPENDENTS.map((d, i) => (
                                        <motion.li
                                            key={d.text}
                                            ref={(n) => (nodes.current[i] = n)}
                                            initial="hidden"
                                            animate={shown}
                                            variants={{ hidden: { opacity: 0, x: -10 }, shown: { opacity: 1, x: 0, transition: t(0.5, i * 0.08) } }}
                                            className="relative z-10 flex items-center justify-between gap-3 rounded-ui-sm border border-[#D3DAE2] bg-[#F8FAFC] px-4 py-3 text-base text-[#2E3033]"
                                        >
                                            {d.text}
                                            {d.sap && <SapMark />}
                                        </motion.li>
                                    ))}
                                </ul>
                                {/* What the report adds up to, in the layers' own severity bars. */}
                                <div className="mt-5 flex flex-col gap-2 border-t border-[#E2E7EC] pt-5">
                                    <p className="text-sm font-medium uppercase tracking-[0.05em] text-[#5C7088]">Findings</p>
                                    {counts.map(([k, n]) => (
                                        <p key={k} className="flex items-center gap-3 text-base text-[#2E3033]">
                                            <span aria-hidden className={`h-5 w-1 rounded-[1px] ${SEVERITY[k].bar}`} />
                                            {n} {k.toLowerCase()}
                                        </p>
                                    ))}
                                </div>
                            </div>

                            {/* The application and its risk layers */}
                            <div className="flex flex-col lg:col-span-8">
                                <div ref={app} className="relative z-10 flex flex-wrap items-center justify-between gap-x-4 gap-y-1 rounded-ui-sm bg-[#00223D] px-5 py-4 text-white">
                                    <h3 className="text-lg font-medium">Application health report</h3>
                                    <span className="text-sm text-white/75">WMS, version 3</span>
                                </div>
                                <span aria-hidden className="mx-auto h-4 w-[3px] bg-[#1C5F85]" />
                                <ul className="flex flex-col gap-2">
                                    {FINDINGS.map((f, i) => {
                                        const isOpen = open === i;
                                        const sev = SEVERITY[f.status];
                                        return (
                                            <motion.li
                                                key={f.title}
                                                initial="hidden"
                                                animate={shown}
                                                variants={{ hidden: { opacity: 0, y: 12 }, shown: { opacity: 1, y: 0, transition: t(0.5, 0.45 + i * 0.08) } }}
                                                onMouseEnter={() => setOpen(i)}
                                                className={`relative overflow-hidden rounded-ui-sm border bg-white transition-[border-color,box-shadow] duration-300 ${isOpen ? "border-[#B9D3E8] shadow-[0_2px_8px_rgba(10,58,82,0.08)]" : "border-[#E2E7EC]"}`}
                                            >
                                                <span aria-hidden className={`absolute inset-y-0 left-0 w-1 ${sev.bar}`} />
                                                <button
                                                    type="button"
                                                    aria-expanded={isOpen}
                                                    onFocus={() => setOpen(i)}
                                                    onClick={() => setOpen(i)}
                                                    className="flex w-full items-start gap-4 py-4 pl-6 pr-4 text-left sm:pr-5"
                                                >
                                                    <span className="flex flex-1 flex-col gap-0.5">
                                                        <span className="text-base font-medium text-[#2E3033] sm:text-lg">{f.title}</span>
                                                        <span className="text-sm text-[#55595E]">{f.summary}</span>
                                                    </span>
                                                    <Tag tone={sev.tag} className="mt-1">{f.status}</Tag>
                                                </button>
                                                <div className={`grid transition-[grid-template-rows] duration-500 ease-[cubic-bezier(.16,1,.3,1)] ${isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}>
                                                    <div className="overflow-hidden">
                                                        <ul className="flex flex-col gap-2 pb-4 pl-6 pr-4 sm:pr-5">
                                                            {f.evidence.map((e) => (
                                                                <li key={e} className="flex gap-3 rounded-[6px] bg-[#F8FAFC] px-3 py-2 text-sm text-[#2E3033]">
                                                                    <span aria-hidden className="mt-[9px] h-px w-3 shrink-0 bg-[#2A4361]" />{e}
                                                                </li>
                                                            ))}
                                                        </ul>
                                                    </div>
                                                </div>
                                            </motion.li>
                                        );
                                    })}
                                </ul>
                            </div>
                        </div>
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

// Today to Phase 3 by scrolling. The section keeps its size: when the band
// from the heading to the phase note reaches the middle of the screen (equal
// space above and below), the page holds and the scroll walks the phases
// instead; after Phase 3 the page carries on. Scrolling up walks back. Where
// that band is taller than the screen (phones), the roadmap itself (example
// label to note) is the band. The tabs still jump straight to a phase.
const PHASE_STEP = 300; // px of scroll per phase
const PHASE_RANGE = PHASES.length * PHASE_STEP;

export function Phased() {
    const head = useRef(null);
    const roadmap = useRef(null);
    const note = useRef(null);
    const getBand = () => {
        const n = note.current?.getBoundingClientRect();
        const h = head.current?.getBoundingClientRect();
        const r = roadmap.current?.getBoundingClientRect();
        if (!n || !h || !r) return null;
        const full = { top: h.top, bottom: n.bottom };
        return window.innerWidth >= 1024 ? full : { top: r.top, bottom: n.bottom };
    };
    const { pos, jump } = useCenterLock(getBand, PHASE_RANGE);
    const p = Math.min(PHASES.length - 1, Math.floor(pos / PHASE_STEP));
    const ph = PHASES[p];
    return (
        <section className={`${section} bg-[#F3F6F9]`}>
            <div className="flex flex-col gap-10 sm:gap-12 xl:[@media(max-height:800px)]:gap-6">
                <div ref={head} className="flex flex-col gap-3">
                    <Heading accent="the Business Keeps Running" className="max-w-[560px]">Modernised in Phases, While </Heading>
                    <Lead className="max-w-[767px]">A phased roadmap that considers continuity and risk: the new grows around the old, one slice at a time, until the old can be switched off.</Lead>
                </div>
                <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
                    <div ref={roadmap} className="flex flex-col gap-4 lg:col-span-8">
                        <ExampleLabel>Example: the warehouse application&apos;s roadmap</ExampleLabel>
                        <div className="flex flex-col gap-2">
                            <div role="tablist" aria-label="Phase" className="grid grid-cols-4 gap-2">
                                {PHASES.map((x, i) => (
                                    <button key={x.name} type="button" role="tab" aria-selected={i === p} onClick={() => jump(i * PHASE_STEP + PHASE_STEP / 2)} className={`min-h-11 rounded-ui-sm border text-sm font-medium transition-colors duration-300 sm:text-base ${i === p ? "border-[#00223D] bg-[#00223D] text-white" : "border-[#C9CFD6] bg-white text-[#2E3033] hover:border-[#0061AF]"}`}>{x.name}</button>
                                ))}
                            </div>
                            {/* How far through the phases the scroll has walked. */}
                            <div aria-hidden className="h-[3px] overflow-hidden rounded-full bg-[#DCE3EA]">
                                <div className="h-full origin-left bg-[#0061AF]" style={{ transform: `scaleX(${pos / PHASE_RANGE})` }} />
                            </div>
                        </div>
                        <div className={`flex flex-col gap-4 rounded-ui-lg border border-[#D3DAE2] bg-white p-5 sm:p-6 xl:[@media(max-height:800px)]:p-4 ${shadow}`}>
                            <div className="rounded-[8px] border border-[#D3DAE2] bg-[#F8FAFC] px-4 py-3 text-center text-sm font-medium text-[#2E3033]">Warehouse staff, scanners and SAP</div>
                            {/* Fixed height, sized for the most crowded phase at each width,
                                so neither the card nor the old block changes height while
                                phases switch (chips wrap tall for a moment as the old block
                                resizes; the row clips that). */}
                            <div className="flex h-[266px] sm:h-[176px] xl:h-[150px] xl:[@media(max-height:800px)]:h-[128px]">
                                {/* The 12px gutter and padding ride on the old block, so
                                    they close with it. */}
                                <motion.div initial={false} animate={{ width: `${ph.oldW}%`, marginRight: ph.oldW && ph.newer.length ? 12 : 0, paddingLeft: ph.oldW ? 12 : 0, paddingRight: ph.oldW ? 12 : 0, opacity: ph.oldW ? 1 : 0 }} transition={{ duration: 0.7, ease }} className="flex shrink-0 items-center justify-center overflow-hidden rounded-[8px] bg-[#C9D0D8] text-center text-sm font-medium text-[#1A3454]">
                                    <span>Old application</span>
                                </motion.div>
                                <div className="relative flex min-w-0 flex-1 flex-wrap content-start gap-2 overflow-hidden">
                                    {/* popLayout: leaving chips stop taking space at once. */}
                                    <AnimatePresence initial={false} mode="popLayout">
                                        {ph.newer.map((n) => (
                                            <motion.span key={n} layout initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.4, ease }} className={`rounded-[6px] px-3 py-2 text-sm font-medium ${n === "API layer" ? "w-full bg-[#004174] text-center text-white" : "bg-[#E8F1FA] text-[#0061AF]"}`}>{n}</motion.span>
                                        ))}
                                    </AnimatePresence>
                                </div>
                            </div>
                            <div className="flex items-center gap-3 rounded-[6px] bg-[#EEF6F1] px-4 py-2.5 text-sm text-[#00794C]"><Check aria-hidden className="size-4" strokeWidth={2.5} /> Warehouses operating normally</div>
                        </div>
                        <div ref={note} className="min-h-[4.5em] sm:min-h-[3em] xl:min-h-[1.5em]">
                            <AnimatePresence mode="wait" initial={false}>
                                <motion.p key={p} aria-live="polite" initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.25, ease }} className="text-lg leading-[1.5] text-[#2E3033]">{ph.note}</motion.p>
                            </AnimatePresence>
                        </div>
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
