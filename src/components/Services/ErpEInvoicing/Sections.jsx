"use client";

import Image from "next/image";
import {
    AlertTriangle, ArrowLeftRight, BadgeCheck, BellRing, CalendarClock, CheckCircle2, CloudCheck, EyeOff, Hand,
    Keyboard, LayoutList, Network, ReceiptText, ScrollText, ShieldCheck, ShieldHalf, SlidersHorizontal,
} from "lucide-react";
import { Heading, Lead, Panel, section } from "@/components/Services/DigitalEngineering/Common";
import protectedPhoto from "@/assets/Services/ErpEInvoicing/protected.webp";
import scalePhoto from "@/assets/Services/ErpEInvoicing/scale.webp";
import retail from "@/assets/HomePage/Industries/retail_consumer.webp";
import manufacturing from "@/assets/HomePage/Industries/manufacturing.webp";
import logistics from "@/assets/HomePage/Industries/transportation_logistics.webp";
import healthcare from "@/assets/HomePage/Industries/healthcare_life_sciences.webp";
import construction from "@/assets/HomePage/Industries/engineering_construction.webp";
import banking from "@/assets/HomePage/Industries/banking_financial_services.webp";

const eyebrow = "text-xs font-medium uppercase tracking-[0.08em] text-[#0061AF]";

// Eyebrow + heading on the left, lead on the right (as in the design).
function SplitHead({ label, title, accent, lead }) {
    return (
        <div className="grid grid-cols-1 items-end gap-4 lg:grid-cols-2 lg:gap-16">
            <div className="flex flex-col gap-3">
                {label && <p className={eyebrow}>{label}</p>}
                <Heading accent={accent} className="max-w-[480px]">{title}</Heading>
            </div>
            <Lead>{lead}</Lead>
        </div>
    );
}

// ---------------------------------------------------------------------------
// Everything connected: billing, ERP, hub and tax authority on one flow.
// ---------------------------------------------------------------------------
const dash = "border-dashed border-[#0061AF]";
const node = "rounded-ui-sm border px-4 py-3 text-center";

const BENEFITS = [
    ["One agreed definition across systems", "Separate ERPs and billing tools send invoice data in one consistent shape."],
    ["Approvals happen without hand-offs", "Finance rules and entity checks run automatically before an invoice is sent."],
    ["Direct link to accredited providers", "Your cloud hub coordinates cleanly with your tax platform or provider."],
    ["Billing and finance always match", "Final clearance status writes straight back to your ERP ledger."],
];

export function Connected() {
    return (
        <section id="connected" className={`${section} bg-[#F3F6F9]`}>
            <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-16">
                <Panel className="!p-6 sm:!p-8">
                    <p className="mb-6 text-right font-mono text-xs text-[#55595E]">Ledger &amp; Power BI</p>
                    <div className="mx-auto flex max-w-[520px] flex-col items-center">
                        <div className={`${node} w-full max-w-[400px] border-[#0061AF] bg-[#EEF4FC]`}>
                            <p className="font-medium text-[#1A3454]">Billing Tools &amp; Microsoft 365</p>
                            <p className="text-sm text-[#55595E]">Creates invoice data once at the source</p>
                        </div>
                        <span aria-hidden className={`h-12 border-l-2 ${dash}`} />
                        <div className={`${node} w-full max-w-[400px] border-[#1A3454] bg-[#1A3454]`}>
                            <p className="font-medium text-white">Your ERP Core (SAP / Dynamics / Multi-ERP)</p>
                            <p className="text-sm text-white/80">Checks approvals, entities &amp; shared definitions</p>
                        </div>
                        <div className="grid w-full grid-cols-[1fr_32px_1fr] items-stretch">
                            <span />
                            <span aria-hidden className="relative h-12">
                                <span className={`absolute left-1/2 top-0 h-[calc(100%+30px)] border-l-2 ${dash}`} />
                            </span>
                            <span />
                            <div className={`${node} border-[#D3DAE2] bg-white !px-2`}>
                                <p className="font-medium text-[#2E3033]">Azure Cloud Hub</p>
                                <p className="text-sm text-[#55595E]">Passes data directly</p>
                            </div>
                            <span aria-hidden className={`self-center border-t-2 ${dash}`} />
                            <div className={`${node} border-[#D3DAE2] bg-white !px-2`}>
                                <p className="font-medium text-[#2E3033]">Tax Authority (ZATCA / FTA)</p>
                                <p className="text-sm text-[#55595E]">Clears &amp; returns status</p>
                            </div>
                        </div>
                        <p className="mt-6 inline-flex items-center gap-2 rounded-[4px] bg-[#EEF6F1] px-6 py-2 font-mono text-xs font-semibold uppercase tracking-wide text-[#00794C]">
                            <BadgeCheck aria-hidden className="size-4" /> Ledger &amp; Power BI matched
                        </p>
                    </div>
                </Panel>
                <div className="flex flex-col gap-6">
                    <Heading accent="Everything in Sync.">Everything Connected.<br /></Heading>
                    <Lead>No manual re-keying between teams. Information moves from the moment an invoice is created to final ledger reconciliation.</Lead>
                    <ol className="flex flex-col divide-y divide-[#D3DAE2] border-y border-[#D3DAE2]">
                        {BENEFITS.map(([t, d], i) => (
                            <li key={t} className="flex gap-5 py-5">
                                <span className="w-10 shrink-0 text-[28px] font-medium leading-none text-[#0061AF]">{String(i + 1).padStart(2, "0")}</span>
                                <div>
                                    <h3 className="text-lg font-medium text-[#2E3033]">{t}</h3>
                                    <p className="mt-1 text-base font-light text-[#55595E]">{d}</p>
                                </div>
                            </li>
                        ))}
                    </ol>
                </div>
            </div>
        </section>
    );
}

// ---------------------------------------------------------------------------
// Always protected: photo with a governance strip, four safeguard cards.
// ---------------------------------------------------------------------------
const SAFEGUARDS = [
    [CloudCheck, "Backup & record continuity", "Invoices never vanish between billing tools and your main ERP."],
    [BellRing, "Early rejection recovery", "Failed checks alert a named finance owner immediately, never weeks later."],
    [ShieldCheck, "Accredited security", "Tested failure cases and controlled hand-offs with accredited tax providers."],
    [ScrollText, "Complete governance", "Every approval, status and ledger entry stays auditable in one place."],
];

export function Protected() {
    return (
        <section id="protected" className={`${section} bg-white`}>
            <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-16">
                <figure className="overflow-hidden rounded-ui-lg border border-[#D3DAE2]">
                    <div className="relative aspect-[4/3] bg-[#565656]">
                        <Image src={protectedPhoto} alt="Retail customer paying at a connected point-of-sale terminal" fill sizes="(min-width: 1024px) 45vw, 100vw" className="object-cover" />
                    </div>
                    <figcaption className="flex items-center gap-4 bg-[#DCE9F8] px-5 py-4">
                        <ShieldHalf aria-hidden className="size-6 shrink-0 text-[#0061AF]" />
                        <span className="flex-1">
                            <span className="block text-sm font-medium text-[#1A3454]">Active Protection &amp; Governance</span>
                            <span className="block text-sm text-[#55595E]">Every rejection is seen early by a named owner</span>
                        </span>
                        <span className="font-mono text-xs uppercase text-[#1A3454]">4 layers</span>
                    </figcaption>
                </figure>
                <div className="flex flex-col gap-6">
                    <Heading accent="Always Protected.">Your Business,<br /></Heading>
                    <Lead>Built-in safeguards keep your invoice records accurate, recoverable and compliant across every entity.</Lead>
                    <ul className="flex flex-col gap-3">
                        {SAFEGUARDS.map(([Icon, t, d]) => (
                            <li key={t} className="flex gap-3 rounded-ui-sm bg-[#E8F1FA] px-5 py-4 transition-colors duration-300 hover:bg-[#DCE9F8]">
                                <Icon aria-hidden strokeWidth={1.75} className="mt-0.5 size-5 shrink-0 text-[#0061AF]" />
                                <div>
                                    <h3 className="text-base font-medium text-[#1A3454]">{t}</h3>
                                    <p className="text-sm text-[#55595E]">{d}</p>
                                </div>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
        </section>
    );
}

// ---------------------------------------------------------------------------
// Where invoicing breaks down: five gaps and the mandate risk.
// ---------------------------------------------------------------------------
const GAPS = [
    [Network, "Different ERP instances", "Entities on separate systems send invoice data in different shapes."],
    [ReceiptText, "Disconnected billing tools", "Invoices raised outside the ERP never quite match finance records."],
    [SlidersHorizontal, "Inconsistent data fields", "One data point carries different names, formats or rules by system."],
    [Keyboard, "Manual re-keying", "People bridge system gaps by hand, and errors follow."],
    [EyeOff, "Late rejection visibility", "Finance learns of downstream rejections late, and from the wrong person."],
];

export function BreaksDown() {
    return (
        <section id="challenges" className={`${section} bg-[#F3F6F9]`}>
            <div className="flex flex-col gap-10">
                <SplitHead
                    label="Where invoicing breaks down"
                    title="Where disconnected invoicing "
                    accent="holds the business back"
                    lead="When billing tools, regional ERPs and tax reporting sit apart, finance teams carry the gap by hand."
                />
                <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                    {GAPS.map(([Icon, t, d]) => (
                        <li key={t} className="flex flex-col gap-3 rounded-ui-md border border-[#D3DAE2] bg-white p-5">
                            <span className="grid size-10 place-items-center rounded-ui-sm bg-[#E8F1FA] text-[#0061AF]">
                                <Icon aria-hidden strokeWidth={1.75} className="size-5" />
                            </span>
                            <h3 className="text-lg font-medium text-[#2E3033]">{t}</h3>
                            <p className="text-base font-light text-[#55595E]">{d}</p>
                        </li>
                    ))}
                    <li className="flex flex-col gap-3 rounded-ui-md border border-[#C9572F] bg-white p-5">
                        <span className="flex items-start justify-between">
                            <span className="grid size-10 place-items-center rounded-ui-sm bg-[#B5451B] text-white">
                                <CalendarClock aria-hidden strokeWidth={1.75} className="size-5" />
                            </span>
                            <span className="rounded-[4px] bg-[#FCEFE6] px-2 py-0.5 text-xs font-medium text-[#8A3412]">Mandate risk</span>
                        </span>
                        <h3 className="text-lg font-medium text-[#2E3033]">Fixed regulatory waves</h3>
                        <p className="text-base font-light text-[#55595E]">Saudi ZATCA and UAE timelines leave little margin for late integration testing.</p>
                    </li>
                </ul>
            </div>
        </section>
    );
}

// ---------------------------------------------------------------------------
// What changes: before / after integration, row for row.
// ---------------------------------------------------------------------------
const BEFORE = [
    [LayoutList, "Data shape", "Separate ERPs send invoice data in inconsistent formats."],
    [ArrowLeftRight, "Billing match", "External billing tools drift out of step with the ledger."],
    [SlidersHorizontal, "Field standards", "Required tax fields carry different names across teams."],
    [Hand, "Hand-offs", "Staff re-key invoice details between systems manually."],
    [AlertTriangle, "Rejection tracking", "Clearance failures surface late without a clear owner."],
];
const AFTER = [
    ["One consistent shape", "Invoice data arrives the same way from every entity."],
    ["Matching records", "Billing and finance ledger agree on every issued invoice."],
    ["One agreed definition", "Every required field has a single source and format."],
    ["Direct system flow", "Systems pass data directly with fewer corrections."],
    ["Early owner alerts", "Each rejection reaches a named owner in finance straight away."],
];

function ChangeCard({ title, tag, rows, after }) {
    return (
        <div className={`rounded-ui-lg border p-6 sm:p-8 ${after ? "border-[#BFDDF0] bg-[#EAF4FB]" : "border-[#D3DAE2] bg-white"}`}>
            <div className="flex items-center justify-between gap-4 border-b border-[#D3DAE2] pb-5">
                <h3 className="text-xl font-medium text-[#2E3033]">{title}</h3>
                <span className={`rounded-[4px] px-2 py-0.5 text-xs font-medium uppercase tracking-wide ${after ? "bg-[#0061AF] text-white" : "text-[#55595E]"}`}>{tag}</span>
            </div>
            <ul className="divide-y divide-[#D3DAE2]">
                {rows.map(([Icon, t, d]) => (
                    <li key={t} className="flex gap-3 py-4">
                        <Icon aria-hidden strokeWidth={1.75} className={`mt-0.5 size-5 shrink-0 ${after ? "text-[#0061AF]" : "text-[#55595E]"}`} />
                        <div>
                            <p className="text-base font-medium text-[#1A3454]">{t}</p>
                            <p className="text-sm text-[#55595E]">{d}</p>
                        </div>
                    </li>
                ))}
            </ul>
        </div>
    );
}

export function WhatChanges() {
    return (
        <section id="what-changes" className={`${section} bg-white`}>
            <div className="flex flex-col gap-10">
                <SplitHead
                    label="Operational impact"
                    title="What changes when "
                    accent="systems connect"
                    lead="Every integration gap has a clear target state, so finance and operations work from one record."
                />
                <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
                    <ChangeCard title="Before integration" tag="Disconnected" rows={BEFORE} />
                    <ChangeCard title="After integration" tag="Connected" rows={AFTER.map((r) => [CheckCircle2, ...r])} after />
                </div>
            </div>
        </section>
    );
}

// ---------------------------------------------------------------------------
// Built to scale with every mandate, plus the upcoming UAE and KSA dates.
// ---------------------------------------------------------------------------
const PILLARS = [["Resilience", "Tested for real failure cases."], ["Scalability", "Add entities without rework."], ["Clarity", "Built for finance and leadership."]];
const DATES = [
    ["31 Oct 2026", "UAE ASP appointment (AED 50M+)"],
    ["1 Jan 2027", "UAE implementation (AED 50M+)"],
    ["1 Feb 2027", "KSA ZATCA Wave 25 FATOORA"],
    ["31 Mar 2027", "UAE ASP appointment (< AED 50M)"],
    ["1 Jul 2027", "UAE implementation (< AED 50M)"],
];

export function Scale() {
    return (
        <section id="mandates" className={`${section} bg-white`}>
            <div className="flex flex-col gap-10">
                <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-16">
                    <div className="flex flex-col gap-6">
                        <Heading accent="every mandate.">Built to scale with </Heading>
                        <Lead>Grow across new entities, regional deadlines and cloud tools without replacing the ERP systems you already trust.</Lead>
                        <ul className="grid grid-cols-1 gap-4 border-t border-[#D3DAE2] pt-5 sm:grid-cols-3">
                            {PILLARS.map(([t, d]) => (
                                <li key={t}>
                                    <p className="text-lg font-medium text-[#2E3033]">{t}</p>
                                    <p className="text-sm text-[#55595E]">{d}</p>
                                </li>
                            ))}
                        </ul>
                    </div>
                    <div className="relative aspect-[16/10] overflow-hidden rounded-ui-lg bg-[#565656]">
                        <Image src={scalePhoto} alt="Tower crane rising beside a building under construction" fill sizes="(min-width: 1024px) 45vw, 100vw" className="object-cover" />
                    </div>
                </div>
                <div className="rounded-ui-lg border border-[#D3DAE2] bg-[#F3F6F9] p-6 sm:p-8">
                    <div className="flex flex-col justify-between gap-2 border-b border-[#D3DAE2] pb-5 sm:flex-row sm:items-center">
                        <h3 className="text-xl font-medium text-[#2E3033]">Upcoming UAE &amp; Saudi Arabia Dates</h3>
                        <p className="font-mono text-xs text-[#55595E]">Verify your own official deadline</p>
                    </div>
                    <ol className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-3 lg:grid-cols-5">
                        {DATES.map(([d, t], i) => (
                            <li key={d}>
                                <p className={`font-mono text-sm font-semibold ${i === 0 ? "text-[#B5451B]" : "text-[#0061AF]"}`}>{d}</p>
                                <p className="mt-1 text-sm text-[#55595E]">{t}</p>
                            </li>
                        ))}
                    </ol>
                </div>
            </div>
        </section>
    );
}

// ---------------------------------------------------------------------------
// Data for the shared template slots.
// ---------------------------------------------------------------------------
export const INDUSTRIES = {
    title: { text: "Where ERP Invoicing ", accent: "Breaks First, by Industry" },
    lead: "Every sector has its own source of invoices that sits outside the ERP, and its own reason to bring it into one flow.",
    labels: ["Today", "After"],
    items: [
        { name: "Retail", photo: retail, alt: "A retail store interior", today: "Store and online sales invoiced from separate tools", after: "Every channel sends invoices through one hub" },
        { name: "Manufacturing", photo: manufacturing, alt: "A worker on a factory floor", today: "Plants on different ERP instances", after: "One invoice definition across every plant" },
        { name: "Logistics & Distribution", photo: logistics, alt: "A container port with a truck", today: "Freight billing raised outside the ERP", after: "Billing matched to the ledger on every shipment" },
        { name: "Healthcare", photo: healthcare, alt: "A clinician in a laboratory", today: "Patient billing system keyed into finance by hand", after: "Invoices flow straight from billing to clearance" },
        { name: "Construction", photo: construction, alt: "An engineer on a construction site", today: "Project invoices approved by email", after: "Approvals checked before an invoice is sent" },
        { name: "Banking & Financial Services", photo: banking, alt: "Banknotes and financial records", today: "Fee invoices from several core systems", after: "One audit trail for every issued invoice" },
    ],
};

export const RELATED = [
    { name: "SAP E-Invoicing Integration", text: "SAP-specific e-invoicing for ECC and S/4HANA landscapes.", href: "/services/e-invoicing/sap-integration/" },
    { name: "Saudi Arabia – ZATCA E-Invoicing", text: "Phase 2 integration and wave readiness with ZATCA FATOORA.", href: "/services/e-invoicing/saudi-arabia/" },
    { name: "UAE E-Invoicing", text: "Readiness for the UAE mandate and your accredited service provider.", href: "/services/e-invoicing/uae/" },
    { name: "Invoice Automation", text: "Capture, approval and posting of invoices without re-keying.", href: "/services/e-invoicing/invoice-automation/" },
];

export const FAQ = [
    { q: "Does this apply only to SAP?", a: "No. This service covers any ERP landscape. For SAP-specific environments, we also offer dedicated SAP E-Invoicing Integration." },
    { q: "What do you do first?", a: "We map every invoice-issuing system, ERP entity and approval rule to a single agreed data definition before building the integration hub." },
    { q: "Can you work with several ERPs?", a: "Yes. Multi-ERP groups running SAP, Microsoft Dynamics, Oracle or regional billing systems connect into one cloud integration layer." },
    { q: "Who handles the external platform or provider?", a: "We coordinate with your accredited service provider or the tax authority platform (such as ZATCA or the UAE FTA) and test every clearance hand-off." },
    { q: "What happens when an invoice is rejected?", a: "The rejection reason goes straight to a named finance owner with its audit context, so the invoice can be corrected and resubmitted without the ledger drifting." },
];
