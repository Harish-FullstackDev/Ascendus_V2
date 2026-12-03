"use client";

import { useState } from "react";
import Image from "next/image";
import { Box, Cloud, Cpu, Server } from "lucide-react";
import { Intro, Panel, section } from "@/components/Services/DigitalEngineering/Common";
import retail from "@/assets/HomePage/Industries/retail_consumer.webp";
import manufacturing from "@/assets/HomePage/Industries/manufacturing.webp";
import logistics from "@/assets/HomePage/Industries/transportation_logistics.webp";
import healthcare from "@/assets/HomePage/Industries/healthcare_life_sciences.webp";
import construction from "@/assets/HomePage/Industries/engineering_construction.webp";
import energy from "@/assets/HomePage/Industries/energy_utilities.webp";

// Sections for the IT Infrastructure Management page
// (ref/it_infrastructure_management.html, design: ref/Acsendus Company/
// IT Infrastructure Management.svg). Backgrounds alternate white / #F3F6F9.
// Every section clears the navbar plus the sticky in-page menu (124px).

const grey = `${section} bg-[#F3F6F9] scroll-mt-[124px]`;
const white = `${section} bg-white scroll-mt-[124px]`;
const label = "text-xs font-medium uppercase tracking-[0.05em] text-[#2E3033]";
const chip = "whitespace-nowrap rounded-[4px] border px-2 py-0.5 text-xs";
const focus = "outline-none focus-visible:ring-2 focus-visible:ring-[#5189C5]";

export const SECTIONS = [
    { id: "challenges", label: "Challenges" },
    { id: "ageing-assets", label: "Ageing Assets" },
    { id: "monitoring", label: "Monitoring" },
    { id: "backup", label: "Backup" },
    { id: "responsibilities", label: "Responsibilities" },
    { id: "platforms", label: "Platforms" },
    { id: "industries", label: "Industries" },
    { id: "faq", label: "FAQ" },
];

// ---------------------------------------------------------------------------
// Three sites and a cloud workload behind one head office. The warehouse link
// has no second route. Node centres sit at 14.5% / 50% / 85.5% of the column.
// ---------------------------------------------------------------------------

const SITES = [
    { Icon: Box, name: "Warehouse", text: "Distribution gateway", y: 14.5 },
    { Icon: Cloud, name: "Azure workload", text: "Sovereign cloud instance", y: 50 },
    { Icon: Cpu, name: "Branch", text: "Edge services & SD-WAN", y: 85.5 },
];
const CHALLENGES = [
    ["Unplanned downtime", "Critical business applications halt without notice."],
    ["Ageing infrastructure", "Firmware patches lapse and replacement parts become scarce."],
    ["Network fragmentation", "Sites configure connections independently over time."],
    ["Capacity and backup gaps", "Storage thresholds reached before expansion is budgeted."],
];

function Node({ Icon, name, text }) {
    return (
        <div className="flex h-[72px] items-center gap-3 rounded-ui-sm border border-[#E4E7EB] bg-white px-4 shadow-[0px_2px_8px_rgba(10,58,82,0.05)]">
            <span className="flex size-8 shrink-0 items-center justify-center rounded-[4px] bg-[#F3F6F9]">
                <Icon aria-hidden strokeWidth={1.75} className="size-4 text-[#2E3033]" />
            </span>
            <span className="flex flex-col">
                <span className="text-sm font-medium text-[#2E3033]">{name}</span>
                <span className="text-xs text-[#55595E]">{text}</span>
            </span>
        </div>
    );
}

export function OneLinkDown() {
    return (
        <section id="challenges" className={white}>
            <div className="flex flex-col gap-10">
                <Intro title="One Link Down, " accent="Three Sites Waiting" lead="A single connection can hold up every site that depends on it. Most organisations only find which one when it fails." />
                <Panel note="Illustrative example: three sites and a cloud workload.">
                    <div className="rounded-ui-sm bg-[#F8FAFC] p-4 sm:p-6">
                        <div className="grid grid-cols-1 items-center gap-3 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)_minmax(0,1fr)] lg:gap-0">
                            <Node Icon={Server} name="Riyadh head office" text="Core switches & perimeter" />
                            <div className="relative hidden h-[248px] lg:block">
                                <svg aria-hidden className="absolute inset-0 h-full w-full" viewBox="0 0 100 100" preserveAspectRatio="none">
                                    <path d="M0 50 C40 50 50 14.5 100 14.5" fill="none" stroke="#1A3454" strokeWidth="2" vectorEffect="non-scaling-stroke" />
                                    <path d="M0 50 H100" fill="none" stroke="#C9D0D8" strokeDasharray="4 4" strokeWidth="1" vectorEffect="non-scaling-stroke" />
                                    <path d="M0 50 C40 50 50 85.5 100 85.5" fill="none" stroke="#D3DAE2" strokeWidth="1" vectorEffect="non-scaling-stroke" />
                                </svg>
                                <div className="absolute left-[18%] top-[14%] flex w-[150px] flex-col">
                                    <span className={`${chip} w-fit border-[#1A3454] bg-[#1A3454] text-white`}>No second route</span>
                                    <span className="mt-1.5 border-l-2 border-[#1A3454] bg-[#E9EDF2] px-2.5 py-1.5 text-xs leading-snug text-[#2E3033]">Warehouse cannot post goods receipts.</span>
                                </div>
                                <span className={`${chip} absolute left-[64%] top-1/2 -translate-y-1/2 border-[#E4E7EB] bg-[#EEF0F3] text-[#55595E]`}>Internet line</span>
                            </div>
                            <ul className="flex flex-col gap-4 max-lg:pl-6">
                                {SITES.map((s, i) => (
                                    <li key={s.name} className="flex flex-col gap-1.5">
                                        <Node {...s} />
                                        {i === 0 && <span className="text-xs text-[#1A3454] lg:hidden">No second route: warehouse cannot post goods receipts.</span>}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>
                    <ul className="mt-8 grid grid-cols-1 gap-6 border-t border-[#E4E7EB] pt-6 sm:grid-cols-2 lg:grid-cols-4 lg:gap-0">
                        {CHALLENGES.map(([name, text]) => (
                            <li key={name} className="flex flex-col gap-1.5 border-[#E4E7EB] lg:border-l lg:px-5 lg:first:border-l-0 lg:first:pl-0">
                                <span className="text-sm font-medium text-[#2E3033]">{name}</span>
                                <span className="text-xs leading-[1.5] text-[#55595E]">{text}</span>
                            </li>
                        ))}
                    </ul>
                </Panel>
            </div>
        </section>
    );
}

// ---------------------------------------------------------------------------
// Asset lifecycle: each device's in-service period on one track, against the
// date vendor support ends. Hover a row to mark it.
// ---------------------------------------------------------------------------

const START = 2019;
const SPAN = 8.25; // 2019 to early 2027
const pct = (y) => `${((y - START) / SPAN) * 100}%`;
const AXIS = [[2019], [2020], [2021], [2022], [2023], [2025, "Current year (2025)"], [2026]];
const SUPPORT_ENDS = 2024.05;
const ASSETS = [
    ["Head office firewall", 2020.2, 2023.9],
    ["Core switch", 2019.8, 2024.2],
    ["Warehouse access points", 2021.3, 2024.4],
    ["Branch router", 2021.7, 2024.5],
    ["File server", 2019.4, 2025.5, true],
    ["Backup appliance", 2020.8, 2024.7],
    ["Staff laptops (batch)", 2022.7, 2024.5],
];
const PAST = ASSETS.findIndex((a) => a[3]);

export function AgeingAssets() {
    const [sel, setSel] = useState(PAST);
    return (
        <section id="ageing-assets" className={grey}>
            <div className="flex flex-col gap-10">
                <Intro title="What Is Ageing, " accent="and When Support Ends" lead="Every device has a date after which its maker stops patching it. We put those dates in one view." />
                <Panel note="Illustrative example. Real dates come from your asset register and vendor notices.">
                    <div className="overflow-x-auto">
                        <div className="relative grid min-w-[720px] grid-cols-[170px_1fr] gap-x-4">
                            <span aria-hidden className="pointer-events-none absolute bottom-0 left-[186px] right-0 top-6 z-10">
                                <span className="absolute inset-y-0 w-px bg-[#1A3454]" style={{ left: pct(SUPPORT_ENDS) }} />
                            </span>
                            <span />
                            <div className="relative mb-3 h-6 text-xs text-[#55595E]">
                                {AXIS.map(([y, text]) => <span key={y} className="absolute top-1/2 -translate-y-1/2 whitespace-nowrap" style={{ left: pct(y) }}>{text ?? y}</span>)}
                                <span className={`${chip} absolute top-1/2 -translate-x-1/2 -translate-y-1/2 border-[#E4E7EB] bg-[#F3F6F9] text-[#2E3033]`} style={{ left: pct(SUPPORT_ENDS) }}>Vendor support ends</span>
                            </div>
                            <ul className="col-span-2 grid grid-cols-subgrid gap-y-2.5" onMouseLeave={() => setSel(PAST)}>
                                {ASSETS.map(([name, from, to, past], i) => {
                                    const on = i === sel;
                                    return (
                                        <li key={name} onMouseEnter={() => setSel(i)} className="col-span-2 grid grid-cols-subgrid items-center">
                                            <span className={`text-sm transition-colors duration-300 ${on ? "font-medium text-[#0061AF]" : "text-[#2E3033]"}`}>{name}</span>
                                            <span className="relative h-5 rounded-[3px] bg-[#F3F6F9]">
                                                <span
                                                    className={`absolute inset-y-0 flex items-center justify-end rounded-[3px] border pr-1 transition-colors duration-300 ${past ? "border-[#1A3454] bg-[#1A3454]" : on ? "border-[#8BB0DA] bg-[#D5E2F2]" : "border-[#D5E2F2] bg-[#EAF1FA]"}`}
                                                    style={{ left: pct(from), width: `${((to - from) / SPAN) * 100}%` }}
                                                >
                                                    {past && <span className="rounded-[3px] border border-white/70 px-1.5 text-[11px] text-white">Past support</span>}
                                                </span>
                                            </span>
                                        </li>
                                    );
                                })}
                            </ul>
                        </div>
                    </div>
                </Panel>
            </div>
        </section>
    );
}

// ---------------------------------------------------------------------------
// Thirty days of service availability: a static grid built from monitoring.
// Hover a cell to mark it.
// ---------------------------------------------------------------------------

const DAYS = Array.from({ length: 30 }, (_, i) => i + 1);
const SERVICES = [
    ["Internet line", [12]],
    ["Head office network", []],
    ["Warehouse network", [12, 13]],
    ["Branch network", []],
    ["Azure workload", []],
    ["Backup jobs", [21]],
];
const DOWN_DAYS = new Set(SERVICES.flatMap(([, d]) => d));
const square = "size-3 rounded-[2px] border";

export function ThirtyDays() {
    const [sel, setSel] = useState("Warehouse network-13");
    return (
        <section id="monitoring" className={white}>
            <div className="flex flex-col gap-10">
                <Intro title="Thirty Days " accent="at a Glance" lead="A static view of how each service performed, built from monitoring data and reviewed with you." />
                <Panel>
                    <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                        <p className="text-sm text-[#55595E]">Illustrative example, not live data. Real availability targets are agreed in contract.</p>
                        <span className="flex gap-4 text-xs text-[#55595E]">
                            <span className="flex items-center gap-1.5"><span className={`${square} border-[#B9DEC6] bg-[#EEF6F1]`} />Available</span>
                            <span className="flex items-center gap-1.5"><span className={`${square} border-[#1A3454] bg-[#E4E7EB]`} />Disrupted</span>
                        </span>
                    </div>
                    <div className="overflow-x-auto">
                        <table className="w-full min-w-[760px] border-separate border-spacing-[3px] text-xs" onMouseLeave={() => setSel("Warehouse network-13")}>
                            <thead>
                                <tr>
                                    <th scope="col" className="w-[140px] text-left font-normal text-[#55595E]">Service</th>
                                    {DAYS.map((d) => <th key={d} scope="col" className={DOWN_DAYS.has(d) ? "font-medium text-[#1A3454]" : "font-normal text-[#55595E]"}>{d}</th>)}
                                </tr>
                            </thead>
                            <tbody>
                                {SERVICES.map(([name, down]) => (
                                    <tr key={name}>
                                        <th scope="row" className="whitespace-nowrap pr-2 text-left font-normal text-[#2E3033]">{name}</th>
                                        {DAYS.map((d) => {
                                            const off = down.includes(d);
                                            const key = `${name}-${d}`;
                                            return (
                                                <td
                                                    key={d}
                                                    onMouseEnter={() => setSel(key)}
                                                    title={`${name}, day ${d}: ${off ? "disrupted" : "available"}`}
                                                    className={`h-6 rounded-[2px] border transition-colors duration-200 ${off ? "bg-[#E4E7EB]" : "bg-[#EEF6F1]"} ${sel === key ? "border-[#1A3454]" : off ? "border-[#D3DAE2]" : "border-[#D5EBDD]"}`}
                                                />
                                            );
                                        })}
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
// Restore test log: when each system was last restored and what is next.
// ---------------------------------------------------------------------------

const RESTORES = [
    ["SAP database", "Last month", "Restored", "Next quarter", "Infrastructure lead"],
    ["File server", "Last quarter", "Partial", "Next month", "IT manager"],
    ["Azure workload", "Last quarter", "Restored", "Next quarter", "Cloud lead"],
    ["Email and collaboration", "Not yet tested", "Not tested", "Schedule now", "Unassigned"],
    ["Branch router configuration", "Last month", "Restored", "Next quarter", "Network lead"],
];
const RESULT = {
    Restored: "border-[#CDE8D5] bg-[#EEF6F1] text-[#00794C]",
    Partial: "border-[#D3DAE2] bg-[#EEF0F3] text-[#2E3033]",
    "Not tested": "border-[#C9D0D8] bg-[#E4E7EB] text-[#2E3033]",
};

export function RestoreTests() {
    return (
        <section id="backup" className={white}>
            <div className="flex flex-col gap-10">
                <Intro title="Restore Tests " accent="Worth Reading" lead="A backup is proven only when someone has restored from it. We log every test and schedule the next." />
                <Panel note="Illustrative example. Real systems and schedules are agreed with you.">
                    <div className="overflow-x-auto">
                        <table className="w-full min-w-[680px] text-left text-sm">
                            <thead>
                                <tr className="border-b border-[#D3DAE2]">
                                    {["System", "Last restore test", "Result", "Next test", "Owner"].map((h) => <th key={h} scope="col" className={`px-3 pb-3 ${label}`}>{h}</th>)}
                                </tr>
                            </thead>
                            <tbody>
                                {RESTORES.map(([system, last, result, next, owner]) => {
                                    const gap = result === "Not tested";
                                    return (
                                        <tr key={system} className={`border-b border-[#E4E7EB] transition-colors duration-300 last:border-0 hover:bg-[#F8FAFC] ${gap ? "!bg-[#F3F6F9]" : ""}`}>
                                            <th scope="row" className={`px-3 py-3.5 font-normal text-[#2E3033] ${gap ? "font-medium" : ""}`}>{system}</th>
                                            <td className="px-3 py-3.5 text-[#55595E]">{last}</td>
                                            <td className="px-3 py-3.5"><span className={`${chip} ${RESULT[result]}`}>{result}</span></td>
                                            <td className={`px-3 py-3.5 ${gap ? "font-medium text-[#0061AF]" : "text-[#55595E]"}`}>{next}</td>
                                            <td className="px-3 py-3.5 text-[#55595E]">{owner}</td>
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
// Responsibility split per layer. Hover a layer to mark it.
// ---------------------------------------------------------------------------

const LAYERS = [["Facilities", 100], ["Network", 30], ["Servers", 20], ["Cloud", 40], ["Backup", 10, "Ascendus (90% Management Ownership)"]];
const FOCUS_LAYER = LAYERS.length - 1;

export function WhoOwnsWhat() {
    const [sel, setSel] = useState(FOCUS_LAYER);
    return (
        <section id="responsibilities" className={grey}>
            <div className="flex flex-col gap-10">
                <Intro title="Who Owns " accent="What" lead="We work in four stages: Assess, Plan, Transition and Manage. At the end, the split of responsibility between your team and Ascendus is written down, layer by layer, within agreed scope." />
                <Panel>
                    <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                        <p className="text-sm text-[#55595E]">Illustrative example. Real responsibilities are agreed in contract.</p>
                        <span className={`${chip} w-fit border-[#D3DAE2] bg-white text-[#2E3033]`}>Within agreed scope</span>
                    </div>
                    <ul className="flex flex-col gap-5" onMouseLeave={() => setSel(FOCUS_LAYER)}>
                        {LAYERS.map(([name, client, full], i) => {
                            const on = i === sel;
                            return (
                                <li key={name} tabIndex={0} onMouseEnter={() => setSel(i)} onFocus={() => setSel(i)} className={`flex flex-col gap-1.5 rounded-[4px] ${focus}`}>
                                    <span className={`flex items-end justify-between gap-3 text-xs transition-colors duration-300 ${on ? "font-medium text-[#0061AF]" : "text-[#2E3033]"}`}>
                                        <span className="text-sm">{name}</span>
                                        <span>Client {client}% • Ascendus {100 - client}%</span>
                                    </span>
                                    <span className={`flex h-8 overflow-hidden rounded-[3px] border text-xs transition-colors duration-300 ${on ? "border-[#0061AF]" : "border-transparent"}`}>
                                        <span className="flex items-center bg-[#E8F1FA] px-3 text-[#2E3033]" style={{ width: `${client}%` }}>Client</span>
                                        {client < 100 && (
                                            <span className={`flex flex-1 items-center justify-end px-3 text-white transition-colors duration-300 ${on ? "bg-[#0061AF]" : "bg-[#2D8EC5]"}`}>
                                                <span className="truncate">{(on && full) || "Ascendus"}</span>
                                            </span>
                                        )}
                                    </span>
                                </li>
                            );
                        })}
                    </ul>
                </Panel>
            </div>
        </section>
    );
}

// ---------------------------------------------------------------------------
// Platforms we work with. Hover moves the highlight.
// ---------------------------------------------------------------------------

const PLATFORMS = [["Azure", "/logos/tech/azure.svg"], ["Microsoft Intune", "/logos/tech/intune.svg"], ["Network monitoring"], ["Backup platform"]];

export function Platforms() {
    const [sel, setSel] = useState(0);
    return (
        <section id="platforms" className={white}>
            <div className="flex flex-col gap-10">
                <Intro title="Platforms " accent="We Work With" lead="Chosen to fit what you already run." />
                <div>
                    <ul className="grid grid-cols-2 gap-4 border-y border-[#D3DAE2] py-4 lg:grid-cols-4 lg:gap-0">
                        {PLATFORMS.map(([name, logo], i) => (
                            <li key={name} className="border-[#D3DAE2] lg:border-l lg:px-4 lg:first:border-l-0 lg:first:pl-0 lg:last:pr-0">
                                <span
                                    onMouseEnter={() => setSel(i)}
                                    className={`flex min-h-14 items-center justify-center gap-2 rounded-ui-sm border px-3 text-center text-sm transition-colors duration-300 ${sel === i ? "border-[#0061AF] bg-[#F3F8FD] font-medium text-[#0061AF]" : "border-[#D3DAE2] bg-white text-[#2E3033]"}`}
                                >
                                    {logo && <Image src={logo} alt="" width={16} height={16} className="size-4" />}
                                    {name}
                                </span>
                            </li>
                        ))}
                    </ul>
                    <p className="mt-4 text-xs leading-[1.5] text-[#55595E]">Names describe platforms we work with. They do not imply a vendor partnership, accreditation or certification. Logos are trademarks of their owners.</p>
                </div>
            </div>
        </section>
    );
}

// ---------------------------------------------------------------------------
// Page content for the shared sections.
// ---------------------------------------------------------------------------

export const INDUSTRIES = {
    title: { text: "Where Each Industry's ", accent: "Single Point of Failure Sits" },
    lead: "Every sector has one link, device or backup that everything else waits on. That is where we look first.",
    labels: ["Today", "After"],
    items: [
        { name: "Retail", photo: retail, alt: "A retail store interior", today: "Store tills stop when the branch line drops", after: "Branches fail over to a second route automatically" },
        { name: "Manufacturing", photo: manufacturing, alt: "A worker on a factory floor", today: "Plant floor network ageing past vendor support", after: "Replacement planned before support ends" },
        { name: "Logistics & Distribution", photo: logistics, alt: "A container port with a truck", today: "Warehouse cannot post receipts when the link fails", after: "Warehouse link monitored with a second route" },
        { name: "Healthcare", photo: healthcare, alt: "A clinician in a laboratory", today: "Backups run nightly but are never restored", after: "Restore tests logged and scheduled per system" },
        { name: "Construction", photo: construction, alt: "An engineer on a construction site", today: "Site offices set up their own connections", after: "One network standard across every site" },
        { name: "Energy & Utilities", photo: energy, alt: "Power lines against the sky", today: "Remote sites alert no one when a device fails", after: "Alerts reach the operations desk with the site named" },
    ],
};

export const RELATED = [
    { name: "Cloud Migration", text: "Move workloads with a plan.", href: "/services/microsoft/cloud-migration" },
    { name: "Cybersecurity Solutions", text: "Protect what the infrastructure runs.", href: "/services/digital-transformation/cybersecurity" },
    { name: "Microsoft Security", text: "Identity, devices and cloud in one view.", href: "/services/microsoft/security" },
    { name: "Technology Advisory", text: "A roadmap the platforms can support.", href: "/services/digital-transformation/technology-advisory" },
];

export const FAQ = [
    { q: "Do we have to move to the cloud?", a: "No. We review what you run today and recommend where cloud fits and where it does not. Some workloads stay on-site within agreed scope." },
    { q: "Can you take over only part of our infrastructure?", a: "Yes. We agree a layer-by-layer responsibility matrix so our team manages specific layers, such as network, servers or backups, while yours retains control of the rest." },
    { q: "How do you decide what to monitor?", a: "We map the dependencies behind critical business applications first, then set thresholds on links, servers, storage, and backup jobs that directly affect availability." },
    { q: "What happens if a site loses its connection?", a: "Where secondary routes or SD-WAN failover are in place, traffic shifts automatically. Otherwise, alerts route to our operations desk immediately with the affected sites identified." },
    { q: "How is responsibility split between your team and ours?", a: "Every layer, from facilities, network and servers to cloud and backup, is documented in a formal responsibility schedule before transition begins." },
];
