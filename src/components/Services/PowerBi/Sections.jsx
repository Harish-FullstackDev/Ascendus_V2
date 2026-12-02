"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import {
    ArrowRight,
    BarChart3,
    Clock,
    Database,
    FileSpreadsheet,
    Layers,
    Lock,
    Search,
    Split,
    Unplug,
} from "lucide-react";
import { ExampleLabel, Heading, Lead, ease, section, shadow } from "@/components/Services/DigitalEngineering/Common";

// Power BI & Business Analytics (playbook section 38). One example runs down
// the page: a single KPI, gross margin, that finance, sales and operations
// each report differently until it is agreed once and built on one model.

// Same props on server and client; reduced motion snaps to the end state.
function useReveal() {
    const reduce = useReducedMotion();
    return (from, to, duration, delay = 0) => ({
        initial: from,
        whileInView: to,
        viewport: { once: true, amount: 0.3 },
        transition: reduce ? { duration: 0 } : { duration, ease, delay },
    });
}

// ---------------------------------------------------------------------------
// The route from data to decision, right under the hero: where the figures
// live today, the one model that agrees them, the reports, and who decides.
// ---------------------------------------------------------------------------

const ROUTE = [
    { label: "Your data", body: "sources" },
    { label: "One model", body: "model" },
    { label: "Your reports", body: "reports", lit: true },
    { label: "Your decisions", body: "decisions" },
];

function RouteBody({ kind }) {
    if (kind === "sources") {
        return (
            <div className="flex w-full flex-col gap-2">
                {["SAP", "SharePoint"].map((s) => (
                    <span key={s} className="rounded-ui-sm border border-[#D3DAE2] bg-white py-1.5 text-center text-sm font-medium text-[#2E3033]">{s}</span>
                ))}
                <span className="text-center text-sm text-[#55595E]">Spreadsheets and other systems</span>
            </div>
        );
    }
    if (kind === "model") {
        return (
            <div className="flex flex-col items-center gap-2">
                <Layers aria-hidden strokeWidth={1.75} className="size-7 text-[#1C5F85]" />
                <span className="text-base font-medium text-[#2E3033]">Agreed measures</span>
            </div>
        );
    }
    if (kind === "reports") {
        return (
            <div className="flex w-full flex-col items-center gap-2">
                <span className="w-full rounded-ui-sm border border-white/50 py-1.5 text-center text-base font-medium text-white">Power BI</span>
                <span className="text-sm text-white/80">Dashboards</span>
            </div>
        );
    }
    return (
        <div className="flex flex-col items-center gap-2">
            <BarChart3 aria-hidden strokeWidth={1.75} className="size-7 text-[#1C5F85]" />
            <span className="text-base font-medium text-[#2E3033]">Finance and operations</span>
        </div>
    );
}

export function DataRoute() {
    const reveal = useReveal();
    return (
        <section className={`${section} bg-white`}>
            <ol aria-label="From your data to your decisions" className="grid grid-cols-1 items-stretch gap-3 sm:grid-cols-2 lg:grid-cols-[1fr_auto_1fr_auto_1fr_auto_1fr] lg:gap-4">
                {ROUTE.map((r, i) => (
                    <li key={r.label} className="contents">
                        <motion.div
                            {...reveal({ opacity: 0, y: 14 }, { opacity: 1, y: 0 }, 0.5, i * 0.1)}
                            className={`flex min-h-[176px] flex-col items-center justify-center gap-4 rounded-ui-md border p-5 ${r.lit ? `border-[#004174] bg-[#004174] ${shadow}` : "border-[#D3DAE2] bg-white"}`}
                        >
                            <span className={`text-sm font-medium ${r.lit ? "text-white/80" : "text-[#55595E]"}`}>{r.label}</span>
                            <RouteBody kind={r.body} />
                        </motion.div>
                        {i < ROUTE.length - 1 && (
                            <motion.span
                                aria-hidden
                                {...reveal({ opacity: 0, x: -6 }, { opacity: 1, x: 0 }, 0.4, 0.15 + i * 0.1)}
                                className="hidden items-center justify-center text-[#0061AF] lg:flex"
                            >
                                <ArrowRight strokeWidth={1.75} className="size-5" />
                            </motion.span>
                        )}
                    </li>
                ))}
            </ol>
        </section>
    );
}

// ---------------------------------------------------------------------------
// 3. Business challenges. Left: the same KPI in three reports, three answers.
// Right: the four problems, each with the change that answers it.
// ---------------------------------------------------------------------------

const ANSWERS = [
    { source: "Finance pack", value: "18.4%", note: "After rebates" },
    { source: "Sales sheet", value: "21.0%", note: "List prices" },
    { source: "Operations report", value: "16.9%", note: "Includes freight" },
];

const PROBLEMS = [
    { Icon: Split, title: "Conflicting KPIs", fix: "One agreed definition for each KPI" },
    { Icon: FileSpreadsheet, title: "Spreadsheet reporting", fix: "Reports built from connected sources" },
    { Icon: Clock, title: "Delayed packs", fix: "Current information when leaders need it" },
    { Icon: Unplug, title: "Disconnected data", fix: "Sources brought together in one model" },
];

export function Challenges() {
    const reveal = useReveal();
    return (
        <section className={`${section} bg-[#F3F6F9]`}>
            <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
                <div className="flex flex-col gap-8 lg:col-span-5">
                    <div className="flex flex-col gap-3">
                        <Heading accent="Slow Every Decision">Conflicting Numbers </Heading>
                        <Lead>Executives need trusted measures and timely insight, not dashboards that reproduce inconsistent spreadsheets.</Lead>
                    </div>
                    <div className="flex flex-col gap-4">
                        <ExampleLabel>One KPI, three answers: gross margin for November</ExampleLabel>
                        <ul className="flex flex-col gap-3">
                            {ANSWERS.map((a, i) => (
                                <motion.li
                                    key={a.source}
                                    {...reveal({ opacity: 0, x: -12 }, { opacity: 1, x: 0 }, 0.5, i * 0.1)}
                                    style={{ marginLeft: i * 20 }}
                                    className={`flex items-center justify-between gap-4 rounded-ui-sm border border-[#D3DAE2] bg-white px-4 py-3 ${shadow}`}
                                >
                                    <span className="flex flex-col">
                                        <span className="text-xs font-medium uppercase tracking-[0.05em] text-[#5C7088]">{a.source}</span>
                                        <span className="text-sm text-[#55595E]">{a.note}</span>
                                    </span>
                                    <span className="text-2xl font-medium tabular-nums text-[#B26A00]">{a.value}</span>
                                </motion.li>
                            ))}
                        </ul>
                    </div>
                </div>

                <ul className="flex flex-col border-t border-[#C9CFD6] lg:col-span-7">
                    {PROBLEMS.map(({ Icon, title, fix }, i) => (
                        <motion.li
                            key={title}
                            {...reveal({ opacity: 0, y: 12 }, { opacity: 1, y: 0 }, 0.5, 0.1 + i * 0.08)}
                            className="flex items-start gap-5 border-b border-[#C9CFD6] py-6"
                        >
                            <span aria-hidden className="grid size-12 shrink-0 place-items-center rounded-[10px] bg-[#ECF2F9]">
                                <Icon strokeWidth={1.75} className="size-6 text-[#1C5F85]" />
                            </span>
                            <span className="flex flex-col gap-1.5">
                                <span className="text-xl font-medium text-[#2E3033]">{title}</span>
                                <span className="flex items-center gap-2 text-base text-[#0061AF]">
                                    <ArrowRight aria-hidden strokeWidth={1.75} className="size-4 shrink-0" />
                                    {fix}
                                </span>
                            </span>
                        </motion.li>
                    ))}
                </ul>
            </div>
        </section>
    );
}

// ---------------------------------------------------------------------------
// 4. Solution and capabilities: five building blocks as a rising staircase,
// each step one block higher, ending on access and adoption.
// ---------------------------------------------------------------------------

const BLOCKS = [
    { Icon: Search, title: "KPI discovery", text: "Agree the questions leaders ask and the measures that answer them." },
    { Icon: Database, title: "Data-source assessment", text: "Review where each figure comes from and how reliable it is." },
    { Icon: Layers, title: "Modelling", text: "Bring the sources together into one consistent model." },
    { Icon: BarChart3, title: "Power BI dashboards", text: "Shape reports for finance and operations." },
    { Icon: Lock, title: "Access and adoption", text: "Set who sees what, and help teams use the reports." },
];

export function Blocks() {
    const reveal = useReveal();
    return (
        <section id="building-blocks" className={`${section} scroll-mt-[68px] bg-white`}>
            <div className="flex flex-col gap-10 sm:gap-14">
                <div className="flex flex-col items-center gap-3 text-center">
                    <Heading accent="One Trusted View" className="max-w-[640px]">Five Building Blocks, </Heading>
                    <Lead className="max-w-[767px]">We define business questions, KPI ownership and data sources, then shape reporting for finance and operations.</Lead>
                </div>
                {/* Each step stands 24px taller than the last (lg up). */}
                <ol className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5 lg:items-end">
                    {BLOCKS.map(({ Icon, title, text }, i) => {
                        const last = i === BLOCKS.length - 1;
                        return (
                            <motion.li
                                key={title}
                                {...reveal({ opacity: 0, y: 24 }, { opacity: 1, y: 0 }, 0.55, i * 0.09)}
                                style={{ "--step": `${200 + i * 24}px` }}
                                className={`flex flex-col gap-3 rounded-ui-md border p-5 lg:min-h-[var(--step)] ${last ? `border-[#004174] bg-[#004174] text-white ${shadow}` : "border-[#D3DAE2] bg-[#F8FAFC]"}`}
                            >
                                <span className="flex items-center justify-between">
                                    <Icon aria-hidden strokeWidth={1.75} className={`size-6 ${last ? "text-white/90" : "text-[#1C5F85]"}`} />
                                    <span className={`text-sm tabular-nums ${last ? "text-white/70" : "text-[#8A9099]"}`}>{String(i + 1).padStart(2, "0")}</span>
                                </span>
                                <h3 className={`text-lg font-medium leading-snug ${last ? "text-white" : "text-[#2E3033]"}`}>{title}</h3>
                                <p className={`text-base font-light leading-[1.5] ${last ? "text-white/85" : "text-[#55595E]"}`}>{text}</p>
                            </motion.li>
                        );
                    })}
                </ol>
            </div>
        </section>
    );
}

// ---------------------------------------------------------------------------
// 7. Technologies and platforms: Power BI with the tools around it, in three
// groups. Hovering (or focusing) a tool tells how it fits; the panel reads
// at rest with Power BI's own role.
// ---------------------------------------------------------------------------

const TOOL_GROUPS = [
    {
        name: "Data sources",
        tools: [
            { name: "SAP", logo: "/logos/tech/sap-ecc.svg", fit: "Billing, cost and inventory figures come straight from SAP, so margin is calculated from the system of record." },
            { name: "Azure SQL", logo: "/logos/tech/azure-sql.svg", fit: "Data from other line-of-business systems is staged in Azure SQL before it reaches the model." },
            { name: "SharePoint", logo: "/logos/tech/sharepoint.svg", fit: "Targets and budgets that live in SharePoint lists join the model instead of a side spreadsheet." },
            { name: "Excel", logo: "/logos/tech/excel.svg", fit: "Spreadsheets that must stay are connected as governed sources, not copied into reports." },
        ],
    },
    {
        name: "Model and report",
        lit: true,
        tools: [
            { name: "Power BI", logo: "/logos/tech/power-bi.svg", fit: "The model holds each KPI's agreed definition once; every report and dashboard reads from it." },
            { name: "Microsoft Fabric", logo: "/logos/tech/fabric.svg", fit: "Where data volumes grow, Fabric holds the shared data that Power BI reports on." },
        ],
    },
    {
        name: "Share and act",
        tools: [
            { name: "Microsoft Teams", logo: "/logos/tech/teams.svg", fit: "Reports sit in the Teams channels where finance and operations already talk." },
            { name: "Power Automate", logo: "/logos/tech/power-automate.svg", fit: "Alerts go out when a KPI crosses its threshold, so nobody waits for the monthly pack." },
            { name: "Microsoft 365", logo: "/logos/tech/microsoft-365.svg", fit: "Sign-in and sharing follow your Microsoft 365 accounts and groups." },
        ],
    },
];

const DEFAULT_TOOL = TOOL_GROUPS[1].tools[0];

export function Tools() {
    const [tool, setTool] = useState(DEFAULT_TOOL);
    return (
        <section className={`${section} bg-[#F3F6F9]`}>
            <div className="flex flex-col gap-10 sm:gap-12">
                <div className="flex flex-col items-center gap-3 text-center">
                    <Heading accent="the Tools Around It" className="max-w-[640px]">Power BI with </Heading>
                    <Lead className="max-w-[767px]">Reporting is only as good as what feeds it and where people read it. Point at a tool to see how it fits.</Lead>
                </div>
                <div className="flex flex-col gap-4">
                    <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
                        {TOOL_GROUPS.map((g) => (
                            <div key={g.name} className={`flex flex-col gap-3 rounded-ui-md border bg-white p-5 ${g.lit ? `border-[#1C5F85] ${shadow}` : "border-[#D3DAE2]"}`}>
                                <p className="text-sm font-medium uppercase tracking-[0.05em] text-[#5C7088]">{g.name}</p>
                                <ul className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                                    {g.tools.map((t) => {
                                        const on = tool.name === t.name;
                                        return (
                                            <li key={t.name}>
                                                <button
                                                    type="button"
                                                    onMouseEnter={() => setTool(t)}
                                                    onFocus={() => setTool(t)}
                                                    onClick={() => setTool(t)}
                                                    aria-pressed={on}
                                                    className={`flex min-h-11 w-full items-center gap-2.5 rounded-ui-sm border px-3 text-left text-sm font-medium transition-[border-color,background-color] duration-200 ${on ? "border-[#1C5F85] bg-[#ECF2F9] text-[#00223D]" : "border-[#E2E7EC] bg-white text-[#2E3033] hover:border-[#9FB4C7]"}`}
                                                >
                                                    <Image src={t.logo} alt="" width={20} height={20} className="size-5 shrink-0 object-contain" />
                                                    {t.name}
                                                </button>
                                            </li>
                                        );
                                    })}
                                </ul>
                            </div>
                        ))}
                    </div>
                    <p aria-live="polite" className="flex items-start gap-3 rounded-ui-sm border-l-[3px] border-[#1C5F85] bg-white px-5 py-4 text-base text-[#2E3033]">
                        <span className="shrink-0 font-medium">{tool.name}:</span>
                        <span className="text-[#55595E]">{tool.fit}</span>
                    </p>
                </div>
            </div>
        </section>
    );
}
