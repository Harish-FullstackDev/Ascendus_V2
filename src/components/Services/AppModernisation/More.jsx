"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, RotateCcw } from "lucide-react";
import { Heading, Lead, Photo, ease, section, shadow } from "@/components/Services/DigitalEngineering/Common";
import planningPhoto from "@/assets/Services/SapMigration/overview.webp";
import manufacturing from "@/assets/HomePage/Industries/manufacturing.webp";
import retail from "@/assets/HomePage/Industries/retail_consumer.webp";
import banking from "@/assets/HomePage/Industries/banking_financial_services.webp";
import government from "@/assets/HomePage/Industries/government_public_sector.webp";
import logistics from "@/assets/HomePage/Industries/transportation_logistics.webp";
import healthcare from "@/assets/HomePage/Industries/healthcare_life_sciences.webp";
import useAutoCycle from "@/components/Services/Hub/useAutoCycle";

// ---------------------------------------------------------------------------
// Technologies and platforms: from the stack the application runs on today to
// the one it moves to. The hosting switch changes the target column.
// ---------------------------------------------------------------------------

const HOSTS = ["Azure", "AWS", "Your data centre"];
const STACK = [
    { layer: "Code", from: "VB.NET on .NET Framework 3.5", to: ["C# on .NET 8", "C# on .NET 8", "C# on .NET 8"] },
    { layer: "Screens", from: "Windows Forms on fixed terminals", to: ["Web app on scanners and desktops", "Web app on scanners and desktops", "Web app on scanners and desktops"] },
    { layer: "Database", from: "SQL Server 2008", to: ["Azure SQL Database", "Amazon RDS for SQL Server", "SQL Server 2022"] },
    { layer: "Hosting", from: "Windows Server 2008", to: ["Azure App Service", "Amazon ECS containers", "Containers on your servers"] },
    { layer: "Integration", from: "Nightly file to SAP", to: ["APIs and events", "APIs and events", "APIs and events"] },
    { layer: "Releases", from: "Files copied by hand", to: ["Automated pipeline", "Automated pipeline", "Automated pipeline"] },
    { layer: "Testing", from: "Manual only", to: ["Automated regression pack", "Automated regression pack", "Automated regression pack"] },
];

export function Stack() {
    const { active: h, setActive: setH, bind } = useAutoCycle(HOSTS.length, 4000);
    return (
        <section {...bind} className={`${section} bg-white`}>
            <div className="flex flex-col gap-10 sm:gap-12">
                <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between lg:gap-16">
                    <div className="flex max-w-[680px] flex-col gap-3">
                        <Heading accent="to Supported Technology">From End-of-Life </Heading>
                        <Lead>Cloud readiness is assessed per component. Choose where it should run and see the target stack change.</Lead>
                    </div>
                    <div role="group" aria-label="Hosting" className="inline-flex w-fit rounded-ui-sm border border-[#C9CFD6] bg-white p-1">
                        {HOSTS.map((x, i) => (
                            <button key={x} type="button" aria-pressed={i === h} onClick={() => setH(i)} onMouseEnter={() => setH(i)} onFocus={() => setH(i)} className={`min-h-10 rounded-[6px] px-4 text-sm font-medium transition-colors ${i === h ? "bg-[#00223D] text-white" : "cursor-pointer text-[#55595E] hover:bg-[#F1F3F5] hover:text-[#00223D]"}`}>{x}</button>
                        ))}
                    </div>
                </div>
                <div className={`overflow-hidden rounded-ui-lg border border-[#D3DAE2] bg-white ${shadow}`}>
                    <div className="hidden grid-cols-[160px_1fr_48px_1fr] gap-4 border-b border-[#E2E7EC] bg-[#F8FAFC] px-5 py-3 text-sm text-[#55595E] md:grid">
                        <span />
                        <span>Example: today</span>
                        <span />
                        <span>After modernisation</span>
                    </div>
                    <ul>
                        {STACK.map((r) => (
                            <li key={r.layer} className="grid grid-cols-1 gap-1 border-b border-[#EEF1F4] px-5 py-4 last:border-0 md:grid-cols-[160px_1fr_48px_1fr] md:items-center md:gap-4">
                                <span className="text-sm font-medium text-[#2E3033]">{r.layer}</span>
                                <span className="text-base text-[#1A3454]">{r.from}</span>
                                <ArrowRight aria-hidden className="hidden size-5 text-[#5189C5] md:block" />
                                <AnimatePresence mode="wait" initial={false}>
                                    <motion.span key={`${r.layer}-${r.to[h]}`} initial={{ opacity: 0, x: -6 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.25, ease }} className="text-base font-medium text-[#0061AF]">
                                        <span className="text-[#8A9099] md:hidden">To: </span>{r.to[h]}
                                    </motion.span>
                                </AnimatePresence>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
        </section>
    );
}

// ---------------------------------------------------------------------------
// Industry applications: the legacy application each industry most often
// carries, and what modernising it brings.
// ---------------------------------------------------------------------------

const INDUSTRIES = [
    { name: "Manufacturing", photo: manufacturing, alt: "A worker on a factory floor", legacy: "Shop-floor tracking on old terminals", now: "Web screens at every station, live data to SAP" },
    { name: "Retail", photo: retail, alt: "A retail store interior", legacy: "Store back-office tools installed per branch", now: "One central application, updated once for all stores" },
    { name: "Banking", photo: banking, alt: "A banking district at dusk", legacy: "Core-adjacent tools on unsupported platforms", now: "Supported technology that passes audit" },
    { name: "Government", photo: government, alt: "A government building", legacy: "Case systems only one team can change", now: "APIs that other departments can use" },
    { name: "Logistics", photo: logistics, alt: "A container port with a truck", legacy: "Depot systems that sync overnight", now: "Shipment status as it happens" },
    { name: "Healthcare", photo: healthcare, alt: "A clinician in a laboratory", legacy: "Departmental databases with shared logins", now: "Proper sign-in and an audit trail" },
];

// Props (all optional; defaults are this page's content, other service pages
// pass their own): `items` ({ name, photo, alt, legacy, now }), `labels`
// ({ before, after }), `title` ({ text, accent }), `lead`, `bg`.
const INDUSTRIES_TITLE = { text: "The Legacy Applications ", accent: "We See Most Often" };
const INDUSTRIES_LEAD = "Every industry has its own version of the application nobody wants to touch, and its own reason to modernise it.";
const INDUSTRIES_LABELS = { before: "Legacy", after: "After" };

export function Industries({ items = INDUSTRIES, labels = INDUSTRIES_LABELS, title = INDUSTRIES_TITLE, lead = INDUSTRIES_LEAD, bg = "bg-[#F3F6F9]" }) {
    return (
        <section className={`${section} ${bg}`}>
            <div className="flex flex-col gap-10">
                <div className="flex flex-col gap-3">
                    <Heading accent={title.accent} className="max-w-[560px]">{title.text}</Heading>
                    <Lead className="max-w-[767px]">{lead}</Lead>
                </div>
                <ul className="grid grid-cols-1 gap-4 md:grid-cols-2">
                    {items.map((x) => (
                        <li key={x.name} className="group grid grid-cols-[38%_1fr] overflow-hidden rounded-ui-lg border border-[#D3DAE2] bg-white">
                            <div className="relative min-h-[170px] bg-[#565656]">
                                <Image src={x.photo} alt={x.alt} fill sizes="(min-width: 768px) 20vw, 40vw" className="object-cover transition-transform duration-700 group-hover:scale-[1.03]" />
                            </div>
                            <div className="flex flex-col justify-center gap-2 p-5">
                                <h3 className="text-lg font-medium text-[#2E3033]">{x.name}</h3>
                                <p className="text-sm text-[#1A3454]"><span className="text-[#55595E]">{labels.before}: </span>{x.legacy}</p>
                                <p className="text-sm text-[#0061AF]"><span className="text-[#55595E]">{labels.after}: </span>{x.now}</p>
                            </div>
                        </li>
                    ))}
                </ul>
            </div>
        </section>
    );
}

// ---------------------------------------------------------------------------
// Delivery methodology: six stages under one unbroken line, because the
// business runs throughout. Rollback stays ready until the old system is gone.
// ---------------------------------------------------------------------------

const STAGES = [
    { name: "Assess", text: "Code, dependencies, criticality and risk, module by module.", rollback: false },
    { name: "Plan the roadmap", text: "Phases ordered by risk and value, agreed with the business.", rollback: false },
    { name: "Modernise in slices", text: "One module at a time behind the API layer, tested against the regression pack.", rollback: true },
    { name: "Run in parallel", text: "Old and new side by side on real work until the results match.", rollback: true },
    { name: "Cut over", text: "Rehearsed, timed for a quiet period, with the way back ready.", rollback: true },
    { name: "Decommission", text: "The old application archived and switched off once nothing depends on it.", rollback: false },
];

export function Continuity() {
    const [sel, setSel] = useState(2);
    return (
        <section className={`${section} bg-white`}>
            <div className="flex flex-col gap-10 sm:gap-12">
                <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-16">
                    <div className="flex flex-col justify-center gap-3 lg:col-span-5">
                        <Heading accent="from the First Day to the Last">Continuity, </Heading>
                        <Lead>Every stage is planned so the business keeps working, and so any change can be undone until the old system is retired.</Lead>
                    </div>
                    <Photo src={planningPhoto} alt="A planning session with documents and charts on a table" className="aspect-[16/9] lg:col-span-7 lg:aspect-[21/9]" />
                </div>
                <div className="overflow-x-auto pb-2">
                    <div className="flex min-w-[800px] flex-col gap-3">
                        <div className="flex items-center gap-4 py-2 text-sm font-medium text-[#1A3454]">
                            <span aria-hidden className="h-px flex-1 bg-[#8BB0DA]" />
                            Business running normally throughout
                            <span aria-hidden className="h-px flex-1 bg-[#8BB0DA]" />
                        </div>
                        <div className="grid grid-cols-6 gap-3">
                            {STAGES.map((s, i) => (
                                <button key={s.name} type="button" onClick={() => setSel(i)} onMouseEnter={() => setSel(i)} aria-pressed={i === sel} className={`flex min-h-[120px] flex-col gap-2 rounded-[8px] border p-4 text-left transition-colors ${i === sel ? "border-[#004174] bg-[#004174] text-white" : "border-[#D3DAE2] bg-white text-[#2E3033] hover:border-[#5189C5]"}`}>
                                    <span className={`text-sm tabular-nums ${i === sel ? "text-white/70" : "text-[#8A9099]"}`}>Stage {i + 1}</span>
                                    <span className="text-base font-medium leading-snug">{s.name}</span>
                                    {s.rollback && <span className={`mt-auto flex items-center gap-1.5 text-xs ${i === sel ? "text-white/80" : "text-[#005192]"}`}><RotateCcw aria-hidden className="size-3.5" /> Rollback ready</span>}
                                </button>
                            ))}
                        </div>
                    </div>
                </div>
                <AnimatePresence mode="wait" initial={false}>
                    <motion.p key={sel} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.25, ease }} className="max-w-[820px] text-lg leading-[1.6] text-[#2E3033]">
                        <span className="font-medium">{STAGES[sel].name}. </span>
                        <span className="font-light text-[#55595E]">{STAGES[sel].text}</span>
                    </motion.p>
                </AnimatePresence>
            </div>
        </section>
    );
}

// ---------------------------------------------------------------------------
// Related services and FAQ content.
// ---------------------------------------------------------------------------

export const RELATED = [
    { name: "API Development & Integration", text: "Expose legacy functions as APIs and retire fragile files.", href: "/services/digital-engineering/api-integration" },
    { name: "Cloud Migration & Management", text: "Move modernised applications to the cloud and run them.", href: "/services/microsoft/cloud-migration" },
    { name: "Quality Engineering & Testing", text: "Regression packs built before anything changes.", href: "/services/digital-engineering/quality-engineering" },
    { name: "Custom Software Development", text: "Rebuild what cannot be saved, around the same process.", href: "/services/digital-engineering/custom-software" },
];

export const FAQ = [
    { q: "Should we rewrite the application or modernise it in place?", a: "Rarely all of one. We assess each module: some are kept, some refactored, some rebuilt or replaced, and some retired. The roadmap follows from that." },
    { q: "Will the business have to stop during the change?", a: "No. Modernisation is phased, new and old run side by side where needed, and cutovers are rehearsed and timed for quiet periods." },
    { q: "What if the original developers have left?", a: "That is common. The assessment reads the code, database and running system directly and documents what it finds." },
    { q: "Does modernisation mean moving to the cloud?", a: "Not necessarily. Cloud readiness is assessed per component; the application can also be modernised on your own infrastructure." },
    { q: "How long does an assessment take?", a: "It depends on the size of the application and how many systems it connects to. We agree the scope and timeline before starting." },
    { q: "What does it cost to keep the legacy application instead?", a: "The assessment sets out the running cost and risk of staying as you are, so modernising and not modernising can be compared fairly." },
];
