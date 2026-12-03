"use client";

import { useState } from "react";
import Image from "next/image";
import { ArrowRight, Link2 } from "lucide-react";
import { Intro, Panel, section } from "@/components/Services/DigitalEngineering/Common";
import manufacturing from "@/assets/HomePage/Industries/manufacturing.webp";
import banking from "@/assets/HomePage/Industries/banking_financial_services.webp";
import government from "@/assets/HomePage/Industries/government_public_sector.webp";
import retail from "@/assets/HomePage/Industries/retail_consumer.webp";
import energy from "@/assets/HomePage/Industries/energy_utilities.webp";
import healthcare from "@/assets/HomePage/Industries/healthcare_life_sciences.webp";

// Sections for the Enterprise Technology Advisory page
// (ref/enterprise_technology_advisory.html). Backgrounds alternate white / #F3F6F9.

const grey = `${section} bg-[#F3F6F9]`;
const white = `${section} bg-white`;
const label = "text-xs font-medium uppercase tracking-[0.05em] text-[#55595E]";
const chip = "rounded-ui-sm border border-[#D3DAE2] bg-white px-3 py-2 text-sm text-[#2E3033] transition-colors duration-300 hover:border-[#5189C5]";

// ---------------------------------------------------------------------------
// The application landscape: overlap groups are boxed, the core is lit.
// ---------------------------------------------------------------------------

// Each item is a name, or a group { title, items } for overlapping tools.
const LANDSCAPE = [
    ["Finance", [{ core: "SAP ECC" }, "Local General Ledger"]],
    ["Sales", [{ title: "2 CRMs (overlap)", items: ["CRM 1 (Direct)", "CRM 2 (Distributors)"] }]],
    ["Supply chain", [{ linked: "SAP ECC (Linked)" }, "Warehouse Mgmt"]],
    ["HR", ["HR System"]],
    ["Reporting", [{ title: "3 reporting tools", items: ["Tool A (Finance Cube)", "Tool B (Sales SQL)", "Tool C (Spreadsheets)"] }]],
];
const PAINS = [
    ["Unclear roadmap", "Projects compete for capital without a shared baseline."],
    ["Overlapping platforms", "Multiple tools licensed for identical business capabilities."],
    ["Integration debt", "Point-to-point connections create fragility and audit risk."],
    ["Competing investment priorities", "Departments lobby for point solutions rather than platform value."],
];

function LandscapeItem({ item }) {
    if (typeof item === "string") return <p className={chip}>{item}</p>;
    if (item.core) return (
        <p className="flex items-center justify-between gap-2 rounded-ui-sm bg-[#0061AF] px-3 py-2.5 text-sm font-medium text-white">
            {item.core}
            <span className="rounded-[3px] border border-white/40 px-1.5 text-xs font-normal">Core</span>
        </p>
    );
    if (item.linked) return (
        <p className="flex items-center justify-between gap-2 rounded-ui-sm border border-dashed border-[#5189C5] bg-white px-3 py-2 text-sm text-[#0061AF]">
            {item.linked}
            <Link2 aria-hidden strokeWidth={1.75} className="size-4" />
        </p>
    );
    return (
        <div className="flex flex-col gap-2 rounded-ui-sm border border-[#8C949E] bg-[#F3F6F9] p-2">
            <p className="px-1 text-xs uppercase tracking-[0.05em] text-[#2E3033]">{item.title}</p>
            {item.items.map((t) => <p key={t} className={chip}>{t}</p>)}
        </div>
    );
}

export function Landscape() {
    return (
        <section id="every-application" className={`${white} scroll-mt-[68px]`}>
            <div className="flex flex-col gap-10">
                <Intro title="Three Tools That Answer " accent="the Same Question" lead="Overlapping platforms and point-to-point links make every new investment harder to justify." />
                <Panel note="Illustrative example: the application landscape of a manufacturer.">
                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5">
                        {LANDSCAPE.map(([domain, items]) => (
                            <div key={domain} className="flex min-h-[200px] flex-col gap-3 rounded-ui-sm bg-[#ECF2F9] p-3">
                                <p className={label}>{domain}</p>
                                {items.map((it, i) => <LandscapeItem key={i} item={it} />)}
                            </div>
                        ))}
                    </div>
                </Panel>
                <ul className="grid grid-cols-1 gap-y-4 sm:grid-cols-2 lg:grid-cols-4">
                    {PAINS.map(([k, v]) => (
                        <li key={k} className="flex flex-col gap-1.5 border-[#E4E7EB] sm:px-4 sm:[&:nth-child(even)]:border-l lg:border-l lg:first:border-l-0 lg:first:pl-0">
                            <h3 className="text-sm font-medium text-[#2E3033]">{k}</h3>
                            <p className="text-sm leading-[1.5] text-[#55595E]">{v}</p>
                        </li>
                    ))}
                </ul>
            </div>
        </section>
    );
}

// ---------------------------------------------------------------------------
// Six questions leadership asks, and the deliverable that answers each.
// ---------------------------------------------------------------------------

const QUESTIONS = [
    ["Landscape review", "What do we already own?", "current-state landscape view"],
    ["Architecture", "How should the pieces fit together?", "target architecture outline"],
    ["Roadmap", "What should we fund first?", "phased technology roadmap"],
    ["Integration", "Which links are putting us at risk?", "integration dependency map"],
    ["Application portfolio", "Which applications stay, change or go?", "portfolio decision list"],
    ["Prioritisation", "How do we rank competing investments?", "scored initiative list"],
];

export function SixQuestions() {
    return (
        <section className={grey}>
            <div className="flex flex-col gap-10">
                <Intro title="Six Questions, " accent="Six Deliverables" lead="Each piece of advisory work answers one question leadership is already asking." />
                <ul className="grid grid-cols-1 gap-x-12 md:grid-cols-2">
                    {QUESTIONS.map(([k, q, out]) => (
                        <li key={k} className="group flex flex-col gap-1.5 border-t border-[#D3DAE2] py-5 transition-colors duration-300 hover:border-[#0061AF]">
                            <span className={label}>{k}</span>
                            <q className="text-lg text-[#2E3033] transition-colors duration-300 group-hover:text-[#0061AF]">{q}</q>
                            <span className="text-sm text-[#0061AF]">You get: {out}.</span>
                        </li>
                    ))}
                </ul>
            </div>
        </section>
    );
}

// ---------------------------------------------------------------------------
// Initiatives scored against weighted criteria. Hover a criterion to
// isolate its share of every bar.
// ---------------------------------------------------------------------------

const CRITERIA = [["Value", 40], ["Risk", 25], ["Cost", 20], ["Dependency", 15]];
const SHADES = ["#0061AF", "#5189C5", "#8BB0DA", "#D5E2F2"];
const INITIATIVES = [
    ["Consolidate reporting onto one platform", 88],
    ["Move SAP ECC to S/4HANA", 82],
    ["Replace custom scripts with a managed integration layer", 74],
    ["Merge the two CRMs", 68],
    ["Retire legacy reporting servers", 59],
];

export function Ranked() {
    const [crit, setCrit] = useState(null);
    return (
        <section className={white}>
            <div className="flex flex-col gap-10">
                <Intro title="Investments Ranked Against " accent="Criteria You Agree" lead="Weights are set with leadership before any initiative is scored." />
                <Panel note="Illustrative example. Real criteria and weights are agreed with you." className="flex flex-col-reverse [&>p:first-child]:mb-0">
                    <div className="mb-6 flex flex-col gap-6">
                        <div className="flex flex-wrap items-center gap-2 border-b border-[#E4E7EB] pb-5 text-xs text-[#55595E]" onMouseLeave={() => setCrit(null)}>
                            Evaluation criteria:
                            {CRITERIA.map(([k, w], c) => (
                                <button key={k} type="button" onMouseEnter={() => setCrit(c)} onFocus={() => setCrit(c)} onBlur={() => setCrit(null)}
                                    className={`flex items-center gap-1.5 rounded-[4px] border px-2.5 py-1 font-medium transition-colors duration-300 ${crit === c ? "border-[#0061AF] bg-[#ECF2F9] text-[#0061AF]" : "border-[#D3DAE2] bg-white text-[#2E3033]"}`}>
                                    <span aria-hidden className="size-2 rounded-[2px]" style={{ background: SHADES[c] }} />
                                    {k} {w}%
                                </button>
                            ))}
                        </div>
                        <ol className="flex flex-col gap-5">
                            {INITIATIVES.map(([name, score], i) => (
                                <li key={name} className="flex flex-col gap-2">
                                    <p className={`flex justify-between gap-4 text-sm ${i === 0 ? "font-medium text-[#0061AF]" : "text-[#2E3033]"}`}>
                                        <span>{i + 1}. {name}</span>
                                        <span className="shrink-0 tabular-nums">Score: {score}</span>
                                    </p>
                                    <span aria-hidden className="flex h-4 overflow-hidden rounded-[3px] bg-[#F3F6F9]">
                                        {CRITERIA.map(([k, w], c) => (
                                            <span key={k} className="h-full transition-opacity duration-300" style={{ width: `${(score * w) / 100}%`, background: SHADES[c], opacity: crit === null || crit === c ? 1 - i * 0.12 : 0.15 }} />
                                        ))}
                                    </span>
                                </li>
                            ))}
                        </ol>
                    </div>
                </Panel>
            </div>
        </section>
    );
}

// ---------------------------------------------------------------------------
// Roadmap across four lanes and three horizons.
// Cell kinds: "" plain text, "box" planned work, "key" the first funded move.
// ---------------------------------------------------------------------------

const HORIZONS = ["Now (0–6 months)", "Next (6–18 months)", "Later (18–36 months)"];
const LANES = [
    ["Applications", [["Current-state freeze"], ["S/4HANA readiness", "box"], ["ERP Core Migration", "box"]]],
    ["Data", [["Consolidate reporting", "key"], ["Unified Semantic Model", "box"], ["Predictive Analytics", "box"]]],
    ["Integration", [["API Cataloging"], ["Managed Integration Layer", "box"], ["Decommission P2P"]]],
    ["Infrastructure", [["Hosting audit"], ["Landing zone spec"], ["Cloud hosting review", "box"]]],
];

export function Roadmap() {
    const cell = (kind) => kind === "key"
        ? "flex items-center justify-between rounded-ui-sm bg-[#0061AF] px-3 py-2.5 text-sm text-white"
        : kind === "box"
            ? "rounded-ui-sm border border-[#D3DAE2] bg-[#F8FAFC] px-3 py-2.5 text-sm text-[#2E3033] transition-colors duration-300 hover:border-[#5189C5]"
            : "px-3 text-xs italic text-[#55595E]";
    return (
        <section className={grey}>
            <div className="flex flex-col gap-10">
                <Intro title="A Roadmap " accent="Leadership Can Fund" lead="Initiatives are sequenced across four lanes, with dependencies drawn in." />
                <Panel note="Illustrative example: a roadmap for the next three horizons." className="flex flex-col-reverse [&>p:first-child]:mb-0">
                    <div className="mb-6 overflow-x-auto border-b border-[#E4E7EB] pb-2">
                        <table className="w-full min-w-[680px] table-fixed text-left">
                            <thead>
                                <tr className={`${label} border-b border-[#E4E7EB]`}>
                                    <th scope="col" className="w-[22%] pb-4 font-medium">Domain</th>
                                    {HORIZONS.map((h) => <th key={h} scope="col" className="px-1.5 pb-4 font-medium">{h}</th>)}
                                </tr>
                            </thead>
                            <tbody>
                                {LANES.map(([lane, cells]) => (
                                    <tr key={lane} className="border-b border-[#E4E7EB] last:border-0">
                                        <th scope="row" className="py-4 text-sm font-medium text-[#2E3033]">{lane}</th>
                                        {cells.map(([text, kind]) => (
                                            <td key={text} className="px-1.5 py-4">
                                                <p className={cell(kind)}>
                                                    {text}
                                                    {kind === "key" && <ArrowRight aria-hidden strokeWidth={1.75} className="size-4" />}
                                                </p>
                                            </td>
                                        ))}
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
// Five architecture layers. Hover a layer to light it.
// ---------------------------------------------------------------------------

const LAYERS = [
    ["Experience Layer", { logo: "/logos/tech/microsoft-365.svg", w: 16, text: "Microsoft 365" }],
    ["Applications Layer", { logo: "/logos/tech/sap.svg", w: 30, text: "S/4HANA", alt: "SAP S/4HANA" }],
    ["Integration Layer (Managed Event-Driven / API)", { logo: "/logos/tech/sap.svg", w: 30, text: "BTP", alt: "SAP BTP" }],
    ["Data Layer", { logo: "/logos/tech/power-bi.svg", w: 16, text: "Power BI" }],
    ["Infrastructure & Security Layer", { logo: "/logos/tech/azure.svg", w: 16, text: "Azure" }],
];

export function Layers() {
    const [sel, setSel] = useState(2);
    return (
        <section className={white}>
            <div className="flex flex-col gap-10">
                <Intro title="One Architecture, " accent="Five Layers" lead="Every decision is checked against the layer it affects." />
                <Panel>
                    <ol className="flex flex-col gap-2">
                        {LAYERS.map(([name, p], i) => {
                            const on = i === sel;
                            return (
                                <li key={name} tabIndex={0} onMouseEnter={() => setSel(i)} onFocus={() => setSel(i)}
                                    className={`flex items-center gap-4 rounded-ui-sm border px-4 py-3 outline-none transition-colors duration-300 sm:gap-6 ${on ? "border-[#0061AF] bg-[#0061AF] text-white" : "border-[#E4E7EB] bg-[#F3F6F9] text-[#2E3033]"}`}>
                                    <span className={`font-mono text-xs ${on ? "text-white/70" : "text-[#55595E]"}`}>{String(i + 1).padStart(2, "0")}</span>
                                    <span className="flex-1 text-sm font-medium">{name}</span>
                                    <span className="flex items-center gap-1.5 rounded-[4px] border border-[#D3DAE2] bg-white px-2.5 py-1 text-xs text-[#2E3033]">
                                        <Image src={p.logo} alt="" width={p.w} height={16} style={{ width: p.w }} className="h-4 object-contain" />
                                        {p.alt && <span className="sr-only">{p.alt}</span>}
                                        <span aria-hidden={!!p.alt}>{p.text}</span>
                                    </span>
                                </li>
                            );
                        })}
                    </ol>
                    <p className="mt-6 border-t border-[#E4E7EB] pt-5 text-xs leading-[1.5] text-[#55595E]">Names describe platforms we work with. They do not imply a vendor partnership, accreditation or certification. Logos are trademarks of their owners.</p>
                </Panel>
            </div>
        </section>
    );
}

// ---------------------------------------------------------------------------
// Four decision gates. Hover a gate to light it; the last is lit by default.
// ---------------------------------------------------------------------------

const GATES = [
    ["Problem framed", "Executive Sponsor, CIO", "Scope, constraints and evaluation criteria locked."],
    ["Landscape agreed", "Domain Leads, Tech Owners", "Current baseline verified; overlaps accepted."],
    ["Options compared", "CFO, CIO, Business Units", "Commercial and architectural trade-offs resolved."],
    ["Roadmap approved", "Board Committee, CEO", "Funding sequence signed off; horizon targets set."],
];

export function Gates() {
    const [sel, setSel] = useState(3);
    return (
        <section className={grey}>
            <div className="flex flex-col gap-10">
                <Intro title="Four Decision " accent="Gates" lead="Leadership signs off at each gate before the next stage starts." />
                <Panel note="Typical shape. Attendees and dates are agreed with you." className="flex flex-col-reverse [&>p:first-child]:mb-0">
                    <ol className="relative mb-6 grid grid-cols-1 gap-8 border-b border-[#E4E7EB] pb-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
                        <span aria-hidden className="absolute inset-x-[12.5%] top-4 hidden h-px bg-[#D3DAE2] lg:block" />
                        {GATES.map(([name, who, decision], i) => {
                            const on = i === sel;
                            return (
                                <li key={name} tabIndex={0} onMouseEnter={() => setSel(i)} onFocus={() => setSel(i)} className="relative flex flex-col items-center gap-3 text-center outline-none">
                                    <span className={`grid size-8 rotate-45 place-items-center rounded-[3px] border transition-colors duration-300 ${on ? "border-[#0061AF] bg-[#0061AF] text-white" : "border-[#0061AF] bg-white text-[#0061AF]"}`}>
                                        <span className="-rotate-45 text-xs font-medium">{i + 1}</span>
                                    </span>
                                    <h3 className={`mt-1 text-base font-medium transition-colors duration-300 ${on ? "text-[#0061AF]" : "text-[#2E3033]"}`}>{name}</h3>
                                    <p className="text-xs leading-[1.5] text-[#55595E]"><b className="font-medium text-[#2E3033]">Who attends:</b> {who}</p>
                                    <p className="text-xs leading-[1.5] text-[#55595E]"><b className="font-medium text-[#2E3033]">Decision taken:</b> {decision}</p>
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
// Page content for the shared sections.
// ---------------------------------------------------------------------------

export const INDUSTRIES = {
    title: { text: "Where Each Industry ", accent: "Needs a Clearer Roadmap" },
    lead: "Every sector carries one technology decision that keeps getting deferred. That is where a shared baseline helps first.",
    labels: ["Today", "After"],
    items: [
        { name: "Manufacturing", photo: manufacturing, alt: "A worker on a factory floor", today: "Plants run separate systems for the same process", after: "One target architecture across every plant" },
        { name: "Banking", photo: banking, alt: "A close-up of banknotes", today: "Core and channel upgrades funded one by one", after: "Investments sequenced against agreed risk and value" },
        { name: "Government", photo: government, alt: "A government building", today: "Each department buys its own platforms", after: "Shared platforms with clear ownership" },
        { name: "Retail", photo: retail, alt: "A retail store interior", today: "Store, online and ERP projects compete for budget", after: "One roadmap that sets the order of work" },
        { name: "Energy & Utilities", photo: energy, alt: "Power lines against the sky", today: "Operational and IT systems planned apart", after: "Dependencies mapped before any change" },
        { name: "Healthcare", photo: healthcare, alt: "A clinician in a laboratory", today: "Clinical and admin systems overlap without a plan", after: "A portfolio list of what stays, changes or goes" },
    ],
};

export const RELATED = [
    { name: "SAP S/4HANA Transformation", text: "Move from ECC with a clear plan.", href: "/services/sap/s4hana-transformation" },
    { name: "IT Infrastructure Management", text: "Run the platforms the roadmap relies on.", href: "/services/digital-transformation/infrastructure-management" },
    { name: "Data & Analytics", text: "Consolidate reporting onto one model.", href: "/services/digital-transformation/data-analytics" },
    { name: "Business Process Optimisation", text: "Fix the process before the system.", href: "/services/digital-transformation/business-process-optimisation" },
];

export const FAQ = [
    { q: "Do we need to decide on S/4HANA before we start?", a: "No. The landscape review shows where SAP ECC sits among your other applications, so the S/4HANA question is answered with the whole picture, not on its own." },
    { q: "Do you recommend specific products?", a: "We evaluate options against what you already license and run, recommending platform consolidation or new capabilities only where the business case holds." },
    { q: "Who needs to be in the room?", a: "Each gate involves the specific decision-makers, from domain leads and technical owners during landscape review to the CFO, CIO, and executive sponsor for funding sign-off." },
    { q: "What happens after the roadmap is approved?", a: "The first-horizon initiatives move into scoped delivery with clear exit criteria, architecture guardrails, and vendor governance." },
    { q: "Can you work alongside our internal architecture team?", a: "Yes. We partner directly with your enterprise architects and IT leads so every artefact and decision stays owned inside your organisation." },
];
