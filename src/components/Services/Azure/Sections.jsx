"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import {
    AppWindow,
    ArrowDown,
    ArrowRight,
    BarChart3,
    Boxes,
    CircleDollarSign,
    Cloud,
    Database,
    Gauge,
    History,
    Layers,
    RefreshCw,
    Search,
    Server,
    ShieldCheck,
    Sparkles,
    SquareCheckBig,
    TrendingUp,
} from "lucide-react";
import { Heading, Lead, ease, section, shadow } from "@/components/Services/DigitalEngineering/Common";

// Microsoft Azure (playbook section 36). One idea runs down the page: start
// from the workloads, then shape the move around them.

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

// The arrow between blocks: across on desktop, down on phones and tablets.
function Connector({ reveal, delay }) {
    return (
        <>
            <motion.span aria-hidden {...reveal({ scaleX: 0, opacity: 0 }, { scaleX: 1, opacity: 1 }, 0.45, delay)} className="relative hidden h-px w-full origin-left self-center bg-[#2D8EC5] lg:block">
                <ArrowRight strokeWidth={1.75} className="absolute -right-1.5 -top-[9px] size-[18px] text-[#2D8EC5]" />
            </motion.span>
            <motion.span aria-hidden {...reveal({ scaleY: 0, opacity: 0 }, { scaleY: 1, opacity: 1 }, 0.4, delay)} className="relative mx-auto block h-8 w-px origin-top bg-[#2D8EC5] lg:hidden">
                <ArrowDown strokeWidth={1.75} className="absolute -bottom-2 left-1/2 size-[18px] -translate-x-1/2 text-[#2D8EC5]" />
            </motion.span>
        </>
    );
}

// A labelled column of rows; on desktop the label hangs above, out of flow,
// so the column centres on its rows and the arrows meet them level.
function Column({ label, items, reveal, delay }) {
    return (
        <div className="relative flex flex-col gap-2">
            <p className="text-sm text-[#55595E] lg:absolute lg:bottom-full lg:left-0 lg:mb-2">{label}</p>
            <ul className="flex flex-col gap-2">
                {items.map(({ Icon, name }, i) => (
                    <motion.li
                        key={name}
                        {...reveal({ opacity: 0, y: 8 }, { opacity: 1, y: 0 }, 0.4, delay + i * 0.06)}
                        className="flex min-h-12 items-center gap-3 rounded-ui-sm border border-[#D3DAE2] bg-white px-4 text-base font-medium text-[#2E3033]"
                    >
                        <Icon aria-hidden strokeWidth={1.75} className="size-[18px] shrink-0 text-[#1C5F85]" />
                        {name}
                    </motion.li>
                ))}
            </ul>
        </div>
    );
}

// ---------------------------------------------------------------------------
// From workloads to outcomes, right under the hero: what you run, Azure with
// backup and governance built in, and what it delivers.
// ---------------------------------------------------------------------------

const WORKLOADS = [
    { Icon: Database, name: "ERP and SAP" },
    { Icon: AppWindow, name: "Business applications" },
    { Icon: BarChart3, name: "Data and reporting" },
    { Icon: Server, name: "Infrastructure" },
];
const OUTCOMES = [
    { Icon: ShieldCheck, name: "Resilience" },
    { Icon: TrendingUp, name: "Scale" },
    { Icon: Sparkles, name: "Innovation" },
];

export function WorkloadRoute() {
    const reveal = useReveal();
    return (
        <section className={`${section} bg-white`}>
            <div className="flex flex-col gap-14 sm:gap-16">
                <div className="flex flex-col gap-3">
                    <Heading accent="End With the Outcomes" className="max-w-[640px]">Start From the Workloads, </Heading>
                    <Lead className="max-w-[767px]">Every Azure decision begins with what you run today and what it has to deliver: resilience, scale and room to innovate.</Lead>
                </div>
                <div className="grid grid-cols-1 items-center gap-4 lg:grid-cols-[minmax(0,1fr)_48px_minmax(0,1.15fr)_48px_minmax(0,1fr)]">
                    <Column label="Your workloads" items={WORKLOADS} reveal={reveal} delay={0} />
                    <Connector reveal={reveal} delay={0.3} />
                    <motion.div
                        {...reveal({ opacity: 0, y: 10 }, { opacity: 1, y: 0 }, 0.5, 0.45)}
                        className={`flex flex-col items-center gap-1 rounded-ui-md border border-[#1C5F85] bg-[#ECF2F9] px-6 py-6 text-center ${shadow}`}
                    >
                        <Image src="/logos/tech/azure.svg" alt="" width={44} height={44} className="mb-2 size-11 object-contain" />
                        <span className="text-xl font-medium text-[#00223D]">Microsoft Azure</span>
                        <span className="mt-3 w-full border-t border-[#C5D6E6] pt-3 text-sm text-[#55595E]">Backup and recovery</span>
                        <span className="w-full border-t border-[#C5D6E6] pt-3 text-sm text-[#55595E]">Governance</span>
                    </motion.div>
                    <Connector reveal={reveal} delay={0.75} />
                    <Column label="Your outcomes" items={OUTCOMES} reveal={reveal} delay={0.9} />
                </div>
            </div>
        </section>
    );
}

// ---------------------------------------------------------------------------
// 3. Business challenges: the five playbook problems, each paired with what a
// plan puts in place.
// ---------------------------------------------------------------------------

const STALLS = [
    { Icon: Server, problem: "Legacy infrastructure", plan: "A readiness review shows what moves, what changes and what stays" },
    { Icon: Gauge, problem: "Capacity constraints", plan: "Migration and modernisation planned around workload needs" },
    { Icon: History, problem: "Recovery gaps", plan: "Backup and recovery designed into the environment" },
    { Icon: CircleDollarSign, problem: "Unclear costs", plan: "Governance that gives cost and ownership a clear home" },
    { Icon: Boxes, problem: "Complex dependencies", plan: "Dependencies mapped before anything moves" },
];

export function Stalls() {
    const reveal = useReveal();
    return (
        <section className={`${section} bg-[#F3F6F9]`}>
            <div className="flex flex-col gap-10 sm:gap-12">
                <div className="flex flex-col gap-3">
                    <Heading accent="Five Familiar Problems" className="max-w-[560px]">Cloud Plans Stall on </Heading>
                    <Lead className="max-w-[767px]">The same five come up in almost every cloud conversation. Each has a plain answer once the workloads are understood.</Lead>
                </div>
                <div className="flex flex-col gap-3">
                    <div className="hidden grid-cols-[minmax(0,1fr)_40px_minmax(0,1fr)] gap-4 text-sm text-[#55595E] md:grid">
                        <span>Where cloud plans stall</span>
                        <span />
                        <span>What a plan puts in place</span>
                    </div>
                    <ul className="flex flex-col gap-3">
                        {STALLS.map(({ Icon, problem, plan }, i) => (
                            <motion.li
                                key={problem}
                                {...reveal({ opacity: 0, y: 10 }, { opacity: 1, y: 0 }, 0.45, i * 0.07)}
                                className="grid grid-cols-1 items-stretch gap-2 md:grid-cols-[minmax(0,1fr)_40px_minmax(0,1fr)] md:gap-4"
                            >
                                <span className="flex min-h-14 items-center gap-3 rounded-ui-sm border border-[#E8D3B5] bg-[#FDF8F1] px-4 py-3 text-base font-medium text-[#6B4A1A]">
                                    <Icon aria-hidden strokeWidth={1.75} className="size-5 shrink-0 text-[#B26A00]" />
                                    {problem}
                                </span>
                                <span aria-hidden className="hidden items-center justify-center text-[#0061AF] md:flex">
                                    <ArrowRight strokeWidth={1.75} className="size-5" />
                                </span>
                                <span className="flex min-h-14 items-center gap-3 rounded-ui-sm border border-[#BFDCCB] bg-[#EEF6F1] px-4 py-3 text-base text-[#1E4D33]">
                                    <SquareCheckBig aria-hidden strokeWidth={1.75} className="size-5 shrink-0 text-[#1C7A4A]" />
                                    {plan}
                                </span>
                            </motion.li>
                        ))}
                    </ul>
                </div>
            </div>
        </section>
    );
}

// ---------------------------------------------------------------------------
// 4/5. Solution and capabilities: the six playbook capabilities as one
// structure. Readiness, migration and modernisation run across the middle;
// architecture and governance sit over the whole move, backup and recovery
// under it. The page's one authored motion: the core row arrives, then the
// layers settle around it. Any block lights under the pointer.
// ---------------------------------------------------------------------------

const block = "group flex min-h-14 items-center justify-center gap-2.5 rounded-ui-sm border border-[#D3DAE2] bg-white px-4 text-base font-medium text-[#2E3033] transition-[background-color,border-color,color,box-shadow] duration-300 hover:border-[#004174] hover:bg-[#004174] hover:text-white hover:shadow-[0px_10px_28px_rgba(10,58,82,0.10)]";
const blockIcon = "size-[18px] shrink-0 text-[#1C5F85] transition-colors duration-300 group-hover:text-white";

function Block({ Icon, children, className = "", motionProps }) {
    return (
        <motion.div {...motionProps} className={`${block} ${className}`}>
            <Icon aria-hidden strokeWidth={1.75} className={blockIcon} />
            {children}
        </motion.div>
    );
}

export function ShapeTheMove() {
    const reveal = useReveal();
    const core = [
        { Icon: Search, name: "Readiness" },
        { Icon: Cloud, name: "Migration" },
        { Icon: RefreshCw, name: "Workload modernisation" },
    ];
    return (
        <section className={`${section} bg-white`}>
            <div className="flex flex-col gap-10 sm:gap-12">
                <div className="flex flex-col gap-3">
                    <Heading accent="Then Shape the Move" className="max-w-[560px]">Review the Workloads First, </Heading>
                    <Lead className="max-w-[767px]">We review workloads and dependencies before shaping migration, modernisation or cloud management activities.</Lead>
                </div>
                <div className="flex flex-col gap-2.5">
                    <Block Icon={SquareCheckBig} motionProps={reveal({ opacity: 0, y: -14 }, { opacity: 1, y: 0 }, 0.5, 0.55)}>Governance</Block>
                    <Block Icon={Layers} motionProps={reveal({ opacity: 0, y: -14 }, { opacity: 1, y: 0 }, 0.5, 0.45)}>Architecture coordination</Block>
                    <div className="grid grid-cols-1 items-center gap-2.5 md:grid-cols-[minmax(0,1fr)_32px_minmax(0,1fr)_32px_minmax(0,1fr)]">
                        {core.map(({ Icon, name }, i) => (
                            <div key={name} className="contents">
                                <Block Icon={Icon} motionProps={reveal({ opacity: 0, scale: 0.97 }, { opacity: 1, scale: 1 }, 0.45, i * 0.1)}>{name}</Block>
                                {i < core.length - 1 && (
                                    <span aria-hidden className="hidden items-center justify-center text-[#0061AF] md:flex">
                                        <ArrowRight strokeWidth={1.75} className="size-5" />
                                    </span>
                                )}
                            </div>
                        ))}
                    </div>
                    <Block Icon={History} motionProps={reveal({ opacity: 0, y: 14 }, { opacity: 1, y: 0 }, 0.5, 0.45)}>Backup and recovery</Block>
                </div>
            </div>
        </section>
    );
}

// ---------------------------------------------------------------------------
// 7. Technologies and platforms: Azure with the platforms around it, joined
// by a branching line that draws in.
// ---------------------------------------------------------------------------

const PLATFORMS = [
    { name: "SAP", logo: "/logos/tech/sap.svg", w: 46 },
    { name: "Microsoft 365", logo: "/logos/tech/microsoft-365.svg", w: 28 },
    { name: "Power BI", logo: "/logos/tech/power-bi.svg", w: 28 },
    { name: "Power Platform", logo: "/logos/tech/power-platform.svg", w: 28 },
    { name: "SharePoint", logo: "/logos/tech/sharepoint.svg", w: 28 },
];

export function Platforms() {
    const reveal = useReveal();
    return (
        <section className={`${section} bg-[#F3F6F9]`}>
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center lg:gap-16">
                <div className="flex flex-col gap-3 lg:col-span-5">
                    <Heading accent="Your Teams Already Use">Azure Alongside the Platforms </Heading>
                    <Lead>Azure rarely stands alone. It hosts and connects the systems your business already runs on.</Lead>
                </div>
                <div className="flex flex-col items-center lg:col-span-7">
                    <motion.div
                        {...reveal({ opacity: 0, y: 10 }, { opacity: 1, y: 0 }, 0.5, 0)}
                        className={`flex items-center gap-3 rounded-ui-md border border-[#1C5F85] bg-[#ECF2F9] px-8 py-5 ${shadow}`}
                    >
                        <Image src="/logos/tech/azure.svg" alt="" width={36} height={36} className="size-9 object-contain" />
                        <span className="text-xl font-medium text-[#00223D]">Microsoft Azure</span>
                    </motion.div>
                    {/* The branch: a trunk down, a rail across, a drop to each tile. */}
                    <motion.span aria-hidden {...reveal({ scaleY: 0 }, { scaleY: 1 }, 0.3, 0.35)} className="block h-6 w-px origin-top bg-[#2D8EC5]" />
                    <div className="relative w-full">
                        <motion.span aria-hidden {...reveal({ scaleX: 0 }, { scaleX: 1 }, 0.5, 0.6)} className="absolute left-[10%] right-[10%] top-0 hidden h-px bg-[#2D8EC5] sm:block" />
                        <ul className="grid grid-cols-2 gap-3 sm:grid-cols-5 sm:gap-3">
                            {PLATFORMS.map((p, i) => (
                                <li key={p.name} className="flex flex-col items-center">
                                    <motion.span aria-hidden {...reveal({ scaleY: 0 }, { scaleY: 1 }, 0.25, 1 + i * 0.06)} className="hidden h-6 w-px origin-top bg-[#2D8EC5] sm:block" />
                                    <motion.div
                                        {...reveal({ opacity: 0, y: 8 }, { opacity: 1, y: 0 }, 0.4, 1.1 + i * 0.06)}
                                        className="flex w-full flex-col items-center gap-2 rounded-ui-sm border border-[#D3DAE2] bg-white px-2 py-4"
                                    >
                                        <Image src={p.logo} alt="" width={p.w} height={28} style={{ width: p.w }} className="h-7 object-contain" />
                                        <span className="text-center text-sm font-medium text-[#2E3033]">{p.name}</span>
                                    </motion.div>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            </div>
        </section>
    );
}

// ---------------------------------------------------------------------------
// Delivery methodology: the six shared stages as one chevron line. Plain at
// rest; the stage under the pointer lights.
// ---------------------------------------------------------------------------

const STAGES = [
    { name: "Understand" },
    { name: "Assess", note: "Workloads and dependencies" },
    { name: "Strategise" },
    { name: "Implement" },
    { name: "Optimise" },
    { name: "Support" },
];

export function Engagement() {
    const reveal = useReveal();
    return (
        <section className={`${section} bg-[#F3F6F9]`}>
            <div className="flex flex-col gap-10 sm:gap-12">
                <div className="flex flex-col gap-3">
                    <Heading accent="Assess" className="max-w-[560px]">Where Azure Work Begins: </Heading>
                    <Lead className="max-w-[767px]">Six stages, and the first decisions are made in Assess: which workloads move, in what order, and what they depend on.</Lead>
                </div>
                <ol className="grid grid-cols-1 gap-2 sm:grid-cols-3 lg:flex lg:gap-1.5">
                    {STAGES.map(({ name, note }, i) => (
                        <motion.li
                            key={name}
                            {...reveal({ opacity: 0, x: -10 }, { opacity: 1, x: 0 }, 0.45, i * 0.07)}
                            className="group relative flex min-h-16 flex-1 flex-col justify-center rounded-ui-sm border border-[#D3DAE2] bg-white px-5 py-3 transition-[background-color,border-color] duration-300 hover:border-[#004174] hover:bg-[#004174] lg:rounded-none lg:border-0 lg:py-0 lg:pl-8 lg:pr-6 lg:[clip-path:polygon(0_0,calc(100%-16px)_0,100%_50%,calc(100%-16px)_100%,0_100%,16px_50%)] lg:first:[clip-path:polygon(0_0,calc(100%-16px)_0,100%_50%,calc(100%-16px)_100%,0_100%)] lg:first:pl-5"
                        >
                            <span className="text-base font-medium text-[#2E3033] transition-colors duration-300 group-hover:text-white">{name}</span>
                            {note && <span className="text-sm text-[#1C5F85] transition-colors duration-300 group-hover:text-white/85">{note}</span>}
                        </motion.li>
                    ))}
                </ol>
            </div>
        </section>
    );
}
