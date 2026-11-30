"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
    ArrowRight,
    ArrowRightLeft,
    BarChart3,
    Blocks,
    Check,
    Code,
    FileSpreadsheet,
    Globe2,
    HardHat,
    HeartHandshake,
    Hourglass,
    Inbox,
    LifeBuoy,
    Network,
    RefreshCcw,
    Settings2,
    ShoppingCart,
    Shuffle,
    Users,
    Wrench,
} from "lucide-react";
import heroBg from "@/assets/Services/RiseWithSap/hero.webp";
import { GROUPS, PROBLEMS, SERVICES, STAGES } from "./data";

export const pad = "px-8 sm:px-[64px]";
export const ease = [0.16, 1, 0.3, 1];
export const sectionY = "py-16 sm:py-20";

export const SERVICE_ICONS = {
    s4hana: RefreshCcw,
    implementation: Settings2,
    migration: ArrowRightLeft,
    rollout: Globe2,
    ams: LifeBuoy,
    support: Wrench,
    btp: Blocks,
    integration: Network,
    analytics: BarChart3,
    ariba: ShoppingCart,
    successfactors: Users,
    ehs: HardHat,
    cx: HeartHandshake,
};

export function Heading({ children, accent, after = "", className = "" }) {
    return (
        <h2 className={`text-2xl font-medium leading-tight text-[#2E3033] sm:text-[32px] ${className}`}>
            {children}
            <span className="text-[#2D8EC5]">{accent}</span>
            {after}
        </h2>
    );
}

export function Lead({ children, className = "" }) {
    return <p className={`text-base font-light leading-[1.6] text-[#55595E] sm:text-lg ${className}`}>{children}</p>;
}

export function ServiceChips({ ids, className = "" }) {
    return (
        <ul className={`flex flex-wrap gap-2 ${className}`}>
            {ids.map((id) => (
                <li key={id}>
                    <Link
                        href={SERVICES[id].href}
                        className="inline-flex min-h-9 items-center rounded-ui-sm border border-[#2d8ec5]/50 bg-white px-3 py-1 text-sm text-[#1c5f85] transition-colors duration-300 hover:border-[#2D8EC5] hover:bg-[#2D8EC5] hover:text-white"
                    >
                        {SERVICES[id].name}
                    </Link>
                </li>
            ))}
        </ul>
    );
}

/* ---------------------------------------------------------------- hero -- */

export function HeroBackground() {
    return (
        <div className="relative h-full w-full overflow-hidden bg-black">
            <Image src={heroBg} alt="" fill priority sizes="100vw" className="object-cover object-[50%_60%]" />
            <div className="absolute inset-0 bg-gradient-to-b from-black/75 via-black/40 to-black/10" />
        </div>
    );
}

const button =
    "inline-flex min-h-12 items-center justify-center gap-2 rounded-ui-sm px-6 py-2.5 text-center text-lg leading-snug font-normal transition-[background-color,color,transform] duration-300 hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98]";

export function HeroText() {
    const reduce = useReducedMotion();
    return (
        <div className={`absolute inset-x-0 top-[16%] sm:top-[21%] ${pad}`}>
            <motion.div
                initial={reduce ? false : { opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, ease }}
                className="w-full max-w-[1057px]"
            >
                <nav aria-label="Breadcrumb" className="text-sm text-white/80 sm:text-base">
                    <Link href="/services/" className="hover:text-white">Services</Link>
                    <span aria-hidden className="px-2 text-white/40">/</span>
                    <span aria-current="page" className="text-white">SAP Core Services</span>
                </nav>
                <div className="mt-3 h-px w-full bg-white/40" />
                <h1 className="mt-6 text-[28px] font-medium capitalize leading-tight text-white sm:text-4xl lg:text-5xl">
                    Transform your enterprise <span className="text-[#68C2F2]">with SAP.</span>
                </h1>
                <p className="mt-6 max-w-[680px] text-base font-normal leading-relaxed text-white/90 sm:text-xl">
                    Your ERP should help the business operate with clarity, control and agility. Ascendus supports SAP
                    planning, implementation, migration, integration, application management and optimisation.
                </p>
                <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:gap-4">
                    <Link href="/contact/" className={`${button} bg-[#0061AF] text-white hover:bg-[#004174]`}>
                        Discuss your SAP requirements
                    </Link>
                    <a href="#sap-services" className={`${button} border border-white/60 text-white hover:bg-white hover:text-[#00223D]`}>
                        See all 13 SAP services
                    </a>
                </div>
            </motion.div>
        </div>
    );
}

/* ------------------------------------------------------------ problems -- */

const PROBLEM_ICONS = { processes: Shuffle, ageing: Hourglass, custom: Code, reporting: FileSpreadsheet, integration: Network, backlog: Inbox };

export function Problems({ bg }) {
    return (
        <section className={`w-full ${bg} ${pad} ${sectionY}`}>
            <div className="flex flex-col gap-10 sm:gap-14">
                <div className="grid grid-cols-1 items-start gap-4 lg:grid-cols-12 lg:gap-12">
                    <Heading accent="holds the business back" className="lg:col-span-5">Where an ageing ERP </Heading>
                    <Lead className="max-w-[640px] lg:col-span-7">
                        Fragmented processes, ageing ERP environments, costly customisations, limited reporting, complex
                        integrations and support backlogs. Most SAP conversations we have start with two or three of these.
                    </Lead>
                </div>

                <ul className="grid grid-cols-1 border-t border-[#C9CFD6] sm:grid-cols-2 lg:grid-cols-3">
                    {PROBLEMS.map((problem, index) => {
                        const Icon = PROBLEM_ICONS[problem.icon];
                        return (
                            <li
                                key={problem.title}
                                className={`group flex flex-col gap-4 border-b border-[#C9CFD6] py-8 sm:py-10 sm:pr-10 ${index % 3 !== 0 ? "lg:border-l lg:pl-10" : ""} ${index % 2 === 1 ? "sm:max-lg:border-l sm:max-lg:pl-10" : ""}`}
                            >
                                <Icon aria-hidden strokeWidth={1.25} className="size-8 text-[#2D8EC5] transition-transform duration-300 group-hover:-translate-y-0.5 sm:size-10" />
                                <h3 className="text-xl font-medium text-[#2E3033] sm:text-2xl">{problem.title}</h3>
                                <p className="text-base font-light leading-[1.6] text-[#55595E] sm:text-lg">{problem.text}</p>
                            </li>
                        );
                    })}
                </ul>
            </div>
        </section>
    );
}

/* ------------------------------------------- solution and capabilities -- */

// The playbook's solution story as four stages on one track. Choosing a stage
// opens a working panel: what we look at, the questions the stage settles,
// what you receive and the services that carry it. Phones get the same track
// as a scrollable row of stage buttons above the panel.
export function Lifecycle({ bg }) {
    const [activeId, setActiveId] = useState("assess");
    const index = STAGES.findIndex((stage) => stage.id === activeId);
    const stage = STAGES[index];

    return (
        <section className={`w-full ${bg} ${pad} ${sectionY}`}>
            <div className="flex flex-col gap-10 sm:gap-12">
                <div className="grid grid-cols-1 items-start gap-4 lg:grid-cols-12 lg:gap-12">
                    <Heading accent="from assessment to support" className="lg:col-span-5">How Ascendus works across SAP, </Heading>
                    <Lead className="max-w-[640px] lg:col-span-7">
                        We assess the SAP landscape, define a transformation or improvement roadmap, implement agreed changes
                        and support the environment after deployment. Choose a stage to see what it involves.
                    </Lead>
                </div>

                {/* Stage track */}
                <div className="relative">
                    <span aria-hidden className="absolute inset-x-0 top-[22px] h-[2px] bg-[#D5DBE1]" />
                    <span
                        aria-hidden
                        className="absolute left-0 top-[22px] h-[2px] bg-[#0061AF] transition-[width] duration-500 ease-[cubic-bezier(.16,1,.3,1)]"
                        style={{ width: `${(index / (STAGES.length - 1)) * 100}%` }}
                    />
                    <ol className="relative flex justify-between gap-2" role="tablist" aria-label="SAP engagement stages">
                        {STAGES.map((s, i) => {
                            const isActive = s.id === activeId;
                            const done = i < index;
                            return (
                                <li key={s.id} className="flex">
                                    <button
                                        type="button"
                                        role="tab"
                                        aria-selected={isActive}
                                        onClick={() => setActiveId(s.id)}
                                        className={`group flex flex-col gap-3 ${i === 0 ? "items-start" : i === STAGES.length - 1 ? "items-end" : "items-center"}`}
                                    >
                                        <span
                                            className={`flex size-11 items-center justify-center rounded-full border-2 text-sm font-medium transition-colors duration-300 ${isActive ? "border-[#0061AF] bg-[#0061AF] text-white" : done ? "border-[#0061AF] bg-white text-[#0061AF]" : "border-[#C9CFD6] bg-white text-[#55595E] group-hover:border-[#2D8EC5]"}`}
                                        >
                                            {done ? <Check aria-hidden strokeWidth={2.25} className="size-5" /> : i + 1}
                                        </span>
                                        <span className={`text-base sm:text-xl ${isActive ? "font-medium text-[#2E3033]" : "text-[#55595E] group-hover:text-[#2E3033]"}`}>{s.name}</span>
                                    </button>
                                </li>
                            );
                        })}
                    </ol>
                </div>

                {/* Stage panel */}
                <div className="overflow-hidden rounded-ui-lg border border-[#C9CFD6] bg-white" role="tabpanel">
                    <AnimatePresence mode="wait" initial={false}>
                        <motion.div
                            key={stage.id}
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -6 }}
                            transition={{ duration: 0.3, ease }}
                            className="grid grid-cols-1 lg:grid-cols-12"
                        >
                            <div className="relative aspect-[16/9] bg-[#565656] lg:col-span-4 lg:aspect-auto">
                                <Image src={stage.image} alt={stage.alt} fill sizes="(min-width: 1024px) 32vw, 100vw" className="object-cover" />
                            </div>
                            <div className="flex flex-col gap-8 p-6 sm:p-8 lg:col-span-8 xl:p-10">
                                <div className="flex flex-col gap-3">
                                    <h3 className="text-xl font-medium text-[#2E3033] sm:text-2xl">{stage.line}</h3>
                                    <p className="text-base font-light leading-[1.6] text-[#55595E] sm:text-lg">{stage.text}</p>
                                </div>
                                <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
                                    <div className="flex flex-col gap-3">
                                        <h4 className="text-sm font-medium text-[#2E3033]">What we work through</h4>
                                        <ul className="flex flex-col">
                                            {stage.work.map((item) => (
                                                <li key={item} className="flex items-start gap-3 border-b border-[#E2E7EC] py-2.5 text-base text-[#2E3033]">
                                                    <Check aria-hidden strokeWidth={2} className="mt-0.5 size-5 shrink-0 text-[#0061AF]" />
                                                    {item}
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                    <div className="flex flex-col gap-6">
                                        <div className="flex flex-col gap-3">
                                            <h4 className="text-sm font-medium text-[#2E3033]">Questions this stage settles</h4>
                                            <ul className="flex flex-col gap-2">
                                                {stage.settles.map((q) => (
                                                    <li key={q} className="rounded-ui-sm bg-[#F3F6F9] px-4 py-3 text-base leading-[1.45] text-[#2E3033]">{q}</li>
                                                ))}
                                            </ul>
                                        </div>
                                        <div className="flex flex-col gap-1 border-l-2 border-[#0061AF] pl-4">
                                            <h4 className="text-sm text-[#55595E]">You receive</h4>
                                            <p className="text-base font-medium text-[#2E3033]">{stage.output}</p>
                                        </div>
                                    </div>
                                </div>
                                <div className="flex flex-col gap-3 border-t border-[#E2E7EC] pt-6">
                                    <h4 className="text-sm font-medium text-[#2E3033]">Services at this stage</h4>
                                    <ServiceChips ids={stage.services} />
                                </div>
                            </div>
                        </motion.div>
                    </AnimatePresence>
                </div>
            </div>
        </section>
    );
}

/* ------------------------------------------------ the thirteen services -- */

function ServiceCard({ id, featured }) {
    const service = SERVICES[id];
    const Icon = SERVICE_ICONS[service.icon];
    return (
        <Link
            href={service.href}
            className="group flex h-full flex-col gap-4 rounded-ui-lg border border-[#D5DBE1] bg-white p-6 transition-[border-color,box-shadow,transform] duration-300 hover:-translate-y-0.5 hover:border-[#2D8EC5] hover:shadow-[0px_10px_28px_rgba(10,58,82,0.10)]"
        >
            <div className="flex items-start justify-between gap-4">
                <span className="flex size-12 shrink-0 items-center justify-center rounded-ui-sm bg-[#ECF2F9]">
                    <Icon aria-hidden strokeWidth={1.5} className="size-6 text-[#1C5F85]" />
                </span>
                <ArrowRight aria-hidden strokeWidth={1.5} className="size-5 shrink-0 text-[#2D8EC5] transition-transform duration-300 group-hover:translate-x-1" />
            </div>
            <h4 className={`font-medium text-[#2E3033] transition-colors group-hover:text-[#0061AF] ${featured ? "text-xl" : "text-lg"}`}>{service.name}</h4>
            <p className="text-base font-light leading-[1.55] text-[#55595E]">{service.intro}</p>
            {featured && (
                <ul className="mt-auto flex flex-wrap gap-1.5 pt-1">
                    {service.tags.map((tag) => (
                        <li key={tag} className="rounded-[4px] bg-[#F3F6F9] px-2.5 py-1 text-sm text-[#2E3033]">{tag}</li>
                    ))}
                </ul>
            )}
        </Link>
    );
}

// All thirteen services on show at once, in priority order: the core
// programme work first and larger, then support, then the services around the
// core and the lines of business.
export function Catalogue({ bg }) {
    return (
        <section id="sap-services" className={`w-full scroll-mt-[68px] ${bg} ${pad} ${sectionY}`}>
            <div className="flex flex-col gap-10 sm:gap-14">
                <div className="grid grid-cols-1 items-start gap-4 lg:grid-cols-12 lg:gap-12">
                    <Heading accent="grouped by what you need" className="lg:col-span-5">Thirteen SAP services, </Heading>
                    <Lead className="max-w-[640px] lg:col-span-7">
                        S/4HANA transformation, implementation, migration, rollouts, application management, functional and
                        technical support, BTP, integration, Ariba, SuccessFactors, analytics, EHS and customer experience.
                    </Lead>
                </div>

                <div className="flex flex-col">
                    {GROUPS.map((group) => (
                        <div key={group.name} className="grid grid-cols-1 gap-6 border-t border-[#C9CFD6] py-8 first:pt-8 lg:grid-cols-12 lg:gap-12 lg:py-10">
                            <div className="flex flex-col gap-2 self-start lg:sticky lg:top-28 lg:col-span-3">
                                <h3 className="text-xl font-medium text-[#2E3033]">{group.name}</h3>
                                <p className="text-base font-light leading-[1.5] text-[#55595E]">{group.text}</p>
                                <p className="text-sm text-[#1C5F85]">
                                    {group.services.length} {group.services.length === 1 ? "service" : "services"}
                                </p>
                            </div>
                            <ul className={`grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-9 ${group.featured ? "" : "xl:grid-cols-3"}`}>
                                {group.services.map((id) => (
                                    <li key={id}>
                                        <ServiceCard id={id} featured={group.featured} />
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
