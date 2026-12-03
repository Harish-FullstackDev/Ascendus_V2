"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import {
    Activity,
    ArrowDown,
    ArrowLeftRight,
    ArrowRight,
    CircleDollarSign,
    FlaskConical,
    Gauge,
    History,
    Layers,
    Network,
    Search,
    ShieldCheck,
    SquareCheckBig,
    UserCheck,
} from "lucide-react";
import { ExampleLabel, Heading, Lead, Photo, ease, section } from "@/components/Services/DigitalEngineering/Common";
import afterMovePhoto from "@/assets/Services/CloudMigration/after-move.webp";

// Cloud Migration & Management (playbook section 41). One idea runs down the
// page: a migration is planned before, during and after the move, and the
// "after" is part of the plan from the start.

// Same props on server and client; reduced motion snaps to the end state.
function useReveal() {
    const reduce = useReducedMotion();
    return (from, to, duration, delay = 0) => ({
        initial: from,
        whileInView: to,
        viewport: { once: true, amount: 0.25 },
        transition: reduce ? { duration: 0 } : { duration, ease, delay },
    });
}

// Heading and lead on the left, content on the right (stacks below lg).
function Split({ id, bg, title, accent, lead, children, className = "" }) {
    return (
        <section id={id} className={`${section} ${bg} ${id ? "scroll-mt-[68px]" : ""}`}>
            <div className={`grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-16 ${className}`}>
                <div className="flex flex-col gap-3 lg:col-span-4">
                    <Heading accent={accent}>{title}</Heading>
                    <Lead>{lead}</Lead>
                </div>
                <div className="min-w-0 lg:col-span-8">{children}</div>
            </div>
        </section>
    );
}

// A caption under a group: hovering, focusing or tapping an item shows its
// line; leaving the group brings the default line back.
function useCaption() {
    const [active, setActive] = useState(null);
    const item = (key) => ({
        tabIndex: 0,
        onMouseEnter: () => setActive(key),
        onFocus: () => setActive(key),
        onClick: () => setActive(key),
    });
    const group = {
        onMouseLeave: () => setActive(null),
        onBlur: (e) => {
            if (!e.currentTarget.contains(e.relatedTarget)) setActive(null);
        },
    };
    return { active, item, group };
}

function Caption({ children }) {
    return (
        <p aria-live="polite" className="flex min-h-12 items-center rounded-ui-sm border border-[#C5D6E6] bg-[#ECF2F9] px-4 py-3 text-base font-medium leading-[1.45] text-[#00223D]">
            {children}
        </p>
    );
}

const focusRing = "outline-none focus-visible:ring-2 focus-visible:ring-[#2D8EC5] focus-visible:ring-offset-2";

const PHASES = ["Before", "During", "After"];
const PHASE_NAMES = ["before the move", "during the move", "after the move"];

// ---------------------------------------------------------------------------
// 3. Business challenges: the five playbook problems, each placed on the
// before / during / after track where it tends to surface, and paired with
// the part of the plan that handles it.
// ---------------------------------------------------------------------------

const PROBLEMS = [
    { problem: "Unknown dependencies", phase: 0, handled: "Dependency review before anything moves" },
    { problem: "Downtime", phase: 1, handled: "Testing and a planned cutover window" },
    { problem: "Cost overruns", phase: 2, handled: "Governance gives cost a named owner" },
    { problem: "Inconsistent security", phase: 2, handled: "The same security rules on every workload" },
    { problem: "Limited operational visibility", phase: 2, handled: "Monitoring set up as part of the move" },
];

const grid = "md:grid md:grid-cols-[minmax(0,1.15fr)_216px_minmax(0,1.35fr)] md:items-center md:gap-6";

export function Problems() {
    const reveal = useReveal();
    const [phase, setPhase] = useState("all");
    const hits = PROBLEMS.filter((x) => phase === "all" || x.phase === phase).map((x) => x.problem);
    const result =
        phase === "all"
            ? "Showing all five problems."
            : `${hits.length} ${hits.length > 1 ? "problems tend" : "problem tends"} to show up ${PHASE_NAMES[phase]}: ${hits.join(", ")}.`;
    const filters = [["all", "All"], ...PHASE_NAMES.map((n, k) => [k, n.charAt(0).toUpperCase() + n.slice(1)])];
    return (
        <Split
            bg="bg-white"
            title="Five Problems That Show Up "
            accent="Around a Move"
            lead="These come up in almost every migration. Each tends to surface at a particular point, and each has a part of the plan that handles it."
        >
            <div className="flex flex-col">
                <div role="group" aria-label="Filter by phase" className="flex w-fit max-w-full flex-wrap gap-1 rounded-ui-sm border border-[#C9CFD6] bg-white p-1">
                    {filters.map(([key, label]) => (
                        <button
                            key={label}
                            type="button"
                            aria-pressed={phase === key}
                            onClick={() => setPhase(key)}
                            className={`min-h-10 rounded-[6px] px-4 text-sm font-medium transition-colors sm:text-base ${focusRing} ${phase === key ? "bg-[#00223D] text-white" : "text-[#55595E] hover:text-[#2E3033]"}`}
                        >
                            {label}
                        </button>
                    ))}
                </div>
                <div className="mb-6 mt-3">
                    <Caption>{result}</Caption>
                </div>
                <div aria-hidden className={`hidden border-b border-[#C9CFD6] pb-3 text-sm text-[#55595E] md:px-3 ${grid}`}>
                    <span>Problem</span>
                    <span className="grid grid-cols-3 text-center">
                        {PHASES.map((p) => <span key={p}>{p}</span>)}
                    </span>
                    <span>How the plan handles it</span>
                </div>
                <ul className="flex flex-col divide-y divide-[#E1E6EB] border-b border-[#E1E6EB] md:border-b-[#C9CFD6]">
                    {PROBLEMS.map(({ problem, phase: p, handled }, i) => {
                        // Rows outside the chosen phase dim (on the children:
                        // the row's own opacity belongs to its entrance).
                        const dim = `transition-opacity duration-300 ${phase === "all" || phase === p ? "" : "opacity-35"}`;
                        return (
                        <motion.li
                            key={problem}
                            {...reveal({ opacity: 0, y: 8 }, { opacity: 1, y: 0 }, 0.45, i * 0.06)}
                            className={`group flex flex-col gap-2 py-5 transition-colors duration-300 md:px-3 md:hover:bg-[#F3F6F9] ${grid}`}
                        >
                            <span className={`flex flex-col gap-0.5 ${dim}`}>
                                <span className="text-lg font-medium text-[#2E3033]">{problem}</span>
                                <span className="text-sm text-[#55595E]">Tends to show up {PHASE_NAMES[p]}</span>
                            </span>
                            {/* The track: a line through the three phases, one marker. */}
                            <span aria-hidden className={`relative hidden h-4 grid-cols-3 md:grid ${dim}`}>
                                <span className="absolute inset-x-[16.6%] top-1/2 h-px bg-[#C9CFD6]" />
                                {PHASES.map((label, k) => (
                                    <span key={label} className="relative grid place-items-center">
                                        <span
                                            className={
                                                k === p
                                                    ? "size-3.5 rotate-45 rounded-[2px] bg-[#B26A00] transition-transform duration-300 group-hover:scale-110"
                                                    : "size-1.5 rounded-full bg-[#C9CFD6]"
                                            }
                                        />
                                    </span>
                                ))}
                            </span>
                            <span className={`flex items-start gap-2.5 text-base text-[#1E4D33] ${dim}`}>
                                <SquareCheckBig aria-hidden strokeWidth={1.75} className="mt-0.5 size-[18px] shrink-0 text-[#1C7A4A]" />
                                {handled}
                            </span>
                        </motion.li>
                        );
                    })}
                </ul>
            </div>
        </Split>
    );
}

// ---------------------------------------------------------------------------
// 4/5. Solution and capabilities: the eight playbook capabilities on one
// route, before the move, the move itself, and after it.
// ---------------------------------------------------------------------------

const ROUTE = [
    {
        name: "Before the move",
        stage: "Plan",
        steps: [
            { Icon: Search, name: "Discovery", text: "List the workloads and who uses them.", tip: "Output: an inventory of workloads, their owners and where each one runs today." },
            { Icon: Network, name: "Dependency review", text: "Find what each workload relies on.", tip: "Output: a map of what each workload calls, shares or waits on, so nothing moves without its partners." },
            { Icon: Layers, name: "Migration planning", text: "Group workloads into waves.", tip: "Output: a wave plan with the order, the owners and a test plan for each group." },
        ],
    },
    {
        name: "The move",
        stage: "Go live",
        steps: [
            { Icon: FlaskConical, name: "Testing", text: "Check each wave before it moves.", tip: "Each wave is checked against agreed criteria before it is cut over." },
            { Icon: ArrowLeftRight, name: "Cutover", text: "Switch over in a planned window.", tip: "A planned window, a named team and a clear decision point before the switch." },
        ],
    },
    {
        name: "After the move",
        stage: "Run",
        steps: [
            { Icon: Activity, name: "Monitoring", text: "See how workloads run in the cloud.", tip: "Views and alerts on performance, availability and cost from the first day in the cloud." },
            { Icon: History, name: "Backup", text: "Protect data and plan recovery.", tip: "Backup schedules and a recovery plan that is tried, not just written down." },
            { Icon: SquareCheckBig, name: "Governance", text: "Agree who owns cost, access and change.", tip: "Agreed owners for cost, access and change, reviewed on a regular rhythm." },
        ],
    },
];

// One arrow icon between the cards: across on desktop, down when stacked.
function Arrow() {
    return (
        <span aria-hidden className="grid place-items-center py-2 text-[#2D8EC5] md:py-0">
            <ArrowRight strokeWidth={1.75} className="hidden size-6 md:block" />
            <ArrowDown strokeWidth={1.75} className="size-6 md:hidden" />
        </span>
    );
}

export function Route() {
    const reveal = useReveal();
    const cap = useCaption();
    const tip = ROUTE.flatMap((c) => c.steps).find((x) => x.name === cap.active)?.tip;
    return (
        <Split
            id="route"
            bg="bg-[#F3F6F9]"
            title="One Route "
            accent="From Plan to Run"
            lead="We assess workloads, plan migration waves and define management practices required after transition."
        >
            <div {...cap.group} className="flex flex-col gap-4">
            <div className="grid grid-cols-1 md:grid-cols-[minmax(0,1fr)_40px_minmax(0,1fr)_40px_minmax(0,1fr)] md:items-stretch">
                {ROUTE.map(({ name, stage, steps }, i) => (
                    <div key={name} className="contents">
                        <motion.div
                            {...reveal({ opacity: 0, y: 10 }, { opacity: 1, y: 0 }, 0.45, i * 0.06)}
                            className="group flex flex-col rounded-ui-md border border-[#D3DAE2] bg-white p-5 transition-[background-color,border-color,box-shadow] duration-300 hover:border-[#1C5F85] hover:bg-[#ECF2F9] hover:shadow-[0px_10px_28px_rgba(10,58,82,0.10)]"
                        >
                            <h3 className="text-lg font-medium text-[#2E3033]">{name}</h3>
                            <p className="text-sm font-medium text-[#1C5F85]">{stage}</p>
                            <ul className="mt-4 flex flex-col divide-y divide-[#E1E6EB] transition-colors duration-300 group-hover:divide-[#C5D6E6]">
                                {steps.map(({ Icon, name: step, text }) => (
                                    <li key={step} {...cap.item(step)} className={`flex cursor-default flex-col gap-1 rounded-[4px] py-3 first:pt-0 last:pb-0 ${focusRing}`}>
                                        <span className={`flex items-center gap-2 text-base font-medium transition-colors duration-200 ${cap.active === step ? "text-[#0061AF]" : "text-[#2E3033]"}`}>
                                            <Icon aria-hidden strokeWidth={1.75} className="size-[18px] shrink-0 text-[#1C5F85]" />
                                            {step}
                                        </span>
                                        <span className="pl-[26px] text-sm leading-[1.5] text-[#55595E]">{text}</span>
                                    </li>
                                ))}
                            </ul>
                        </motion.div>
                        {i < ROUTE.length - 1 && <Arrow />}
                    </div>
                ))}
            </div>
            <Caption>{tip ?? "Select a step to see what it produces."}</Caption>
            </div>
        </Split>
    );
}

// ---------------------------------------------------------------------------
// 9. Delivery methodology: the wave plan. The page's one authored motion:
// each wave's bar wipes in along the time axis, one after another, the way
// the waves themselves follow each other. Everything is readable at rest.
// ---------------------------------------------------------------------------

const WAVES = [
    { name: "Wave 1", tip: "Wave 1 moves the simplest workloads first. It proves the route, the tests and the team before anything critical moves.", title: "Lower-risk workloads first", text: "Stand-alone applications, file shares and test environments. They prove the tooling and the cutover routine.", left: 0, width: 44 },
    { name: "Wave 2", tip: "Wave 2 moves workloads that rely on others. The dependency review decides what travels together.", title: "Workloads with more dependencies", text: "Business applications that share data with others. They move once their dependencies are mapped.", left: 26, width: 44 },
    { name: "Wave 3", tip: "Wave 3 moves the hardest workloads last, with lessons from the first two waves already applied.", title: "The most complex workloads", text: "ERP, SAP and core databases. They move last, on a route the earlier waves have proven.", left: 52, width: 48 },
];

export function Waves() {
    const reduce = useReducedMotion();
    const t = (delay, duration = 0.7) => (reduce ? { duration: 0 } : { duration, ease, delay });
    const cap = useCaption();
    const tip = WAVES.find((w) => w.name === cap.active)?.tip;
    return (
        <Split
            bg="bg-white"
            title="Waves Keep the Move "
            accent="Controlled"
            lead="Workloads move in groups, simplest first. Each wave is tested before it moves, and proves the approach for the next one."
        >
            <motion.div initial="hidden" whileInView="shown" viewport={{ once: true, amount: 0.35 }} className="flex flex-col gap-4">
                <ExampleLabel>Example wave plan</ExampleLabel>
                <ol {...cap.group} className="flex flex-col gap-3">
                    {WAVES.map((w, i) => (
                        <li key={w.name} className="grid grid-cols-1 gap-2 md:grid-cols-[64px_minmax(0,1fr)] md:items-center md:gap-4">
                            <span className="text-sm font-medium text-[#2E3033]">{w.name}</span>
                            {/* Track (md+): the bar sits where the wave falls in time. */}
                            <div className="md:rounded-ui-sm md:bg-[#F3F6F9] md:p-2">
                                <motion.div
                                    variants={{
                                        hidden: { clipPath: "inset(0 100% 0 0 round 8px)" },
                                        shown: { clipPath: "inset(0 0% 0 0 round 8px)", transition: t(0.15 + i * 0.4) },
                                    }}
                                    {...cap.item(w.name)}
                                    className={`group flex cursor-default flex-col justify-center gap-1 rounded-ui-sm border border-[#1C5F85] px-4 py-3 transition-colors duration-300 md:ml-[var(--l)] md:w-[var(--w)] ${focusRing} ${cap.active === w.name ? "is-on bg-[#004174]" : "bg-[#ECF2F9]"}`}
                                    style={{ "--l": `${w.left}%`, "--w": `${w.width}%` }}
                                >
                                    <motion.span
                                        variants={{ hidden: { opacity: 0 }, shown: { opacity: 1, transition: t(0.45 + i * 0.4, 0.4) } }}
                                        className="text-base font-medium text-[#00223D] transition-colors duration-300 group-[.is-on]:text-white"
                                    >
                                        {w.title}
                                    </motion.span>
                                    <motion.span
                                        variants={{ hidden: { opacity: 0 }, shown: { opacity: 1, transition: t(0.55 + i * 0.4, 0.4) } }}
                                        className="text-sm leading-[1.45] text-[#1C5F85] transition-colors duration-300 group-[.is-on]:text-white/85"
                                    >
                                        {w.text}
                                    </motion.span>
                                </motion.div>
                            </div>
                        </li>
                    ))}
                </ol>
                <div className="hidden grid-cols-[64px_minmax(0,1fr)] gap-4 md:grid">
                    <span />
                    <span className="flex items-center gap-1.5 text-sm text-[#55595E]">
                        Time
                        <ArrowRight aria-hidden strokeWidth={1.75} className="size-4 text-[#55595E]" />
                    </span>
                </div>
                <Caption>{tip ?? "Select a wave to see what it covers."}</Caption>
            </motion.div>
        </Split>
    );
}

// ---------------------------------------------------------------------------
// 7. Technologies and platforms: the products migrated workloads most often
// connect with, as one strip of logo chips. The caption under the strip says
// how the tool under the pointer fits.
// ---------------------------------------------------------------------------

// `wordmark`: the logo already carries the name, so the chip shows it alone.
const TOOLS = [
    { name: "SAP", logo: "/logos/tech/sap.svg", w: 37, h: 18, wordmark: true, tip: "Business systems that move or connect." },
    { name: "SAP Analytics Cloud", logo: "/logos/tech/sap-analytics.svg", w: 90, h: 18, wordmark: true, tip: "Planning and analytics on SAP data that moves or connects." },
    { name: "Microsoft Azure", logo: "/logos/tech/azure.svg", w: 20, h: 20, tip: "Where migrated workloads land." },
    { name: "Microsoft 365", logo: "/logos/tech/microsoft-365.svg", w: 20, h: 20, tip: "Collaboration tools that sit alongside." },
    { name: "SharePoint", logo: "/logos/tech/sharepoint.svg", w: 20, h: 20, tip: "Document sites that may move." },
    { name: "Power BI", logo: "/logos/tech/power-bi.svg", w: 20, h: 20, tip: "Reporting on migrated data." },
    { name: "Power Platform", logo: "/logos/tech/power-platform.svg", w: 20, h: 20, tip: "Workflows and simple apps connected to migrated data." },
    { name: "Microsoft Teams", logo: "/logos/tech/teams.svg", w: 20, h: 20, tip: "Where teams talk about the move." },
    { name: "Power Automate", logo: "/logos/tech/power-automate.svg", w: 20, h: 20, tip: "Approvals and routines that keep running." },
];

export function Tools() {
    const reveal = useReveal();
    const cap = useCaption();
    const tip = TOOLS.find((x) => x.name === cap.active)?.tip;
    return (
        <Split
            bg="bg-[#F3F6F9]"
            title="Tools the Move "
            accent="Connects With"
            lead="Migrated workloads rarely stand alone. These are the products they most often connect with."
        >
            <div {...cap.group} className="flex flex-col gap-4">
                <ul className="flex flex-wrap gap-2">
                    {TOOLS.map((x, i) => {
                        const on = cap.active === x.name;
                        return (
                            <motion.li
                                key={x.name}
                                {...reveal({ opacity: 0, y: 6 }, { opacity: 1, y: 0 }, 0.4, i * 0.04)}
                                {...cap.item(x.name)}
                                aria-label={x.wordmark ? x.name : undefined}
                                className={`flex min-h-12 cursor-default items-center gap-2.5 rounded-ui-sm border bg-white px-4 py-2.5 transition-[border-color,box-shadow] duration-300 ${focusRing} ${on ? "border-[#1C5F85] shadow-[0px_6px_18px_rgba(10,58,82,0.10)]" : "border-[#D3DAE2]"}`}
                            >
                                <Image src={x.logo} alt="" width={x.w} height={x.h} style={{ width: x.w, height: x.h }} className="shrink-0 object-contain" />
                                {!x.wordmark && <span className="whitespace-nowrap text-base font-medium text-[#2E3033]">{x.name}</span>}
                            </motion.li>
                        );
                    })}
                </ul>
                <Caption>{tip ?? "Select a tool to see how it fits."}</Caption>
            </div>
        </Split>
    );
}

// ---------------------------------------------------------------------------
// 6. Business benefits and outcomes: the six things the playbook intro says
// matter after transition, each needing an owner.
// ---------------------------------------------------------------------------

const OWN = [
    { Icon: ShieldCheck, name: "Security", text: "The same identity, access and protection rules on every workload.", tip: "Routine: access reviews and security alerts checked on a set schedule." },
    { Icon: Gauge, name: "Performance", text: "Workloads checked against how they ran before the move.", tip: "Routine: response times compared with the baseline taken before the move." },
    { Icon: CircleDollarSign, name: "Cost", text: "Spend reviewed against a budget, with someone accountable for it.", tip: "Routine: spend compared with the budget, with changes approved by the owner." },
    { Icon: History, name: "Backup", text: "Data protected and recovery tested, not assumed.", tip: "Routine: restores tested, not just backups taken." },
    { Icon: Activity, name: "Monitoring", text: "Alerts and health checks that reach the right team.", tip: "Routine: alerts routed to a named team and reviewed when they fire." },
    { Icon: UserCheck, name: "Ownership", text: "A named owner for each workload, its access and its changes.", tip: "Routine: owners confirmed whenever a workload or a team changes." },
];

export function AfterTheMove() {
    const reveal = useReveal();
    const cap = useCaption();
    const tip = OWN.find((x) => x.name === cap.active)?.tip;
    return (
        <section className={`${section} bg-white`}>
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-16">
                <div className="flex flex-col gap-8 lg:col-span-5">
                    <div className="flex flex-col gap-3">
                        <Heading accent="After the Move">Six Things to Own </Heading>
                        <Lead>Migration is not complete when workloads move. Once they run in the cloud, each of these needs a named owner and a routine.</Lead>
                    </div>
                    <Photo src={afterMovePhoto} alt="A long aisle of server racks in a data centre" className="aspect-[16/9] lg:aspect-auto lg:h-[440px]" sizes="(min-width: 1024px) 35vw, 100vw" />
                </div>
                <div {...cap.group} className="flex flex-col gap-4 lg:col-span-7 lg:self-center">
                <ul className="grid grid-cols-1 gap-x-8 sm:grid-cols-2">
                    {OWN.map(({ Icon, name, text }, i) => (
                        <motion.li
                            key={name}
                            {...reveal({ opacity: 0, y: 8 }, { opacity: 1, y: 0 }, 0.45, i * 0.06)}
                            {...cap.item(name)}
                            className={`group flex cursor-default gap-4 border-t border-[#E1E6EB] py-6 ${focusRing} ${cap.active === name ? "is-on" : ""}`}
                        >
                            <span aria-hidden className="grid size-10 shrink-0 place-items-center rounded-[10px] bg-[#ECF2F9] transition-colors duration-300 group-[.is-on]:bg-[#004174]">
                                <Icon strokeWidth={1.75} className="size-5 text-[#1C5F85] transition-colors duration-300 group-[.is-on]:text-white" />
                            </span>
                            <div className="flex flex-col gap-1">
                                <h3 className="text-lg font-medium text-[#2E3033]">{name}</h3>
                                <p className="text-base font-light leading-[1.5] text-[#55595E]">{text}</p>
                            </div>
                        </motion.li>
                    ))}
                </ul>
                <Caption>{tip ?? "Select an item to see what it means."}</Caption>
                </div>
            </div>
        </section>
    );
}
