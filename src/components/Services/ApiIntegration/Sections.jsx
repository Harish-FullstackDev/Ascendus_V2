"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { AlertTriangle, ArrowRight, Bell, Check, Play, RotateCcw } from "lucide-react";
import { ExampleLabel, Heading, Lead, Photo, Tag, ease, section, shadow } from "@/components/Services/DigitalEngineering/Common";
import dataCentrePhoto from "@/assets/Services/MicrosoftMigration/why-migrate-band.webp";

// API Development & Integration (playbook section 50). One example runs down
// the page: web shop orders moving into SAP S/4HANA, the warehouse system and
// the e-invoicing platform.

// ---------------------------------------------------------------------------
// Business challenges: tonight's batch. Today the links are a CSV file, a
// manual export and a custom script, and a failure goes unnoticed until
// customers call. With an integration layer the same failure raises an alert
// and recovers. The visitor runs the night both ways.
// ---------------------------------------------------------------------------

const NODES = [
    { id: "shop", label: "Web shop", x: 30, y: 30 },
    { id: "crm", label: "CRM", x: 30, y: 278 },
    { id: "sap", label: "SAP S/4HANA", x: 305, y: 154 },
    { id: "wh", label: "Warehouse system", x: 580, y: 30 },
    { id: "einv", label: "E-invoicing platform", x: 580, y: 278 },
];
const LINKS = [
    { from: "Web shop", to: "SAP", d: "M180 56 H240 V172 H305", today: "Nightly CSV file", after: "API", problem: 0 },
    { from: "CRM", to: "SAP", d: "M180 304 H240 V198 H305", today: "Export, then re-keyed", after: "API", problem: 1 },
    { from: "SAP", to: "Warehouse", d: "M455 172 H520 V56 H580", today: "Custom script", after: "Event", problem: 2 },
    { from: "SAP", to: "E-invoicing", d: "M455 198 H520 V304 H580", today: "API, no alerts", after: "API", problem: 3 },
];
const PROBLEMS = [
    ["Manual data transfer", "Files are exported, moved and imported by hand or by fragile schedules."],
    ["Duplicate records", "Re-keyed customers appear twice in SAP, with slightly different names."],
    ["Fragile connections", "Scripts written years ago break when either side changes."],
    ["Limited error visibility", "When something fails, nobody is told until a customer calls."],
];

export function Challenges() {
    const [layer, setLayer] = useState(false);
    const [run, setRun] = useState("idle"); // idle | running | done
    const [hover, setHover] = useState(-1);
    const timer = useRef(null);
    useEffect(() => () => clearTimeout(timer.current), []);

    const start = () => {
        clearTimeout(timer.current);
        setRun("running");
        timer.current = setTimeout(() => setRun("done"), 2200);
    };
    const switchTo = (v) => {
        setLayer(v);
        setRun("idle");
    };

    const failed = run !== "idle";
    const outcome = layer
        ? { tone: "green", head: "Alert at 02:16, delivered at 02:20", text: "The file link failed at 02:14. The integration layer retried twice, delivered all 37 orders and logged it. Nobody had to act." }
        : { tone: "amber", head: "37 orders missing, found at 09:30", text: "The nightly file failed at 02:14 and nothing raised an alarm. The warehouse never saw the orders; customers called in the morning." };

    return (
        <section className={`${section} bg-white`}>
            <div className="flex flex-col gap-10 sm:gap-12">
                <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between lg:gap-16">
                    <div className="flex max-w-[700px] flex-col gap-3">
                        <Heading accent="nobody hears it break">The link that fails at 2 a.m., when </Heading>
                        <Lead>Modern business platforms depend on secure and well-governed interfaces. Run tonight&apos;s batch on today&apos;s links, then with an integration layer.</Lead>
                    </div>
                    <div role="group" aria-label="Links" className="inline-flex w-fit rounded-ui-sm border border-[#C9CFD6] bg-white p-1">
                        {[[false, "Today's links"], [true, "Integration layer"]].map(([v, l]) => (
                            <button key={l} type="button" aria-pressed={layer === v} onClick={() => switchTo(v)} className={`min-h-10 rounded-[6px] px-4 text-sm font-medium transition-colors sm:text-base ${layer === v ? "bg-[#00223D] text-white" : "text-[#55595E] hover:text-[#2E3033]"}`}>{l}</button>
                        ))}
                    </div>
                </div>

                <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
                    <div className="flex flex-col gap-4 lg:col-span-8">
                        <div className="flex flex-wrap items-center justify-between gap-3">
                            <ExampleLabel>Example: one night of web shop orders</ExampleLabel>
                            <button type="button" onClick={start} disabled={run === "running"} className="inline-flex min-h-11 items-center gap-2 rounded-ui-sm bg-[#0061AF] px-5 text-sm font-medium text-white transition-[background-color,transform] hover:-translate-y-0.5 hover:bg-[#004174] active:scale-[0.98] disabled:opacity-60">
                                {run === "idle" ? <Play aria-hidden className="size-4" /> : <RotateCcw aria-hidden className="size-4" />}
                                {run === "idle" ? "Run tonight's batch" : "Run it again"}
                            </button>
                        </div>
                        <div className={`rounded-ui-lg border border-[#D3DAE2] bg-white p-4 sm:p-6 ${shadow}`}>
                            <svg viewBox="0 0 760 360" className="hidden h-auto w-full font-switzer sm:block" role="img" aria-label={layer ? "Systems connected through an integration layer" : "Systems connected by files, scripts and manual exports"}>
                                {layer && (
                                    <g>
                                        <rect x="225" y="120" width="310" height="120" rx="10" fill="#F3F7FB" stroke="#2D8EC5" strokeDasharray="6 5" />
                                        <text x="380" y="110" textAnchor="middle" fontSize="12" fill="#0061AF">Integration layer: validation, retries, monitoring</text>
                                    </g>
                                )}
                                {LINKS.map((l, i) => {
                                    const isFail = i === 0 && failed;
                                    const color = isFail ? (layer && run === "done" ? "#1C7A4A" : "#B26A00") : layer ? "#2D8EC5" : hover === l.problem ? "#B26A00" : "#A4A9B0";
                                    return (
                                        <g key={l.d}>
                                            <path id={`link-${i}`} d={l.d} fill="none" stroke={color} strokeWidth={isFail || hover === l.problem ? 2.5 : 1.75} strokeDasharray={layer || isFail ? "0" : "5 5"} style={{ transition: "stroke 400ms" }} />
                                            <text x={i < 2 ? 194 : 466} y={i === 0 ? 46 : i === 1 ? 324 : i === 2 ? 46 : 324} fontSize="12" fill={layer ? "#0061AF" : "#55595E"}>{layer ? l.after : l.today}</text>
                                            {run === "running" && (
                                                <circle r="5" fill={i === 0 ? "#B26A00" : "#0061AF"}>
                                                    <animateMotion dur="1.4s" repeatCount="indefinite" path={l.d} />
                                                </circle>
                                            )}
                                        </g>
                                    );
                                })}
                                {NODES.map((n) => (
                                    <g key={n.id}>
                                        <rect x={n.x} y={n.y} width="150" height="52" rx="6" fill={n.id === "sap" ? "#004174" : "#FFFFFF"} stroke={n.id === "sap" ? "#004174" : "#C9CFD6"} />
                                        <text x={n.x + 75} y={n.y + 31} textAnchor="middle" fontSize="14" fontWeight="500" fill={n.id === "sap" ? "#FFFFFF" : "#2E3033"}>{n.label}</text>
                                    </g>
                                ))}
                                {failed && (
                                    <g transform="translate(222 96)">
                                        <rect x="-60" y="-16" width="120" height="26" rx="4" fill={layer && run === "done" ? "#E7F4EC" : "#FDF3E3"} stroke={layer && run === "done" ? "#BFDCCB" : "#E8D3B5"} />
                                        <text x="0" y="1" textAnchor="middle" fontSize="11" fill={layer && run === "done" ? "#1C7A4A" : "#8A5300"}>{layer && run === "done" ? "Retried, delivered" : "Failed at 02:14"}</text>
                                    </g>
                                )}
                            </svg>
                            {/* Phones: the same links as a list */}
                            <ul className="flex flex-col sm:hidden">
                                {LINKS.map((l, i) => {
                                    const isFail = i === 0 && failed;
                                    return (
                                        <li key={l.d} className="flex items-center justify-between gap-3 border-b border-[#EEF1F4] py-3 text-sm last:border-0">
                                            <span className="font-medium text-[#2E3033]">{l.from} → {l.to}</span>
                                            <span className={isFail ? (layer && run === "done" ? "text-[#1C7A4A]" : "text-[#8A5300]") : layer ? "text-[#0061AF]" : "text-[#55595E]"}>
                                                {isFail ? (layer && run === "done" ? "Retried, delivered" : "Failed at 02:14") : layer ? l.after : l.today}
                                            </span>
                                        </li>
                                    );
                                })}
                            </ul>
                        </div>
                        <div aria-live="polite" className="min-h-[92px]">
                            <AnimatePresence mode="wait" initial={false}>
                                {run === "done" && (
                                    <motion.div key={String(layer)} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.3, ease }} className={`flex gap-3 rounded-ui-md border p-4 ${outcome.tone === "green" ? "border-[#BFDCCB] bg-[#F3FAF5]" : "border-[#E8D3B5] bg-[#FDF8F1]"}`}>
                                        {outcome.tone === "green" ? <Bell aria-hidden className="mt-0.5 size-5 shrink-0 text-[#1C7A4A]" /> : <AlertTriangle aria-hidden className="mt-0.5 size-5 shrink-0 text-[#B26A00]" />}
                                        <div>
                                            <p className="font-medium text-[#2E3033]">{outcome.head}</p>
                                            <p className="mt-1 text-sm leading-[1.5] text-[#55595E]">{outcome.text}</p>
                                        </div>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </div>
                    </div>
                    <ul className="flex flex-col border-t border-[#E2E7EC] lg:col-span-4">
                        {PROBLEMS.map(([t, d], i) => (
                            <li key={t} onMouseEnter={() => setHover(i)} onMouseLeave={() => setHover(-1)} className="flex flex-col gap-1 border-b border-[#E2E7EC] py-4">
                                <h3 className={`text-lg font-medium transition-colors ${hover === i ? "text-[#8A5300]" : "text-[#2E3033]"}`}>{t}</h3>
                                <p className="text-base font-light leading-[1.5] text-[#55595E]">{d}</p>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
        </section>
    );
}

// ---------------------------------------------------------------------------
// Solution and capabilities: interface requirements, field by field. The
// mapping from a web shop order to an SAP sales order, with the rule for each
// field; picking a row explains why the rule exists.
// ---------------------------------------------------------------------------

const MAP = [
    { from: "order_id", to: "Customer reference", rule: "Copied", why: "Lets anyone trace an SAP order back to the web shop." },
    { from: "customer.email", to: "Sold-to party", rule: "Look up, create only if new", why: "This is the rule that stops duplicate customers appearing in SAP." },
    { from: "customer.country", to: "Country key", rule: "\"Saudi Arabia\" to \"SA\"", why: "SAP expects ISO codes; free text would fail validation." },
    { from: "items[].sku", to: "Material", rule: "Mapping table", why: "Web shop codes and SAP material numbers differ; one table owned by the business keeps them aligned." },
    { from: "items[].qty", to: "Order quantity", rule: "Copied, unit EA", why: "Units are set explicitly so cartons are never read as pieces." },
    { from: "total_incl_vat", to: "Net value and tax", rule: "Split, 15% VAT", why: "SAP and the e-invoicing platform need net and tax separately." },
];
const CAPS = ["API design", "System integration", "Mapping", "Authentication", "Error handling", "Testing", "Monitoring"];

export function Mapping() {
    const [sel, setSel] = useState(1);
    return (
        <section id="mapping" className={`${section} scroll-mt-[68px] bg-[#F3F6F9]`}>
            <div className="flex flex-col gap-10 sm:gap-12">
                <div className="flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between lg:gap-16">
                    <Heading accent="field by field" className="max-w-[560px]">Interfaces defined </Heading>
                    <Lead className="max-w-[540px]">We map systems and data flows, define interface requirements and plan patterns aligned to security and operations. Here is part of one interface specification.</Lead>
                </div>

                <div className={`grid grid-cols-1 gap-8 rounded-ui-lg border border-[#D3DAE2] bg-white p-5 sm:p-8 lg:grid-cols-12 lg:gap-10 ${shadow}`}>
                    <div className="flex flex-col gap-3 lg:col-span-8">
                        <ExampleLabel>Example: web shop order to SAP sales order</ExampleLabel>
                        <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-x-3 border-b border-[#E2E7EC] pb-2 text-sm text-[#55595E]">
                            <span>Web shop</span><span className="w-10" /><span>SAP S/4HANA</span>
                        </div>
                        <ul className="flex flex-col">
                            {MAP.map((m, i) => (
                                <li key={m.from}>
                                    <button type="button" onClick={() => setSel(i)} onMouseEnter={() => setSel(i)} aria-pressed={i === sel} className={`grid w-full grid-cols-[1fr_auto_1fr] items-center gap-x-3 rounded-[6px] px-2 py-3 text-left transition-colors ${i === sel ? "bg-[#F3F7FB]" : "hover:bg-[#F8FAFC]"}`}>
                                        <code className={`font-mono text-[13px] ${i === sel ? "text-[#0061AF]" : "text-[#1C5F85]"}`}>{m.from}</code>
                                        <span className="flex w-10 items-center justify-center"><ArrowRight aria-hidden className={`size-4 transition-colors ${i === sel ? "text-[#0061AF]" : "text-[#A4A9B0]"}`} /></span>
                                        <span className="flex flex-col gap-0.5">
                                            <span className="text-sm font-medium text-[#2E3033]">{m.to}</span>
                                            <span className="text-xs text-[#55595E]">{m.rule}</span>
                                        </span>
                                    </button>
                                </li>
                            ))}
                        </ul>
                    </div>
                    <div aria-live="polite" className="flex flex-col gap-4 rounded-ui-md bg-[#F8FAFC] p-5 lg:col-span-4">
                        <AnimatePresence mode="wait" initial={false}>
                            <motion.div key={sel} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.25, ease }} className="flex flex-col gap-3">
                                <p className="text-sm text-[#55595E]">Rule</p>
                                <p className="text-xl font-medium text-[#2E3033]">{MAP[sel].rule}</p>
                                <p className="text-sm text-[#55595E]">Why</p>
                                <p className="text-base leading-[1.5] text-[#2E3033]">{MAP[sel].why}</p>
                            </motion.div>
                        </AnimatePresence>
                        <p className="mt-auto border-t border-[#E2E7EC] pt-4 text-sm text-[#55595E]">Every field, owner and rule is agreed with the business before anything is built.</p>
                    </div>
                </div>

                <div className="flex flex-col gap-3">
                    <p className="text-sm text-[#55595E]">What we cover</p>
                    <ul className="flex flex-wrap gap-2">
                        {CAPS.map((c) => <li key={c} className="rounded-ui-sm border border-[#C9CFD6] bg-white px-4 py-2 text-base font-medium text-[#2E3033]">{c}</li>)}
                    </ul>
                </div>
            </div>
        </section>
    );
}

// ---------------------------------------------------------------------------
// Detailed service offerings beside a photograph from the data centre.
// ---------------------------------------------------------------------------

const OFFERINGS = [
    { name: "Integration assessment", text: "Every interface you run today, how it works, who owns it and where it is fragile." },
    { name: "API design and development", text: "Documented, versioned APIs that other teams and partners can rely on." },
    { name: "SAP and ERP integration", text: "Connections in and out of SAP and other ERPs using their supported interfaces." },
    { name: "Authentication and security", text: "OAuth, certificates and secrets management agreed with your security team." },
    { name: "Error handling and monitoring", text: "Retries, error queues, alerts and dashboards, so failures are seen and fixed." },
    { name: "Integration support", text: "Ongoing monitoring and changes as connected systems are upgraded or replaced." },
];

export function Offerings() {
    return (
        <section className={`${section} bg-white`}>
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-16">
                <ul className="flex flex-col border-t border-[#C9CFD6] lg:order-2 lg:col-span-7">
                    {OFFERINGS.map((o) => (
                        <li key={o.name} className="group grid grid-cols-1 gap-1 border-b border-[#C9CFD6] py-5 sm:grid-cols-[260px_1fr] sm:gap-8">
                            <h3 className="text-lg font-medium text-[#2E3033] transition-colors group-hover:text-[#0061AF]">{o.name}</h3>
                            <p className="text-base font-light leading-[1.5] text-[#55595E]">{o.text}</p>
                        </li>
                    ))}
                </ul>
                <div className="flex flex-col gap-6 lg:order-1 lg:col-span-5">
                    <div className="flex flex-col gap-3">
                        <Heading accent="you can trust at 2 a.m.">Integration services </Heading>
                        <Lead>From one troublesome interface to the integration layer for your whole landscape.</Lead>
                    </div>
                    <Photo src={dataCentrePhoto} alt="An engineer checking systems on a laptop in a data centre" className="aspect-[4/3]" />
                </div>
            </div>
        </section>
    );
}

// ---------------------------------------------------------------------------
// Benefits and outcomes: what happens to one message in three situations.
// Events appear one after another; nothing is lost in any of them.
// ---------------------------------------------------------------------------

const SCENARIOS = [
    {
        name: "Everything works",
        events: [["10:02:01", "Order 4471 received from the web shop"], ["10:02:01", "Validated against the interface rules"], ["10:02:02", "Sales order created in SAP"], ["10:02:02", "Confirmation sent back to the web shop"]],
        end: { tone: "green", text: "Delivered in one second." },
    },
    {
        name: "SAP is unavailable",
        events: [["02:14", "Order 4472 received"], ["02:14", "SAP not responding: retry in 1 minute"], ["02:15", "Still down: retry in 5 minutes"], ["02:20", "SAP back: sales order created"]],
        end: { tone: "green", text: "Delivered automatically. Logged; nobody had to act." },
    },
    {
        name: "The data is wrong",
        events: [["11:30", "Order 4473 received"], ["11:30", "Validation failed: unknown product code CEM-50X"], ["11:30", "Parked in the error queue, nothing lost"], ["11:31", "Order desk alerted with the reason"], ["11:48", "Code corrected and resubmitted: posted to SAP"]],
        end: { tone: "amber", text: "One person fixed it in minutes, with the reason in front of them." },
    },
];
const OUTCOMES = ["Data entered once, in one place", "No duplicate customers or orders", "Failures seen in minutes, not days", "Changes to one system without breaking the others"];

export function Resilience() {
    const [sel, setSel] = useState(1);
    const s = SCENARIOS[sel];
    return (
        <section className={`${section} bg-[#F3F6F9]`}>
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-16">
                <div className="flex flex-col gap-6 lg:col-span-5">
                    <div className="flex flex-col gap-3">
                        <Heading accent="when something goes wrong">Integration that recovers </Heading>
                        <Lead>Error handling and monitoring are what make interfaces reliable. The outcome is data the business can trust.</Lead>
                    </div>
                    <ul className="flex flex-col gap-3">
                        {OUTCOMES.map((t) => (
                            <li key={t} className="flex items-start gap-3 text-base text-[#2E3033] sm:text-lg"><Check aria-hidden className="mt-1 size-5 shrink-0 text-[#0061AF]" strokeWidth={2.25} />{t}</li>
                        ))}
                    </ul>
                </div>
                <div className="flex flex-col gap-3 lg:col-span-7">
                    <ExampleLabel>Example: one order message, three situations</ExampleLabel>
                    <div className={`overflow-hidden rounded-ui-lg border border-[#D3DAE2] bg-white ${shadow}`}>
                        <div role="tablist" aria-label="Situation" className="flex gap-1 overflow-x-auto border-b border-[#E2E7EC] bg-[#F8FAFC] p-2">
                            {SCENARIOS.map((x, i) => (
                                <button key={x.name} type="button" role="tab" aria-selected={i === sel} onClick={() => setSel(i)} className={`min-h-10 whitespace-nowrap rounded-[6px] px-4 text-sm font-medium transition-colors ${i === sel ? "bg-[#00223D] text-white" : "text-[#2E3033] hover:bg-[#EEF1F4]"}`}>{x.name}</button>
                            ))}
                        </div>
                        <ol key={sel} className="flex min-h-[280px] flex-col gap-0 p-5">
                            {s.events.map(([t, e], i) => (
                                <motion.li key={e} initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.35, ease, delay: i * 0.25 }} className="grid grid-cols-[72px_1fr] gap-4 border-b border-[#EEF1F4] py-3 text-sm last:border-0">
                                    <span className="font-mono tabular-nums text-[#55595E]">{t}</span>
                                    <span className={/failed|not responding|down/i.test(e) ? "text-[#8A5300]" : "text-[#2E3033]"}>{e}</span>
                                </motion.li>
                            ))}
                        </ol>
                        <motion.div key={`end-${sel}`} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: s.events.length * 0.25 + 0.1 }} className="flex items-center gap-3 border-t border-[#E2E7EC] bg-[#F8FAFC] px-5 py-3">
                            <Tag tone={s.end.tone}>{s.end.tone === "green" ? "Delivered" : "Fixed"}</Tag>
                            <span className="text-sm text-[#2E3033]">{s.end.text}</span>
                        </motion.div>
                    </div>
                </div>
            </div>
        </section>
    );
}
