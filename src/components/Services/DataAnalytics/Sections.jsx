"use client";

import { Fragment, useState } from "react";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { Intro, Panel, section } from "@/components/Services/DigitalEngineering/Common";
import retail from "@/assets/HomePage/Industries/retail_consumer.webp";
import manufacturing from "@/assets/HomePage/Industries/manufacturing.webp";
import logistics from "@/assets/HomePage/Industries/transportation_logistics.webp";
import banking from "@/assets/HomePage/Industries/banking_financial_services.webp";
import healthcare from "@/assets/HomePage/Industries/healthcare_life_sciences.webp";
import government from "@/assets/HomePage/Industries/government_public_sector.webp";

// Sections for the Data & Analytics page (ref/data_analytics.html).
// Backgrounds alternate white / #F3F6F9 down the page.

const grey = `${section} bg-[#F3F6F9]`;
const white = `${section} bg-white`;
const tag = "rounded-[4px] border border-[#D3DAE2] bg-[#F3F6F9] px-2.5 py-1 text-xs font-medium text-[#55595E]";

// ---------------------------------------------------------------------------
// Two reports, two revenue figures, and where each total comes from.
// ---------------------------------------------------------------------------

const REPORTS = [
    { name: "Finance monthly pack", basis: "SAP ledger basis", top: ["Net revenue", "SAR 48.2M"], rows: [["Credit notes", "SAR -2.1M"], ["Intercompany recharges", "SAR 1.4M"]], total: ["Total invoiced", "SAR 47.5M"] },
    { name: "Sales leadership report", basis: "CRM contract value", top: ["Booked revenue", "SAR 51.6M"], rows: [["Pipeline deals closed", "SAR 3.2M"], ["Discounts approved", "SAR -0.9M"]], total: ["Total recognised", "SAR 53.9M"] },
];
const CAUSES = [
    ["SAP billing", "Credit notes counted differently"],
    ["CRM export", "Booked, not invoiced"],
    ["Regional spreadsheet", "Keyed by hand"],
];

export function TwoReports() {
    return (
        <section id="two-revenue-figures" className={`${white} scroll-mt-[68px]`}>
            <div className="flex flex-col gap-10">
                <Intro title="Two Reports, " accent="Two Revenue Figures" lead="Same month, same company, different totals. The meeting starts with an argument about the numbers." />
                <Panel note="Illustrative example: the same month reported by two teams." className="bg-[#F8FAFC]">
                    <div className="grid grid-cols-1 gap-6 md:grid-cols-2 md:gap-8">
                        {REPORTS.map((r) => (
                            <div key={r.name} className="flex flex-col rounded-ui-md border border-[#D3DAE2] bg-white p-5 sm:p-6">
                                <p className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[#E4E7EB] pb-4">
                                    <span className="text-sm font-medium uppercase tracking-[0.05em] text-[#2E3033]">{r.name}</span>
                                    <span className="text-xs text-[#55595E]">{r.basis}</span>
                                </p>
                                <p className="flex justify-between border-b border-[#E4E7EB] py-3 text-base text-[#2E3033]">
                                    {r.top[0]}
                                    <span className="font-medium">{r.top[1]}</span>
                                </p>
                                {r.rows.map(([k, v]) => (
                                    <p key={k} className="flex justify-between py-2.5 text-sm text-[#55595E]">{k}<span>{v}</span></p>
                                ))}
                                <p className="mt-3 flex justify-between border-t border-[#E4E7EB] pt-4 text-sm font-medium text-[#2E3033]">
                                    {r.total[0]}
                                    <span className="text-base">{r.total[1]}</span>
                                </p>
                            </div>
                        ))}
                    </div>
                    <p className="mx-auto mt-8 w-fit rounded-[4px] border border-[#8BB0DA] bg-[#ECF2F9] px-3 py-1 text-sm font-medium text-[#003056]">Difference: SAR 6.4M</p>
                    <ul className="mt-8 grid grid-cols-1 gap-4 border-t border-[#E4E7EB] pt-8 md:grid-cols-3 md:gap-6">
                        {CAUSES.map(([source, cause]) => (
                            <li key={source} className="flex flex-col items-center gap-3">
                                <span className={tag}>{cause}</span>
                                <span aria-hidden className="h-4 w-px bg-[#C9D0D8]" />
                                <span className="w-full rounded-ui-sm border border-[#D3DAE2] bg-white px-4 py-3 text-center text-base text-[#2E3033] transition-colors duration-300 hover:border-[#5189C5]">{source}</span>
                            </li>
                        ))}
                    </ul>
                </Panel>
            </div>
        </section>
    );
}

// ---------------------------------------------------------------------------
// One definition traced end to end: five stages, each with an owner.
// Hover or focus picks a stage; the metric master is lit by default.
// ---------------------------------------------------------------------------

const TRACE = [
    ["Sources", "SAP billing, CRM, spreadsheets", "System owners"],
    ["Integration", "Automated ingestion and reconciliation", "Integration lead"],
    ["Governed model", "Standard definitions and validation", "Data steward"],
    ["Metric master", "Net revenue, one definition", "Finance lead"],
    ["Consumption", "Executive and operational reporting", "Business users"],
];

export function Traced() {
    const [sel, setSel] = useState(3);
    return (
        <section className={grey}>
            <div className="flex flex-col gap-10">
                <Intro title="One Definition, " accent="Traced End to End" lead="Every figure on a dashboard can be followed back to its source, and every definition has one owner." />
                <Panel note="Illustrative example: how one revenue measure is built and owned.">
                    <ol className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
                        {TRACE.map(([stage, text, owner], i) => {
                            const on = i === sel;
                            return (
                                <li key={stage} tabIndex={0} onMouseEnter={() => setSel(i)} onFocus={() => setSel(i)} className="flex flex-col items-center gap-3 outline-none">
                                    <div className={`flex min-h-[120px] w-full flex-col items-center justify-center gap-2 rounded-ui-md border p-4 text-center transition-colors duration-300 ${on ? "border-[#0061AF] bg-[#0061AF] text-white" : "border-[#D3DAE2] bg-white text-[#2E3033]"}`}>
                                        <span className={`text-xs font-medium uppercase tracking-[0.05em] ${on ? "text-white/80" : "text-[#55595E]"}`}>{i + 1}. {stage}</span>
                                        <span className="text-base">{text}</span>
                                    </div>
                                    <span className={tag}>{owner}</span>
                                </li>
                            );
                        })}
                    </ol>
                </Panel>
            </div>
        </section>
    );
}

// ---------------------------------------------------------------------------
// What leaders see: a sample dashboard whose parts are numbered against the
// six pieces of work behind it. Hover or focus a piece to light its part.
// ---------------------------------------------------------------------------

const WORK = [
    ["Data assessment", "Where the numbers come from and how reliable they are across system boundaries."],
    ["Reporting strategy", "Which management decisions the report must support."],
    ["Integration", "How operational sources feed one governed model."],
    ["Dashboards", "What leaders see first, and the order in which figures appear."],
    ["BI enablement", "How teams drill down and explore the numbers on their own."],
    ["Data quality and governance", "Who owns each definition and how accuracy is checked over time."],
];
const KPIS = [
    [4, "Net revenue", "SAR 48.2M"],
    [1, "Gross margin", "34.2%"],
    [3, "Operating cash", "SAR 18.5M"],
    [6, "Forecast accuracy", "94%"],
];
const REGIONS = [
    ["Central Region (Riyadh)", "SAR 24.1M"],
    ["Western Region (Jeddah)", "SAR 15.3M"],
    ["Eastern Province (Khobar)", "SAR 8.8M"],
];

export function LeadersSee() {
    const [sel, setSel] = useState(4);
    const tile = (n) => `relative rounded-ui-sm border p-3 transition-colors duration-300 sm:p-4 ${sel === n ? "border-[#0061AF] bg-white" : "border-[#D3DAE2] bg-[#F3F6F9]"}`;
    const badge = (n) => (
        <span aria-hidden className={`absolute -right-2 -top-2 grid size-5 place-items-center rounded-[4px] text-xs text-white transition-colors duration-300 ${sel === n ? "bg-[#0061AF]" : "bg-[#2E3033]"}`}>{n}</span>
    );
    const label = "text-xs font-medium uppercase tracking-[0.05em] text-[#55595E]";
    return (
        <section className={white}>
            <div className="flex flex-col gap-10">
                <Intro title="What Leaders " accent="See" lead="A leadership dashboard is the visible end of six pieces of work." />
                <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
                    <Panel note="Illustrative example: a monthly revenue dashboard." className="flex flex-col gap-4 lg:col-span-7">
                        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                            {KPIS.map(([n, k, v]) => (
                                <div key={k} className={tile(n)}>
                                    {badge(n)}
                                    <p className={label}>{k}</p>
                                    <p className="mt-1 text-lg font-medium text-[#2E3033]">{v}</p>
                                </div>
                            ))}
                        </div>
                        <div className={tile(2)}>
                            {badge(2)}
                            <p className={label}>Monthly trajectory</p>
                            <svg viewBox="0 0 580 90" className="mt-3 h-auto w-full" aria-hidden>
                                <line x1="0" y1="84" x2="580" y2="84" stroke="#D3DAE2" />
                                <polyline points="0,70 70,62 140,68 210,50 280,54 350,40 420,43 490,26 580,20" fill="none" stroke={sel === 2 ? "#0061AF" : "#55595E"} strokeWidth="2" />
                            </svg>
                        </div>
                        <div className={tile(5)}>
                            {badge(5)}
                            <p className={label}>Regional performance</p>
                            {REGIONS.map(([k, v]) => (
                                <p key={k} className="mt-2 flex justify-between border-b border-[#E4E7EB] pb-2 text-sm text-[#2E3033] last:border-0">{k}<span className="text-[#55595E]">{v}</span></p>
                            ))}
                        </div>
                    </Panel>
                    <ol className="flex flex-col lg:col-span-5">
                        {WORK.map(([name, text], i) => {
                            const n = i + 1;
                            const on = sel === n;
                            return (
                                <li key={name} tabIndex={0} onMouseEnter={() => setSel(n)} onFocus={() => setSel(n)} className="flex gap-4 border-b border-[#E4E7EB] py-4 outline-none last:border-0 focus-visible:ring-2 focus-visible:ring-[#5189C5]">
                                    <span aria-hidden className={`grid size-6 shrink-0 place-items-center rounded-[4px] text-xs text-white transition-colors duration-300 ${on ? "bg-[#0061AF]" : "bg-[#2E3033]"}`}>{n}</span>
                                    <div className="flex flex-col gap-1">
                                        <h3 className={`text-base font-medium transition-colors duration-300 ${on ? "text-[#0061AF]" : "text-[#2E3033]"}`}>{name}</h3>
                                        <p className="text-sm leading-[1.5] text-[#55595E]">{text}</p>
                                    </div>
                                </li>
                            );
                        })}
                    </ol>
                </div>
            </div>
        </section>
    );
}

// ---------------------------------------------------------------------------
// Platforms behind each stage. Hover a column to light it.
// ---------------------------------------------------------------------------

// `mark`: the logo already spells the name, so the text is for screen readers.
const PLATFORMS = [
    ["Sources", [{ name: "SAP S/4HANA", logo: "/logos/tech/sap.svg", w: 34, suffix: "S/4HANA" }]],
    ["Integration", [{ name: "Microsoft Azure", logo: "/logos/tech/azure.svg", w: 18 }]],
    ["Governed model", [{ name: "Microsoft Fabric", logo: "/logos/tech/fabric.svg", w: 18 }]],
    ["Measure", [{ name: "Certified logic" }]],
    ["Dashboards", [{ name: "Power BI", logo: "/logos/tech/power-bi.svg", w: 18 }, { name: "SAP Analytics Cloud", logo: "/logos/tech/sap-analytics.svg", w: 96, mark: true }]],
];

export function Platforms() {
    const [sel, setSel] = useState(2);
    return (
        <section className={grey}>
            <div className="flex flex-col gap-10">
                <Intro title="Platforms Behind " accent="Each Stage" lead="The tools we work with, placed where they sit in the flow." />
                <Panel note="Illustrative architecture. Platforms depend on existing licensing and roadmap.">
                    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-5 lg:gap-4">
                        {PLATFORMS.map(([stage, tools], i) => {
                            const on = i === sel;
                            return (
                                <div key={stage} onMouseEnter={() => setSel(i)} className="flex flex-col gap-3">
                                    <p className={`border-b-2 pb-2 text-xs font-medium uppercase tracking-[0.05em] transition-colors duration-300 ${on ? "border-[#0061AF] text-[#0061AF]" : "border-[#E4E7EB] text-[#55595E]"}`}>{stage}</p>
                                    {tools.map((t) => (
                                        <p key={t.name} className={`flex min-h-12 items-center justify-center gap-2 rounded-ui-sm border bg-white px-3 text-base transition-colors duration-300 ${on ? "border-[#0061AF] text-[#0061AF]" : "border-[#D3DAE2] text-[#2E3033]"}`}>
                                            {t.logo && <Image src={t.logo} alt="" width={t.w} height={20} style={{ width: t.w }} className="h-5 object-contain" />}
                                            {t.mark ? <span className="sr-only">{t.name}</span> : (t.suffix ?? t.name)}
                                        </p>
                                    ))}
                                </div>
                            );
                        })}
                    </div>
                    <p className="mt-8 border-t border-[#E4E7EB] pt-5 text-xs leading-[1.5] text-[#55595E]">Names describe platforms we work with. They do not imply a vendor partnership, accreditation or certification. Logos are trademarks of their owners.</p>
                </Panel>
            </div>
        </section>
    );
}

// ---------------------------------------------------------------------------
// Every domain has an owner.
// ---------------------------------------------------------------------------

const OWNERS = [
    ["Customer", "Head of Sales Operations", "CRM Administrator", "Sales Directors"],
    ["Product", "Head of Supply Chain", "Master Data Specialist", "Commercial Leads"],
    ["Supplier", "Procurement Director", "Vendor Master Lead", "Plant Managers"],
    ["Finance", "Finance Director", "Financial Controller", "Executive Board"],
    ["Employee", "HR Director", "HRIS Lead", "Department Heads"],
];

export function Owners() {
    return (
        <section className={white}>
            <div className="flex flex-col gap-10">
                <Intro title="Every Domain " accent="Has an Owner" lead="Data without an owner drifts. We name the owner, the steward and the people who rely on it." />
                <Panel note="Illustrative example. Roles are confirmed with you.">
                    <div className="overflow-x-auto">
                        <table className="w-full min-w-[640px] text-left text-sm">
                            <thead>
                                <tr className="border-b border-[#D3DAE2] text-xs uppercase tracking-[0.05em] text-[#55595E]">
                                    {["Domain", "Owner", "Steward", "Consumer"].map((h) => <th key={h} scope="col" className="px-3 pb-3 font-medium">{h}</th>)}
                                </tr>
                            </thead>
                            <tbody>
                                {OWNERS.map(([domain, ...roles]) => (
                                    <tr key={domain} className="border-b border-[#E4E7EB] transition-colors duration-200 last:border-0 hover:bg-[#F3F6F9]">
                                        <th scope="row" className="px-3 py-4 font-medium text-[#2E3033]">{domain}</th>
                                        {roles.map((r) => <td key={r} className="px-3 py-4 text-[#55595E]">{r}</td>)}
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </Panel>
            </div>
        </section>
    );
}

// ---------------------------------------------------------------------------
// Start from the decision: worked backwards to the source.
// ---------------------------------------------------------------------------

const CHAIN = [
    ["Decision", "Which region gets next quarter's sales investment?"],
    ["Question", "Where is net revenue growing fastest?"],
    ["Measure", "Net revenue by region, one definition"],
    ["Data needed", "Invoices, credit notes, region mapping"],
    ["Source", "SAP billing, CRM, regional spreadsheet"],
];

export function StartFromDecision() {
    return (
        <section className={grey}>
            <div className="flex flex-col gap-10">
                <Intro title="Start From " accent="the Decision" lead="We work backwards from the decision to the data, so nothing is built that nobody uses." />
                <Panel note="Illustrative example. Decisions and measures are agreed in discovery.">
                    <ol className="flex flex-col items-stretch gap-2 lg:flex-row lg:items-center">
                        {CHAIN.map(([k, v], i) => (
                            <Fragment key={k}>
                                {i > 0 && <ArrowRight aria-hidden strokeWidth={1.75} className="size-5 shrink-0 self-center rotate-90 text-[#5189C5] lg:rotate-0" />}
                                <li className={`flex flex-1 flex-col gap-2 rounded-ui-md border p-4 transition-colors duration-300 lg:min-h-[132px] ${i === 0 ? "border-[#00223D] bg-[#00223D] text-white" : "border-[#D3DAE2] bg-white text-[#2E3033] hover:border-[#5189C5]"}`}>
                                    <span className={`text-xs font-medium uppercase tracking-[0.05em] ${i === 0 ? "text-white/80" : "text-[#55595E]"}`}>{k}</span>
                                    <span className="text-base">{v}</span>
                                </li>
                            </Fragment>
                        ))}
                    </ol>
                </Panel>
            </div>
        </section>
    );
}

// ---------------------------------------------------------------------------
// Page content for the shared sections.
// ---------------------------------------------------------------------------

export const INDUSTRIES = {
    title: { text: "Where Each Industry ", accent: "Loses the Thread" },
    lead: "Every industry has one figure that two teams report differently. That is where a governed definition pays back first.",
    labels: ["Today", "After"],
    items: [
        { name: "Manufacturing", photo: manufacturing, alt: "A worker on a factory floor", today: "Plant and finance report different cost per unit", after: "One cost per unit, traced back to SAP" },
        { name: "Retail", photo: retail, alt: "A retail store interior", today: "Store sales counted differently by each region", after: "One sales figure that every region reads" },
        { name: "Banking", photo: banking, alt: "A close-up of banknotes", today: "Risk and finance reports built from separate extracts", after: "Shared definitions, each with a named owner" },
        { name: "Government", photo: government, alt: "A government building", today: "Department figures that cannot be compared", after: "Common measures across departments" },
        { name: "Logistics", photo: logistics, alt: "A container port with a truck", today: "Delivery performance kept in spreadsheets", after: "On-time rates calculated from system data" },
        { name: "Healthcare", photo: healthcare, alt: "A clinician in a laboratory", today: "Activity and billing data that do not match", after: "Activity and revenue figures that reconcile" },
    ],
};

export const RELATED = [
    { name: "Power BI & Analytics", text: "Reports and dashboards on Microsoft.", href: "/services/microsoft/power-bi-analytics" },
    { name: "SAP Analytics", text: "Reporting on SAP data.", href: "/services/sap/analytics-reporting" },
    { name: "AI & Intelligent Automation", text: "Put governed data to work.", href: "/services/digital-transformation/ai-automation" },
    { name: "Business Process Optimisation", text: "Fix the process behind the numbers.", href: "/services/digital-transformation/business-process-optimisation" },
];

export const FAQ = [
    { q: "Do we need a data warehouse before we build dashboards?", a: "Not always. We start from the decisions and the sources behind them. Some priorities need a governed model first, others can be served from what you already run." },
    { q: "Can you work with the reporting tools we already use?", a: "Yes. We connect governed models to Power BI, SAP Analytics Cloud or your existing BI environment." },
    { q: "Who decides what a measure means?", a: "The named domain owner, such as the Finance Director for net revenue, signs off the single definition before it is published." },
    { q: "How do you handle poor data quality?", a: "We surface quality gaps during the assessment, add validation rules where data comes in, and give ongoing monitoring to the domain steward." },
    { q: "How long before leaders see something useful?", a: "By starting with one priority decision and its measures, leaders typically see a reconciled first report within four to six weeks." },
];
