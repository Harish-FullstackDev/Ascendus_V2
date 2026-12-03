"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { Heading, Lead, Photo, ease, section, shadow } from "@/components/Services/DigitalEngineering/Common";
import useAutoCycle from "@/components/Services/Hub/useAutoCycle";
import teamPhoto from "@/assets/Services/SapMigration/outcomes.webp";
import manufacturing from "@/assets/HomePage/Industries/manufacturing.webp";
import retail from "@/assets/HomePage/Industries/retail_consumer.webp";
import banking from "@/assets/HomePage/Industries/banking_financial_services.webp";
import healthcare from "@/assets/HomePage/Industries/healthcare_life_sciences.webp";
import logistics from "@/assets/HomePage/Industries/transportation_logistics.webp";
import energy from "@/assets/HomePage/Industries/energy_utilities.webp";

// ---------------------------------------------------------------------------
// Technologies and platforms: four integration patterns, each drawn small,
// with when it fits; the platforms and standards we work with beside them.
// ---------------------------------------------------------------------------

const PATTERNS = [
    { name: "Point to point", fits: "Two systems, one simple exchange that rarely changes.", watch: "Becomes a tangle once there are more than a few." },
    { name: "API-led", fits: "Many consumers of the same data, such as orders or customers.", watch: "Needs ownership and versioning from the start." },
    { name: "Event-driven", fits: "Several systems react to the same change, as it happens.", watch: "Needs monitoring of events that were never consumed." },
    { name: "Scheduled file", fits: "Large volumes where a nightly update is acceptable.", watch: "Needs alerts, or failures go unnoticed until morning." },
];

function PatternDrawing({ i }) {
    const box = (x, y, label, dark) => (
        <g key={`${x}-${y}`}>
            <rect x={x} y={y} width="96" height="36" rx="5" fill={dark ? "#004174" : "#FFFFFF"} stroke={dark ? "#004174" : "#C9CFD6"} />
            <text x={x + 48} y={y + 22} textAnchor="middle" fontSize="12" fill={dark ? "#FFFFFF" : "#2E3033"}>{label}</text>
        </g>
    );
    const line = (d, dash) => <path key={d} d={d} fill="none" stroke="#5189C5" strokeWidth="1.75" strokeDasharray={dash ? "5 4" : "0"} />;
    return (
        <svg viewBox="0 0 420 200" className="h-auto w-full font-switzer" role="img" aria-label={PATTERNS[i].name}>
            {i === 0 && [line("M120 50 L300 150"), line("M120 150 L300 50"), line("M120 50 H300"), box(24, 32, "Web shop"), box(24, 132, "CRM"), box(300, 32, "SAP"), box(300, 132, "Warehouse")]}
            {i === 1 && [line("M72 68 V86 H210 V104"), line("M348 68 V86 H210"), line("M210 140 V158 H72 V164"), line("M210 158 H348 V164"), box(24, 32, "Web shop"), box(300, 32, "Mobile app"), box(162, 104, "Orders API", true), box(24, 164, "SAP"), box(300, 164, "CRM")]}
            {i === 2 && [line("M120 100 H162"), line("M258 100 H290 V50 H300"), line("M258 100 H300"), line("M258 100 H290 V150 H300"), box(24, 82, "SAP"), box(162, 82, "Event bus", true), box(300, 32, "Warehouse"), box(300, 82, "E-invoicing"), box(300, 132, "Analytics")]}
            {i === 3 && [line("M120 100 H162", true), line("M258 100 H300", true), box(24, 82, "Web shop"), box(162, 82, "File at 02:00", true), box(300, 82, "SAP")]}
        </svg>
    );
}

const PLATFORMS = [
    ["Integration platforms", "SAP Integration Suite, Azure Integration Services, MuleSoft"],
    ["Interfaces", "REST, OData, SOAP, IDoc, SFTP files"],
    ["Security", "OAuth 2.0, certificates, managed secrets"],
    ["Specifications", "OpenAPI, AsyncAPI"],
];

export function Patterns() {
    const STEP = 4000;
    const { active: sel, setActive: setSel, playing, bind } = useAutoCycle(PATTERNS.length, STEP);
    return (
        <section className={`${section} bg-white`}>
            <div className="flex flex-col gap-10 sm:gap-12">
                <div className="flex flex-col gap-3">
                    <Heading accent="for Each Connection" className="max-w-[560px]">The Right Pattern </Heading>
                    <Lead className="max-w-[767px]">There is no single best way to integrate. We choose per connection, with security and day-to-day operations in mind.</Lead>
                </div>
                <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
                    <div {...bind} className="flex flex-col gap-5 lg:col-span-7">
                        <div role="tablist" aria-label="Patterns" className="flex flex-wrap gap-2">
                            {PATTERNS.map((p, i) => (
                                <button key={p.name} type="button" role="tab" aria-selected={i === sel} onClick={() => setSel(i)} onMouseEnter={() => setSel(i)} onFocus={() => setSel(i)} className={`relative min-h-10 cursor-pointer overflow-hidden rounded-ui-sm border px-4 text-sm font-medium transition-colors ${i === sel ? "border-[#00223D] bg-[#00223D] text-white" : "border-[#C9CFD6] bg-white text-[#2E3033] hover:border-[#0061AF] hover:bg-[#F1F3F5]"}`}>
                                    {p.name}
                                    {i === sel && playing && (
                                        <motion.span key={`${i}-${playing}`} aria-hidden className="absolute inset-x-0 bottom-0 h-[2px] origin-left bg-[#8BB0DA]" initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ duration: STEP / 1000, ease: "linear" }} />
                                    )}
                                </button>
                            ))}
                        </div>
                        <div className={`rounded-ui-lg border border-[#D3DAE2] bg-white p-5 sm:p-6 ${shadow}`}>
                            <AnimatePresence mode="wait" initial={false}>
                                <motion.div key={sel} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.3, ease }} className="flex flex-col gap-5">
                                    <div className="rounded-ui-md bg-[#F8FAFC] p-4"><PatternDrawing i={sel} /></div>
                                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                                        <div><p className="text-sm text-[#55595E]">Fits when</p><p className="mt-1 text-base text-[#2E3033]">{PATTERNS[sel].fits}</p></div>
                                        <div><p className="text-sm text-[#55595E]">Watch out</p><p className="mt-1 text-base text-[#2E3033]">{PATTERNS[sel].watch}</p></div>
                                    </div>
                                </motion.div>
                            </AnimatePresence>
                        </div>
                    </div>
                    <dl className="flex flex-col border-t border-[#E2E7EC] lg:col-span-5">
                        <p className="py-3 text-sm text-[#55595E]">Typical platforms and standards</p>
                        {PLATFORMS.map(([k, v]) => (
                            <div key={k} className="flex flex-col gap-0.5 border-t border-[#E2E7EC] py-4">
                                <dt className="text-sm text-[#55595E]">{k}</dt>
                                <dd className="text-base font-medium text-[#2E3033]">{v}</dd>
                            </div>
                        ))}
                    </dl>
                </div>
            </div>
        </section>
    );
}

// ---------------------------------------------------------------------------
// Industry applications: a list of the integration each industry depends on;
// the photograph beside it follows the row under the pointer.
// ---------------------------------------------------------------------------

const INDUSTRIES = [
    { name: "Retail and distribution", photo: retail, alt: "A retail store interior", flow: "Web shop, marketplace and store orders into one ERP" },
    { name: "Manufacturing", photo: manufacturing, alt: "A worker on a factory floor", flow: "Machine and quality data from the line into SAP" },
    { name: "Transportation and logistics", photo: logistics, alt: "A container port with a truck", flow: "Carrier tracking events to customers in real time" },
    { name: "Banking and financial services", photo: banking, alt: "A banking district at dusk", flow: "Payment files and statements between banks and ERP" },
    { name: "Healthcare", photo: healthcare, alt: "A clinician in a laboratory", flow: "Orders and results between clinical and billing systems" },
    { name: "Energy and utilities", photo: energy, alt: "Engineers checking solar panels with a tablet", flow: "Meter and field data into billing and maintenance" },
];

// Props (all optional; defaults are this page's content, other service pages
// pass their own): `items` ({ name, photo, alt, flow }), `title` ({ text,
// accent }), `lead`, `bg`.
const INDUSTRIES_TITLE = { text: "The Integration ", accent: "Every Industry Runs On" };
const INDUSTRIES_LEAD = "Each industry has one flow of data that, if it stops, stops the business. That is where integration work starts.";

export function Industries({ items = INDUSTRIES, title = INDUSTRIES_TITLE, lead = INDUSTRIES_LEAD, bg = "bg-[#F3F6F9]" }) {
    const [sel, setSel] = useState(0);
    return (
        <section className={`${section} ${bg}`}>
            <div className="flex flex-col gap-10">
                <div className="flex flex-col gap-3">
                    <Heading accent={title.accent} className="max-w-[560px]">{title.text}</Heading>
                    <Lead className="max-w-[767px]">{lead}</Lead>
                </div>
                <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">
                    <ul className="flex flex-col border-t border-[#C9CFD6] lg:col-span-7">
                        {items.map((x, i) => (
                            <li key={x.name}>
                                <button type="button" onMouseEnter={() => setSel(i)} onFocus={() => setSel(i)} onClick={() => setSel(i)} aria-pressed={i === sel} className="group grid w-full grid-cols-1 gap-1 border-b border-[#C9CFD6] py-5 text-left sm:grid-cols-[260px_1fr] sm:items-baseline sm:gap-8">
                                    <span className={`text-lg font-medium transition-colors sm:text-xl ${i === sel ? "text-[#0061AF]" : "text-[#2E3033] group-hover:text-[#0061AF]"}`}>{x.name}</span>
                                    <span className="text-base font-light leading-[1.5] text-[#55595E]">{x.flow}</span>
                                </button>
                            </li>
                        ))}
                    </ul>
                    <div className="relative hidden overflow-hidden rounded-ui-lg bg-[#565656] lg:col-span-5 lg:block">
                        {items.map((x, i) => (
                            <Image key={x.name} src={x.photo} alt={i === sel ? x.alt : ""} fill sizes="40vw" className={`object-cover transition-opacity duration-500 ${i === sel ? "opacity-100" : "opacity-0"}`} />
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}

// ---------------------------------------------------------------------------
// Delivery methodology: six steps for each interface, each with the artefact
// it leaves behind, beside a photograph of a planning session.
// ---------------------------------------------------------------------------

const STEPS = [
    { name: "Map", out: "System and data flow map", text: "Every system, every flow, who owns the data and what happens when it fails." },
    { name: "Specify", out: "Interface specification", text: "Fields, rules, volumes, security and error handling, agreed before building." },
    { name: "Build", out: "Integration flows and APIs", text: "Built on the agreed platform, with secrets kept out of code." },
    { name: "Test", out: "Test report", text: "Contract tests, end-to-end tests with realistic data, and failure tests." },
    { name: "Deploy", out: "Release and runbook", text: "Released across environments, with a runbook for support teams." },
    { name: "Monitor", out: "Alerts and dashboard", text: "Failures alerted to the right people, volumes and errors visible to the business." },
];

export function Delivery() {
    const [sel, setSel] = useState(0);
    return (
        <section className={`${section} bg-white`}>
            {/* Heading on its own row; the steps sit centred against the photo. */}
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-x-16 lg:gap-y-6">
                <div className="flex flex-col gap-3 lg:col-span-5">
                    <Heading accent="Something You Can Check">Six Steps, Each Leaving </Heading>
                    <Lead>Interfaces outlive projects. Each step produces something your teams can read, test or use long after go-live.</Lead>
                </div>
                <Photo src={teamPhoto} alt="A team reviewing a plan on a screen in a meeting room" className="aspect-[4/3] -mt-4 lg:col-span-5 lg:col-start-1 lg:row-start-2 lg:mt-0 lg:self-center" />
                <ol className="flex flex-col lg:col-span-7 lg:col-start-6 lg:row-start-2 lg:self-center">
                    {STEPS.map((s, i) => {
                        const on = i === sel;
                        return (
                            <li key={s.name} className="relative">
                                {i < STEPS.length - 1 && <span aria-hidden className="absolute left-[15px] top-10 h-[calc(100%-24px)] w-px bg-[#C9CFD6]" />}
                                <button type="button" onClick={() => setSel(i)} onMouseEnter={() => setSel(i)} aria-expanded={on} className="flex w-full gap-5 py-3 text-left">
                                    <span className={`relative z-10 grid size-8 shrink-0 place-items-center rounded-[6px] border-2 text-sm tabular-nums transition-colors ${on ? "border-[#0061AF] bg-[#0061AF] text-white" : "border-[#C9CFD6] bg-white text-[#8A9099]"}`}>{i + 1}</span>
                                    <span className="flex flex-1 flex-col gap-1.5">
                                        <span className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                                            <span className={`text-xl font-medium transition-colors ${on ? "text-[#0061AF]" : "text-[#2E3033]"}`}>{s.name}</span>
                                            <span className="rounded-[4px] border border-[#D3DAE2] bg-[#F8FAFC] px-2 py-0.5 text-xs text-[#005192]">{s.out}</span>
                                        </span>
                                        <span className={`grid transition-[grid-template-rows] duration-500 ease-[cubic-bezier(.16,1,.3,1)] ${on ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}>
                                            <span className="overflow-hidden text-base font-light leading-[1.5] text-[#55595E]">{s.text}</span>
                                        </span>
                                    </span>
                                </button>
                            </li>
                        );
                    })}
                </ol>
            </div>
        </section>
    );
}

// ---------------------------------------------------------------------------
// Related services and FAQ content.
// ---------------------------------------------------------------------------

export const RELATED = [
    { name: "SAP Integration", text: "Interfaces in and out of SAP S/4HANA and SAP BTP.", href: "/services/sap/integration" },
    { name: "Enterprise Application Development", text: "Applications that carry processes across systems.", href: "/services/digital-engineering/enterprise-applications" },
    { name: "E-Invoicing Integration", text: "ERP connections to ZATCA and UAE e-invoicing.", href: "/services/e-invoicing/erp-integration" },
    { name: "Quality Engineering & Testing", text: "Integration and failure testing before go-live.", href: "/services/digital-engineering/quality-engineering" },
];

export const FAQ = [
    { q: "Do we need an integration platform, or can systems connect directly?", a: "It depends on how many systems and flows you have. A few simple connections can be direct; as the number grows, a platform makes monitoring, security and change much easier." },
    { q: "Can you integrate with SAP?", a: "Yes, using SAP's supported interfaces such as APIs, OData, IDocs and SAP Integration Suite, in line with clean-core principles." },
    { q: "How do you keep interfaces secure?", a: "Authentication such as OAuth 2.0 or certificates, secrets kept in a managed vault, encrypted transport and access agreed with your security team." },
    { q: "What happens when a system is down?", a: "Messages are retried automatically and kept safe in a queue. Anything that cannot be delivered raises an alert with the reason." },
    { q: "Can you take over interfaces someone else built?", a: "Yes. We start with an assessment of what exists, document it, then agree what to stabilise, rebuild or retire." },
    { q: "Who monitors the interfaces after go-live?", a: "Your team, us, or both. Alerts, dashboards and a runbook are part of the handover either way." },
];
