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

// `lit`: the reports card, where this service lands, stands out in navy.
function RouteBody({ kind, lit }) {
    const chip = `rounded-ui-sm border py-1.5 text-center text-sm font-medium ${lit ? "border-white/50 text-white" : "border-[#D3DAE2] bg-white text-[#2E3033]"}`;
    const sub = `text-center text-sm ${lit ? "text-white/80" : "text-[#55595E]"}`;
    if (kind === "sources") {
        return (
            <div className="flex w-full flex-col gap-2">
                {["SAP", "SharePoint"].map((s) => <span key={s} className={chip}>{s}</span>)}
                <span className={sub}>Spreadsheets and other systems</span>
            </div>
        );
    }
    if (kind === "reports") {
        return (
            <div className="flex w-full flex-col items-center gap-2">
                <span className={`w-full ${chip}`}>Power BI</span>
                <span className={sub}>Dashboards</span>
            </div>
        );
    }
    const Icon = kind === "model" ? Layers : BarChart3;
    return (
        <div className="flex flex-col items-center gap-2">
            <Icon aria-hidden strokeWidth={1.75} className={`size-7 ${lit ? "text-white" : "text-[#1C5F85]"}`} />
            <span className={`text-center text-base font-medium ${lit ? "text-white" : "text-[#2E3033]"}`}>{kind === "model" ? "Agreed measures" : "Finance and operations"}</span>
        </div>
    );
}

export function DataRoute() {
    const reveal = useReveal();
    return (
        <section className={`${section} bg-white`}>
            <div className="flex flex-col gap-10 sm:gap-12">
                <div className="flex flex-col gap-3">
                    <Heading accent="Leaders Can Trust" className="max-w-[560px]">From Scattered Data to Reports </Heading>
                    <Lead className="max-w-[767px]">Figures from SAP, SharePoint and spreadsheets are agreed once in one model, then reported in Power BI to the people who decide in finance and operations.</Lead>
                </div>
                <ol aria-label="From your data to your decisions" className="grid grid-cols-1 items-stretch gap-3 sm:grid-cols-2 lg:grid-cols-[1fr_auto_1fr_auto_1fr_auto_1fr] lg:gap-4">
                    {ROUTE.map((r, i) => (
                        <li key={r.label} className="contents">
                            <motion.div
                                {...reveal({ opacity: 0, y: 14 }, { opacity: 1, y: 0 }, 0.5, i * 0.1)}
                                className={`flex min-h-[176px] flex-col items-center justify-center gap-4 rounded-ui-md border p-5 ${r.lit ? `border-[#004174] bg-[#004174] ${shadow}` : "border-[#D3DAE2] bg-white"}`}
                            >
                                <span className={`text-sm font-medium ${r.lit ? "text-white/80" : "text-[#55595E]"}`}>{r.label}</span>
                                <RouteBody kind={r.body} lit={r.lit} />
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
            </div>
        </section>
    );
}

// ---------------------------------------------------------------------------
// 3. Business challenges. Left: the same KPI in three reports, three answers.
// Right: the four problems, each with the change that answers it.
// ---------------------------------------------------------------------------

const ANSWERS = ["Finance pack", "Sales sheet", "Operations report"];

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
            {/* Two equal halves: the claim with its three reports, then the problems. */}
            <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-16">
                <div className="flex flex-col gap-8">
                    <div className="flex flex-col gap-3">
                        <Heading accent="Slow Every Decision" className="max-w-[480px]">Conflicting Numbers </Heading>
                        <Lead>When finance, sales and operations each calculate a KPI their own way, leadership meetings start by reconciling the numbers instead of acting on them.</Lead>
                    </div>
                    <div className="flex flex-col gap-4">
                        <ExampleLabel>One KPI. Three answers.</ExampleLabel>
                        <ul className="flex flex-wrap gap-1.5">
                            {ANSWERS.map((a, i) => (
                                <motion.li
                                    key={a}
                                    {...reveal({ opacity: 0, y: 8 }, { opacity: 1, y: 0 }, 0.45, i * 0.1)}
                                    className={`rounded-ui-sm border border-[#E2E7EC] bg-white px-4 py-3 text-xs font-medium uppercase tracking-[0.05em] text-[#2E3033] ${shadow}`}
                                >
                                    {a}
                                </motion.li>
                            ))}
                        </ul>
                    </div>
                </div>

                <ul className="flex flex-col border-t border-[#C9CFD6]">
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
                <div className="flex flex-col gap-3">
                    <Heading accent="One Trusted View" className="max-w-[640px]">Five Building Blocks, </Heading>
                    <Lead className="max-w-[767px]">We define business questions, KPI ownership and data sources, then shape reporting for finance and operations.</Lead>
                </div>
                {/* Each step stands 24px taller than the last (lg up). */}
                <ol className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5 lg:items-end">
                    {BLOCKS.map(({ Icon, title, text }, i) => {
                        // Plain at rest; the card under the pointer turns navy, its
                        // contents switching to light text with it (colour only, no
                        // movement, so neighbours never shift).
                        const fade = "transition-colors duration-300";
                        return (
                            <motion.li
                                key={title}
                                {...reveal({ opacity: 0, y: 24 }, { opacity: 1, y: 0 }, 0.55, i * 0.09)}
                                style={{ "--step": `${200 + i * 24}px` }}
                                className="group flex flex-col gap-3 rounded-ui-md border border-[#D3DAE2] bg-[#F8FAFC] p-5 transition-[background-color,border-color,box-shadow] duration-300 hover:border-[#004174] hover:bg-[#004174] hover:shadow-[0px_10px_28px_rgba(10,58,82,0.10)] lg:min-h-[var(--step)]"
                            >
                                <Icon aria-hidden strokeWidth={1.75} className={`size-6 text-[#1C5F85] ${fade} group-hover:text-white/90`} />
                                <h3 className={`text-lg font-medium leading-snug text-[#2E3033] ${fade} group-hover:text-white`}>{title}</h3>
                                <p className={`text-base font-light leading-[1.5] text-[#55595E] ${fade} group-hover:text-white/85`}>{text}</p>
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

// `w`: logo width in px at 20px tall (wordmark logos are wider). `mark`:
// the logo carries the name itself, so no text label is shown beside it.
const TOOL_GROUPS = [
    {
        name: "Data sources",
        tools: [
            { name: "SAP", logo: "/logos/tech/sap.svg", w: 41, mark: true, fit: "Billing, cost and inventory figures come straight from SAP, so margin is calculated from the system of record." },
            { name: "SAP Analytics Cloud", logo: "/logos/tech/sap-analytics.svg", w: 100, mark: true, fit: "Where SAP Analytics Cloud already holds plans and forecasts, they sit beside actuals in the same report." },
            { name: "Microsoft Azure", logo: "/logos/tech/azure.svg", w: 20, fit: "Data from other systems lands in Azure, governed and refreshed, before it reaches the model." },
            { name: "Microsoft 365", logo: "/logos/tech/microsoft-365.svg", w: 20, fit: "Sign-in and sharing follow your Microsoft 365 accounts and groups." },
            { name: "SharePoint", logo: "/logos/tech/sharepoint.svg", w: 20, fit: "Targets and budgets kept in SharePoint lists join the model instead of a side spreadsheet." },
        ],
    },
    {
        name: "Model and report",
        lit: true,
        tools: [
            { name: "Power BI", logo: "/logos/tech/power-bi.svg", w: 20, fit: "The model holds each KPI's agreed definition once; every report and dashboard reads from it." },
            { name: "Power Platform", logo: "/logos/tech/power-platform.svg", w: 20, fit: "Reports connect to the rest of Power Platform, so what leaders see can start an action." },
        ],
    },
    {
        name: "Share and act",
        tools: [
            { name: "Microsoft Teams", logo: "/logos/tech/teams.svg", w: 20, fit: "Reports sit in the Teams channels where finance and operations already talk." },
            { name: "Power Apps", logo: "/logos/tech/power-apps.svg", w: 20, fit: "A simple app lets managers correct or annotate a figure, and the change flows back to the source." },
            { name: "Power Automate", logo: "/logos/tech/power-automate.svg", w: 20, fit: "Alerts go out when a KPI crosses its threshold, so nobody waits for the monthly pack." },
        ],
    },
];

const DEFAULT_TOOL = TOOL_GROUPS[1].tools[0];

export function Tools() {
    const [tool, setTool] = useState(DEFAULT_TOOL);
    return (
        <section className={`${section} bg-[#F3F6F9]`}>
            <div className="flex flex-col gap-10 sm:gap-12">
                <div className="flex flex-col gap-3">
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
                                                    <Image src={t.logo} alt="" width={t.w} height={20} style={{ width: t.w }} className="h-5 shrink-0 object-contain" />
                                                    {t.mark ? <span className="sr-only">{t.name}</span> : t.name}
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
