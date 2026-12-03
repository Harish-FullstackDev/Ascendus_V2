"use client";

import { useState } from "react";
import Image from "next/image";
import { ArrowRight, CloudUpload, Database, HardDrive } from "lucide-react";
import { Intro, Panel, section } from "@/components/Services/DigitalEngineering/Common";
import retail from "@/assets/HomePage/Industries/retail_consumer.webp";
import manufacturing from "@/assets/HomePage/Industries/manufacturing.webp";
import logistics from "@/assets/HomePage/Industries/transportation_logistics.webp";
import banking from "@/assets/HomePage/Industries/banking_financial_services.webp";
import healthcare from "@/assets/HomePage/Industries/healthcare_life_sciences.webp";
import government from "@/assets/HomePage/Industries/government_public_sector.webp";

// Sections for the Cybersecurity Solutions page
// (ref/cybersecurity_solutions.html). Backgrounds alternate white / #F3F6F9.

const grey = `${section} bg-[#F3F6F9]`;
const white = `${section} bg-white`;
const flag = "mt-2 rounded-[4px] border border-[#1A3454] bg-[#ECF2F9] px-2 py-1 text-xs leading-[1.4] text-[#003056]";
const chip = "rounded-[4px] border px-2 py-0.5 text-xs font-medium";

// ---------------------------------------------------------------------------
// Where the exposure sits: five domains, with the weak spots flagged.
// ---------------------------------------------------------------------------

const EXPOSURE = [
    ["Identity", [["Staff accounts"], ["Admin accounts", "Inconsistent access: shared admin accounts"], ["Service accounts"]]],
    ["Endpoints", [["Managed laptops"], ["Other laptops", "Limited monitoring: unmanaged laptops, no alerts"]]],
    ["Cloud", [["Cloud workload 1"], ["Cloud workload 2", "Unclear posture: workload settings never reviewed"]]],
    ["Applications", [["Microsoft 365"], ["SAP system"]]],
    ["Data", [["Finance files"], ["HR records"], ["Supplier files", "Third-party exposure: supplier with standing access"]]],
];

export function Exposure() {
    return (
        <section id="where-the-exposure-sits" className={`${white} scroll-mt-[68px]`}>
            <div className="flex flex-col gap-10">
                <Intro title="Where the " accent="Exposure Sits" lead="Risk collects in the places nobody has looked at together: accounts, laptops, cloud settings, applications and data." />
                <Panel note="Illustrative example: an organisation of about 400 users reviewing its posture for the first time.">
                    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-5 lg:gap-4">
                        {EXPOSURE.map(([domain, items]) => (
                            <div key={domain} className="flex flex-col gap-3">
                                <h3 className="border-b border-[#E4E7EB] pb-2 text-base font-medium text-[#2E3033]">{domain}</h3>
                                {items.map(([name, risk]) => (
                                    <div key={name} className={`rounded-ui-sm border bg-[#F8FAFC] px-3 py-3 text-base text-[#2E3033] transition-colors duration-300 ${risk ? "border-[#8BB0DA] hover:border-[#0061AF]" : "border-[#D3DAE2]"}`}>
                                        {name}
                                        {risk && <p className={flag}>{risk}</p>}
                                    </div>
                                ))}
                            </div>
                        ))}
                    </div>
                </Panel>
            </div>
        </section>
    );
}

// ---------------------------------------------------------------------------
// Posture against five maturity levels: current and target per domain.
// ---------------------------------------------------------------------------

const LEVELS = ["Initial", "Basic", "Defined", "Managed", "Optimised"];
const LEVEL_BG = ["bg-[#F3F6F9]", "bg-[#ECF2F9]", "bg-[#E3EDF7]", "bg-[#D5E2F2]", "bg-[#C9DCEF]"];
// [domain, current level, target level], zero-based.
const POSTURE = [["Identity", 1, 3], ["Endpoints", 1, 2], ["Cloud", 0, 2], ["Applications", 1, 2], ["Data", 1, 2]];

function PostureCell({ i, cur, tgt }) {
    const arrow = <ArrowRight aria-hidden strokeWidth={1.75} className="size-4 text-[#2E3033]" />;
    if (i === cur) return <span className={`${chip} border-[#55595E] bg-white text-[#2E3033]`}>Current</span>;
    if (i === tgt) {
        const big = tgt - cur > 1;
        return (
            <span className="flex items-center gap-2">
                {!big && arrow}
                <span className={`${chip} ${big ? "border-[#0061AF] bg-[#0061AF] text-white" : "border-[#0061AF] bg-white text-[#0061AF]"}`}>Target</span>
            </span>
        );
    }
    return i > cur && i < tgt ? arrow : null;
}

export function Posture() {
    return (
        <section className={grey}>
            <div className="flex flex-col gap-10">
                <Intro title="Posture, Known " accent="Rather Than Assumed" lead="A scoped assessment scores each domain against five maturity levels and sets a realistic target." />
                <Panel note="Illustrative example: a scoped assessment. Real scores and targets are agreed with you.">
                    <div className="overflow-x-auto">
                        <table className="w-full min-w-[760px] border-separate border-spacing-x-2 border-spacing-y-2 text-sm">
                            <thead>
                                <tr>
                                    <th scope="col" className="w-[140px] text-left font-medium text-[#2E3033]">Domain</th>
                                    {LEVELS.map((l, i) => <th key={l} scope="col" className={`rounded-[4px] py-1.5 font-medium text-[#2E3033] ${LEVEL_BG[i]}`}>Level {i + 1}: {l}</th>)}
                                </tr>
                            </thead>
                            <tbody>
                                {POSTURE.map(([domain, cur, tgt]) => (
                                    <tr key={domain}>
                                        <th scope="row" className="text-left font-medium text-[#2E3033]">{domain}</th>
                                        {LEVELS.map((l, i) => (
                                            <td key={l} className={`h-12 rounded-[4px] ${LEVEL_BG[i]}`}>
                                                <span className="flex items-center justify-center"><PostureCell i={i} cur={cur} tgt={tgt} /></span>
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
// Access creep: one employee's rights over four moments. Hover or focus a
// moment to light its step on the chart; the access review is lit first.
// ---------------------------------------------------------------------------

const MOMENTS = [
    ["Joiner", "Joins as finance clerk", 6],
    ["Mover", "Moves to procurement, keeps finance access", 11],
    ["Mover again", "Moves to projects, keeps both", 17],
    ["Access review", "Review removes what is no longer needed", 8],
];
const y = (v) => 190 - v * 9; // 0..20 rights onto the chart's 190..10 band

export function AccessCreep() {
    const [sel, setSel] = useState(3);
    return (
        <section className={white}>
            <div className="flex flex-col gap-10">
                <Intro title="Access That Grows " accent="Without Anyone Noticing" lead="People change roles and keep what they had. Access only comes down when someone reviews it." />
                <Panel note="Illustrative example: one employee's access rights over time.">
                    <div className="overflow-x-auto">
                        <div className="min-w-[560px]">
                            <svg viewBox="0 0 1000 200" className="h-auto w-full font-switzer" role="img" aria-label="Access rights rise from 6 to 11 to 17, then fall to 8 after a review">
                                {[0, 5, 10, 15, 20].map((v) => (
                                    <g key={v}>
                                        <line x1="36" x2="1000" y1={y(v)} y2={y(v)} stroke="#E4E7EB" />
                                        <text x="0" y={y(v) + 4} fontSize="13" fill="#55595E">{v}</text>
                                    </g>
                                ))}
                                {MOMENTS.map(([name, , v], i) => {
                                    const x0 = 40 + i * 240;
                                    const on = i === sel;
                                    const prev = MOMENTS[i - 1]?.[2];
                                    return (
                                        <g key={name}>
                                            {prev !== undefined && <line x1={x0} x2={x0} y1={y(prev)} y2={y(v)} stroke="#55595E" strokeDasharray="3 3" />}
                                            <line x1={x0} x2={x0 + 240} y1={y(v)} y2={y(v)} stroke={on ? "#0061AF" : "#55595E"} strokeWidth={on ? 3 : 1.5} />
                                            <circle cx={x0} cy={y(v)} r="4" fill={on ? "#0061AF" : "#55595E"} />
                                            <rect x={x0 + 85} y={y(v) - 11} width="70" height="22" rx="4" fill="#FFFFFF" stroke={on ? "#0061AF" : "#D3DAE2"} />
                                            <text x={x0 + 120} y={y(v) + 4} textAnchor="middle" fontSize="13" fill={on ? "#0061AF" : "#55595E"}>{v} rights</text>
                                        </g>
                                    );
                                })}
                            </svg>
                            <ol className="mt-4 grid grid-cols-4 gap-4 border-t border-[#E4E7EB] pl-[4%] pt-5">
                                {MOMENTS.map(([name, text], i) => {
                                    const on = i === sel;
                                    return (
                                        <li key={name} tabIndex={0} onMouseEnter={() => setSel(i)} onFocus={() => setSel(i)} className="flex flex-col gap-1 rounded-ui-sm outline-none focus-visible:ring-2 focus-visible:ring-[#5189C5]">
                                            <h3 className={`text-base font-medium transition-colors duration-300 ${on ? "text-[#0061AF]" : "text-[#2E3033]"}`}>{name}</h3>
                                            <p className={`text-sm leading-[1.5] transition-colors duration-300 ${on ? "text-[#0061AF]" : "text-[#55595E]"}`}>{text}</p>
                                        </li>
                                    );
                                })}
                            </ol>
                        </div>
                    </div>
                </Panel>
            </div>
        </section>
    );
}

// ---------------------------------------------------------------------------
// Recover, not just copy: 3-2-1 backups and the RPO / RTO window.
// ---------------------------------------------------------------------------

const COPIES = [[Database, "Live data"], [HardDrive, "Local backup"], [CloudUpload, "Off-site backup"]];
const note = "rounded-[4px] border border-[#D3DAE2] bg-[#F3F6F9] px-2 py-1 text-center text-sm text-[#55595E]";

export function Recover() {
    return (
        <section className={grey}>
            <div className="flex flex-col gap-10">
                <Intro title="Recover, " accent="Not Just Copy" lead="A backup counts only if it can be restored within the time the business can tolerate." />
                <Panel note="Illustrative example. Recovery targets are agreed with you for each system.">
                    <div className="grid grid-cols-1 gap-10 lg:grid-cols-2 lg:gap-16">
                        <div className="flex flex-col gap-4">
                            <h3 className="text-base font-medium text-[#2E3033]">Backup architecture (3-2-1 principle)</h3>
                            <div className="grid grid-cols-3 gap-3">
                                {COPIES.map(([Icon, label], i) => (
                                    <div key={label} className={`flex min-h-[88px] flex-col items-center justify-center gap-2 rounded-ui-sm border p-3 text-center text-sm font-medium ${i === 2 ? "border-[#0061AF] bg-[#0061AF] text-white" : "border-[#D3DAE2] bg-white text-[#2E3033]"}`}>
                                        <Icon aria-hidden strokeWidth={1.75} className="size-5" />
                                        {label}
                                    </div>
                                ))}
                                <p className={`${note} col-span-2`}>Two different media</p>
                                <p className={note}>One copy off-site</p>
                            </div>
                        </div>
                        <div className="flex flex-col gap-4">
                            <h3 className="text-base font-medium text-[#2E3033]">Continuity thresholds (RPO / RTO)</h3>
                            <div className="relative grid grid-cols-2 border-t border-[#D3DAE2] pt-8 text-center">
                                <span className="absolute left-1/2 top-0 h-full w-px -translate-x-1/2 bg-[#55595E]" aria-hidden />
                                <span className={`${chip} absolute left-1/2 top-0 -translate-x-1/2 -translate-y-1/2 border-[#55595E] bg-[#ECF2F9] text-[#2E3033]`}>Incident</span>
                                {[["RPO", "How much data we can afford to lose"], ["RTO", "How long we can afford to wait"]].map(([k, v]) => (
                                    <div key={k} className="flex flex-col gap-1 px-4 pb-8">
                                        <p className="text-sm font-medium text-[#2E3033]">{k}</p>
                                        <p className="text-sm text-[#55595E]">{v}</p>
                                    </div>
                                ))}
                            </div>
                            <p className={`${note} mx-auto w-fit`}>Agreed per system</p>
                        </div>
                    </div>
                </Panel>
            </div>
        </section>
    );
}

// ---------------------------------------------------------------------------
// Suppliers with standing access. Hover a row to light it.
// ---------------------------------------------------------------------------

const SUPPLIERS = [
    ["Payroll provider", "HR system", "Scheduled file transfer", "Reviewed"],
    ["Logistics partner", "Warehouse module in SAP", "Named user accounts", "Review due"],
    ["IT support vendor", "Servers and admin console", "Standing remote access", "Not reviewed"],
    ["Marketing agency", "Website and shared drive", "Shared login", "Not reviewed"],
];
const STATUS = {
    Reviewed: "border-[#9FD3B6] bg-[#EEF6F1] text-[#00794C]",
    "Review due": "border-[#E4E7EB] bg-[#EEF0F3] text-[#2E3033]",
    "Not reviewed": "border-[#55595E] bg-[#EEF0F3] text-[#2E3033]",
};

export function Suppliers() {
    const [sel, setSel] = useState(2);
    return (
        <section className={white}>
            <div className="flex flex-col gap-10">
                <Intro title="Suppliers With " accent="Standing Access" lead="Third parties often reach systems long after the work they were hired for." />
                <Panel note="Illustrative example. Supplier names are generic.">
                    <div className="overflow-x-auto">
                        <table className="w-full min-w-[680px] text-left text-sm">
                            <thead>
                                <tr className="border-b border-[#D3DAE2] text-xs text-[#55595E]">
                                    {["Supplier", "Systems reached", "Access type", "Review status"].map((h) => <th key={h} scope="col" className="px-4 pb-3 font-medium">{h}</th>)}
                                </tr>
                            </thead>
                            <tbody>
                                {SUPPLIERS.map(([name, systems, access, status], i) => {
                                    const on = i === sel;
                                    return (
                                        <tr key={name} onMouseEnter={() => setSel(i)} className={`border-b border-[#E4E7EB] transition-colors duration-200 last:border-0 ${on ? "bg-[#ECF2F9]" : ""}`}>
                                            <th scope="row" className={`px-4 py-4 font-medium ${on ? "text-[#0061AF]" : "text-[#2E3033]"}`}>{name}</th>
                                            <td className="px-4 py-4 text-[#55595E]">{systems}</td>
                                            <td className="px-4 py-4 text-[#55595E]">{access}</td>
                                            <td className="px-4 py-4"><span className={`${chip} ${STATUS[status]}`}>{status}</span></td>
                                        </tr>
                                    );
                                })}
                            </tbody>
                        </table>
                    </div>
                </Panel>
            </div>
        </section>
    );
}

// ---------------------------------------------------------------------------
// A remediation roadmap: three 30-day phases, quick wins first.
// ---------------------------------------------------------------------------

const ROADMAP = [
    ["First 30 days", ["Remove shared admin accounts", "Turn on multi-factor sign-in", "Review supplier access"]],
    ["Days 31 to 60", ["Enrol laptops in device management", "Restrict standing vendor access", "Test a restore of SAP data"]],
    ["Days 61 to 90", ["Review cloud workload settings", "Start a regular access review", "Report posture against the first assessment"]],
];

export function Roadmap() {
    return (
        <section className={grey}>
            <div className="flex flex-col gap-10">
                <Intro title="A Remediation " accent="Roadmap" lead="We assess, agree priorities, fix the quick wins first, then review again. The roadmap is also how the work is run." />
                <Panel note="Illustrative example. Actions and timing are agreed with you." className="flex flex-col gap-5">
                    {ROADMAP.map(([phase, actions], i) => {
                        const first = i === 0;
                        return (
                            <div key={phase} className={`flex flex-col gap-4 rounded-ui-md border p-5 sm:p-6 ${first ? "border-[#0061AF] bg-[#ECF2F9]" : "border-[#E4E7EB] bg-[#F8FAFC]"}`}>
                                <p className="flex flex-wrap items-center justify-between gap-2">
                                    <span className={`text-base font-medium ${first ? "text-[#0061AF]" : "text-[#2E3033]"}`}>{phase}</span>
                                    {first && <span className="text-xs font-medium uppercase tracking-[0.05em] text-[#0061AF]">Priority quick wins</span>}
                                </p>
                                <ul className="grid grid-cols-1 gap-3 md:grid-cols-3">
                                    {actions.map((a) => (
                                        <li key={a} className={`rounded-ui-sm border bg-white px-4 py-3 text-base transition-colors duration-300 ${first ? "border-[#0061AF] text-[#0061AF]" : "border-[#D3DAE2] text-[#2E3033] hover:border-[#5189C5]"}`}>{a}</li>
                                    ))}
                                </ul>
                            </div>
                        );
                    })}
                </Panel>
            </div>
        </section>
    );
}

// ---------------------------------------------------------------------------
// Platforms mapped to the five domains.
// ---------------------------------------------------------------------------

const PLATFORMS = [
    ["Identity", "Microsoft Entra ID", "/logos/tech/entra-id.svg"],
    ["Endpoints", "Microsoft Intune", "/logos/tech/intune.svg"],
    ["Cloud", "Microsoft Azure", "/logos/tech/azure.svg"],
    ["Applications", "Microsoft 365", "/logos/tech/microsoft-365.svg"],
    ["Data", "Microsoft 365", "/logos/tech/microsoft-365.svg"],
];

export function Platforms() {
    return (
        <section className={white}>
            <div className="flex flex-col gap-10">
                <Intro title="Platforms " accent="We Work With" lead="Mapped to the five domains we assess." />
                <div className="flex flex-col gap-5">
                    <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
                        {PLATFORMS.map(([domain, name, logo]) => (
                            <li key={domain} className="flex flex-col gap-3 rounded-ui-md border border-[#D3DAE2] bg-white p-5 transition-[border-color,box-shadow] duration-300 hover:border-[#5189C5] hover:shadow-[0px_10px_28px_rgba(10,58,82,0.10)]">
                                <span className="text-xs font-medium uppercase tracking-[0.05em] text-[#55595E]">{domain}</span>
                                <span className="flex items-center gap-2.5 text-base font-medium text-[#2E3033]">
                                    <Image src={logo} alt="" width={22} height={22} className="size-[22px] object-contain" />
                                    {name}
                                </span>
                            </li>
                        ))}
                    </ul>
                    <p className="text-xs leading-[1.5] text-[#55595E]">Names describe platforms we work with. They do not imply a vendor partnership, accreditation or certification. Logos are trademarks of their owners.</p>
                </div>
            </div>
        </section>
    );
}

// ---------------------------------------------------------------------------
// Page content for the shared sections.
// ---------------------------------------------------------------------------

export const INDUSTRIES = {
    title: { text: "Where Each Industry ", accent: "Feels Exposed" },
    lead: "Every industry has one place where a weak control costs most. That is where a first review pays back.",
    items: [
        { name: "Manufacturing", photo: manufacturing, alt: "A worker on a factory floor", today: "Shop-floor PCs signed in with shared logins", after: "Named accounts and managed devices" },
        { name: "Retail", photo: retail, alt: "A retail store interior", today: "Accounts of seasonal staff left active after they leave", after: "Access removed when the role ends" },
        { name: "Banking", photo: banking, alt: "A close-up of banknotes", today: "Admin rights granted once and never reviewed", after: "Privileged access reviewed on a schedule" },
        { name: "Government", photo: government, alt: "A government building", today: "Suppliers with standing remote access", after: "Named, time-bound supplier accounts" },
        { name: "Logistics", photo: logistics, alt: "A container port with a truck", today: "Depot laptops that nobody monitors", after: "Every device enrolled and reporting" },
        { name: "Healthcare", photo: healthcare, alt: "A clinician in a laboratory", today: "Backups that have never been restored", after: "Restores tested against agreed recovery times" },
    ],
};

export const RELATED = [
    { name: "Microsoft Security", text: "Tighten the Microsoft controls you own.", href: "/services/microsoft/security" },
    { name: "Microsoft 365", text: "Structure and control for teams.", href: "/services/microsoft/microsoft-365" },
    { name: "IT Infrastructure Management", text: "Day-to-day operations.", href: "/services/digital-transformation/infrastructure-management" },
    { name: "Enterprise Technology Advisory", text: "Plan the wider roadmap.", href: "/services/digital-transformation/technology-advisory" },
];

export const FAQ = [
    { q: "Where do we start if we have never reviewed our security?", a: "With a scoped review of identity, endpoints, cloud, applications and data. It shows where you stand today and what to fix first." },
    { q: "Do you provide penetration testing or certifications?", a: "We focus on operational posture, remediation and readiness, so your environment is prepared before formal penetration testing or external audits." },
    { q: "Can you work with our Microsoft 365 setup?", a: "Yes. We review Microsoft Entra ID, Intune, Conditional Access and Microsoft 365 sharing policies against your operational requirements." },
    { q: "How do you handle supplier access?", a: "We list every third-party connection, replace shared logins and standing remote access with named, time-bound accounts, and set up regular reviews." },
    { q: "What does a remediation roadmap contain?", a: "A sequenced 30-60-90 day plan of quick wins, device and vendor controls, backup restore tests and follow-up posture scoring." },
];
