"use client";

import { useId, useState } from "react";
import useAutoCycle from "@/components/Services/Hub/useAutoCycle";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Check, ReceiptText, ShoppingCart, Users, Warehouse, X } from "lucide-react";
import { ExampleLabel, Heading, Lead, Photo, Tag, ease, section, shadow } from "@/components/Services/DigitalEngineering/Common";
import dataCentrePhoto from "@/assets/Services/MicrosoftMigration/why-migrate-band.webp";

// API Development & Integration (playbook section 50). One example runs down
// the page: web shop orders moving into SAP S/4HANA, the warehouse system and
// the e-invoicing platform.

// ---------------------------------------------------------------------------
// Business challenges: today's links around SAP S/4HANA. Four systems sit in
// the corners, each tied to the core by a fragile, dashed link with the
// problem it causes; the warehouse link breaks at 2 a.m. The links fade in one
// after another, the break last. Hovering a system or a problem on the right
// highlights its link.
// ---------------------------------------------------------------------------

const SYSTEMS = [
    { name: "Web shop", icon: ShoppingCart, via: "Nightly CSV file", x: -16, y: 16, problem: 0, tag: { x: 268, y: 92, w: 142 }, d: "M190 52 H318 V162", head: "318,170 313,160 323,160" },
    { name: "Warehouse system", icon: Warehouse, via: "Custom script", x: 570, y: 16, problem: 2, tag: { x: 492, y: 92, w: 136 }, d: "M442 170 V52 H562", head: "570,52 560,47 560,57", breaks: true },
    { name: "CRM", icon: Users, via: "Export, then re-keyed", x: -16, y: 312, problem: 1, tag: { x: 268, y: 296, w: 124 }, d: "M190 348 H318 V238", head: "318,230 313,240 323,240" },
    { name: "E-invoicing platform", icon: ReceiptText, via: "API, no alerts", x: 570, y: 312, problem: 3, tag: { x: 492, y: 296, w: 164 }, d: "M442 230 V348 H562", head: "570,348 560,343 560,353" },
];
const PROBLEMS = [
    ["Manual data transfer", "Files are exported, moved and imported by hand or by fragile schedules."],
    ["Duplicate records", "Re-keyed customers appear twice in SAP, with slightly different names."],
    ["Fragile connections", "Scripts written years ago break when either side changes."],
    ["Limited error visibility", "When something fails, nobody is told until a customer calls."],
];
// Left cards start at x -16 so their right edge still meets the links at 190.
const CARD = { w: 206, h: 72 };

// SAP logo mark (22 x 10.88 units), paired with the "S/4HANA" wordmark.
function SapMark({ gradientId, ...props }) {
    return (
        <g {...props}>
            <defs>
                <linearGradient id={gradientId} x1="11" y1="0" x2="11" y2="10.88" gradientUnits="userSpaceOnUse">
                    <stop offset="0" stopColor="#00AAEE" />
                    <stop offset="1" stopColor="#0061AF" />
                </linearGradient>
            </defs>
            <path fill={`url(#${gradientId})`} d="M22.01,0H0v10.88h11.12" />
            <path fill="#fff" d="M10.88,2.18v5.12l-1.88-5.12h-1.89l-1.6,4.25c-.19-1.06-1.3-1.45-2.17-1.74-.58-.19-1.21-.43-1.21-.77,0-.24.34-.49.97-.44.43.05.82.05,1.59.44l.78-1.31c-.73-.39-1.7-.58-2.47-.58-.92,0-1.69.29-2.18.78-.34.33-.48.77-.53,1.25,0,.68.24,1.16.77,1.55.44.29.97.48,1.46.63.62.19,1.11.39,1.11.72-.05.44-.53.54-.87.54-.58.05-1.07-.05-1.79-.49l-.68,1.31c.73.43,1.5.63,2.42.63.63,0,1.59-.2,2.13-.68l-.1.44h1.84l.34-.83c.72.2,1.54.25,2.27,0l.24.83h3.29v-1.94h.68c1.69,0,2.71-.82,2.71-2.27,0-1.65-.97-2.32-3.05-2.32H10.88ZM7.35,6.43l.68-2.17h.05l.67,2.17C8.27,6.58,7.79,6.58,7.35,6.43ZM12.72,5.32v-1.74h.48c.63,0,1.12.19,1.12.82,0,.68-.49.92-1.12.92H12.72Z" />
        </g>
    );
}

export function Challenges() {
    const STEP = 3200;
    const { active: hover, setActive: setHover, playing, bind } = useAutoCycle(PROBLEMS.length, STEP);
    const reduce = useReducedMotion();
    // Dashes on the active link flow toward the arrow head.
    const flow = (on) =>
        on && !reduce
            ? { animate: { strokeDashoffset: [0, -18] }, transition: { duration: 0.9, ease: "linear", repeat: Infinity } }
            : { animate: { strokeDashoffset: 0 }, transition: { duration: 0 } };
    const uid = useId().replace(/[^a-zA-Z0-9_-]/g, "");
    const fade = (delay) =>
        reduce
            ? {}
            : {
                initial: { opacity: 0 },
                whileInView: { opacity: 1 },
                viewport: { once: true, amount: 0.4 },
                transition: { duration: 0.38, ease: "easeOut", delay },
            };

    return (
        <section className={`${section} bg-white`}>
            <div className="flex flex-col gap-10 sm:gap-12">
                <div className="flex max-w-[760px] flex-col gap-3">
                    <Heading accent="Nobody Hears It Break">The Link That Fails at 2 a.m., When </Heading>
                    <Lead>Modern business platforms depend on secure and well-governed interfaces.</Lead>
                </div>

                <div {...bind} className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
                    <figure className={`flex flex-col gap-5 rounded-ui-lg border border-[#E2E6EC] bg-white p-4 sm:p-6 lg:col-span-8 ${shadow}`}>
                        <figcaption className="text-sm text-[#55595E]">Illustrative example: one night of web shop orders</figcaption>

                        {/* Tablet and desktop: hub and spokes */}
                        <svg viewBox="-18 0 796 400" className="mx-auto hidden h-auto w-full max-w-[860px] font-switzer sm:block" role="img" aria-label="Web shop, warehouse system, CRM and e-invoicing platform linked to SAP S/4HANA by files, scripts and manual exports. The warehouse link fails at 2 a.m.">
                            {SYSTEMS.map((s, i) => {
                                const on = hover === s.problem;
                                return (
                                    <motion.g key={s.name} {...fade(i * 0.14)}>
                                        <motion.path d={s.d} fill="none" stroke={on ? "#0061AF" : "#2A4361"} strokeWidth={on ? 2 : 1.5} strokeDasharray="5 4" strokeLinecap="round" strokeLinejoin="round" style={{ transition: "stroke 160ms, stroke-width 160ms" }} {...flow(on)} />
                                        <polygon points={s.head} fill={on ? "#0061AF" : "#2A4361"} style={{ transition: "fill 160ms" }} />
                                    </motion.g>
                                );
                            })}

                            {/* The warehouse link breaks */}
                            <motion.g {...fade(0.62)}>
                                <rect x="432" y="117" width="20" height="22" fill="#fff" />
                                <motion.g
                                    animate={hover === 2 && !reduce ? { opacity: [1, 0.3, 1] } : { opacity: 1 }}
                                    transition={hover === 2 && !reduce ? { duration: 1.1, ease: "easeInOut", repeat: Infinity } : { duration: 0.2 }}
                                >
                                    <path d="M436 122 L448 134 M448 122 L436 134" stroke="#1A3454" strokeWidth="1.75" strokeLinecap="round" />
                                    <text x="458" y="132" fontSize="12" fontWeight="600" fill="#1A3454">Fails at 2 a.m.</text>
                                </motion.g>
                            </motion.g>

                            {/* Problem tags on each link */}
                            {SYSTEMS.map((s) => {
                                const on = hover === s.problem;
                                return (
                                    <g key={`tag-${s.name}`}>
                                        <rect x={s.tag.x - s.tag.w / 2} y={s.tag.y - 12} width={s.tag.w} height="24" rx="4" fill="#F1F3F5" stroke={on ? "#2A4361" : "#C9D0D8"} style={{ transition: "stroke 160ms" }} />
                                        <text x={s.tag.x} y={s.tag.y + 4} textAnchor="middle" fontSize="12" fontWeight="500" fill="#1A3454">{PROBLEMS[s.problem][0]}</text>
                                    </g>
                                );
                            })}

                            {/* SAP S/4HANA core */}
                            <rect x="298" y="170" width="164" height="60" rx="8" fill="#fff" stroke="#0061AF" strokeWidth="1.5" />
                            <SapMark gradientId={`${uid}-sap`} transform="translate(326 191.3) scale(1.6)" />
                            <text x="368" y="205.5" fontSize="15" fontWeight="700" fill="#0061AF">S/4HANA</text>

                            {/* Systems */}
                            {SYSTEMS.map((s) => {
                                const on = hover === s.problem;
                                return (
                                    <g key={`card-${s.name}`} onMouseEnter={() => setHover(s.problem)} className="cursor-pointer">
                                        <rect x={s.x} y={s.y} width={CARD.w} height={CARD.h} rx="8" fill={on ? "#F1F3F5" : "#fff"} stroke={on ? "#0061AF" : "#E2E6EC"} strokeWidth={on ? 1.5 : 1} style={{ transition: "fill 180ms, stroke 180ms" }} />
                                        <rect x={s.x + 14} y={s.y + 20} width="32" height="32" rx="6" fill={on ? "#0061AF" : "#C9D0D8"} style={{ transition: "fill 180ms" }} />
                                        <s.icon x={s.x + 21} y={s.y + 27} size={18} strokeWidth={1.75} color={on ? "#fff" : "#1A3454"} aria-hidden style={{ transition: "color 180ms" }} />
                                        <text x={s.x + 58} y={s.y + 32} fontSize="15" fontWeight="500" fill="#2E3033">{s.name}</text>
                                        <text x={s.x + 58} y={s.y + 52} fontSize="12" fill="#55595E">{s.via}</text>
                                    </g>
                                );
                            })}
                        </svg>

                        {/* Phones: the core, then each system with its problem */}
                        <div className="flex flex-col gap-3 sm:hidden">
                            <div className="flex items-center justify-center gap-2 self-center rounded-[8px] border-[1.5px] border-[#0061AF] px-4 py-2">
                                <svg viewBox="0 0 22.01 10.88" aria-hidden className="h-4 w-auto">
                                    <SapMark gradientId={`${uid}-sap-m`} />
                                </svg>
                                <span aria-hidden className="text-sm font-bold text-[#0061AF]">S/4HANA</span>
                                <span className="sr-only">SAP S/4HANA</span>
                            </div>
                            <ul className="flex flex-col gap-3">
                                {SYSTEMS.map((s) => (
                                    <li key={s.name} onClick={() => setHover(s.problem)} className={`flex flex-col gap-2.5 rounded-[8px] border px-4 py-3.5 transition-colors duration-200 ${hover === s.problem ? "border-[#0061AF] bg-[#F1F3F5]" : "border-[#E2E6EC] bg-white"}`}>
                                        <div className="flex items-baseline justify-between gap-3">
                                            <span className="flex items-center gap-2.5 text-[15px] font-medium text-[#2E3033]">
                                                <span className={`flex size-7 shrink-0 items-center justify-center rounded-[6px] transition-colors duration-200 ${hover === s.problem ? "bg-[#0061AF] text-white" : "bg-[#C9D0D8] text-[#1A3454]"}`}>
                                                    <s.icon aria-hidden strokeWidth={1.75} className="size-4" />
                                                </span>
                                                {s.name}
                                            </span>
                                            <span className="text-right text-xs text-[#55595E]">{s.via}</span>
                                        </div>
                                        <div className="flex flex-wrap items-center gap-2">
                                            <span className="rounded-[4px] border border-[#C9D0D8] bg-[#F1F3F5] px-2 py-1 text-xs font-medium text-[#1A3454]">{PROBLEMS[s.problem][0]}</span>
                                            {s.breaks && (
                                                <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#1A3454]">
                                                    <X aria-hidden strokeWidth={2} className="size-3.5" />
                                                    Fails at 2 a.m.
                                                </span>
                                            )}
                                        </div>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </figure>

                    <ul className="flex flex-col border-t border-[#E2E7EC] lg:col-span-4">
                        {PROBLEMS.map(([t, d], i) => {
                            const on = hover === i;
                            return (
                                <li
                                    key={t}
                                    tabIndex={0}
                                    onMouseEnter={() => setHover(i)}
                                    onFocus={() => setHover(i)}
                                    className={`relative flex cursor-pointer flex-col gap-1 border-b border-[#E2E7EC] px-4 py-4 outline-none transition-colors duration-200 focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#0061AF] ${on ? "bg-[#F1F3F5]" : "hover:bg-[#F1F3F5]"}`}
                                >
                                    <span aria-hidden className={`absolute inset-y-0 left-0 w-[3px] transition-colors duration-200 ${on ? "bg-[#0061AF]" : "bg-transparent"}`} />
                                    <h3 className={`text-lg font-medium transition-colors ${on ? "text-[#0061AF]" : "text-[#2E3033]"}`}>{t}</h3>
                                    <p className="text-base font-light leading-[1.5] text-[#55595E]">{d}</p>
                                    {on && playing && (
                                        <motion.span
                                            key={`${i}-${playing}`}
                                            aria-hidden
                                            className="absolute bottom-[-1px] left-0 h-[2px] w-full origin-left bg-[#0061AF]"
                                            initial={{ scaleX: 0 }}
                                            animate={{ scaleX: 1 }}
                                            transition={{ duration: STEP / 1000, ease: "linear" }}
                                        />
                                    )}
                                </li>
                            );
                        })}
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

export function Mapping() {
    const [sel, setSel] = useState(1);
    return (
        <section id="mapping" className={`${section} scroll-mt-[68px] bg-[#F3F6F9]`}>
            <div className="flex flex-col gap-10 sm:gap-12">
                <div className="flex flex-col gap-3">
                    <Heading accent="Field by Field" className="max-w-[560px]">Interfaces Defined </Heading>
                    <Lead className="max-w-[767px]">We map systems and data flows, define interface requirements and plan patterns aligned to security and operations. Here is part of one interface specification.</Lead>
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
                                        <code className={`font-mono text-[13px] ${i === sel ? "text-[#0061AF]" : "text-[#005192]"}`}>{m.from}</code>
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
                        <Heading accent="You Can Trust at 2 a.m.">Integration Services </Heading>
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
    // Long enough for every event of a situation to play before moving on.
    const STEP = 5500;
    const { active: sel, setActive: setSel, playing, bind } = useAutoCycle(SCENARIOS.length, STEP);
    const s = SCENARIOS[sel];
    return (
        <section className={`${section} bg-[#F3F6F9]`}>
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-16">
                <div className="flex flex-col gap-6 lg:col-span-5">
                    <div className="flex flex-col gap-3">
                        <Heading accent="When Something Goes Wrong">Integration That Recovers </Heading>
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
                    <div {...bind} className={`overflow-hidden rounded-ui-lg border border-[#D3DAE2] bg-white ${shadow}`}>
                        <div role="tablist" aria-label="Situation" className="flex gap-1 overflow-x-auto border-b border-[#E2E7EC] bg-[#F8FAFC] p-2">
                            {SCENARIOS.map((x, i) => (
                                <button key={x.name} type="button" role="tab" aria-selected={i === sel} onClick={() => setSel(i)} onMouseEnter={() => setSel(i)} onFocus={() => setSel(i)} className={`relative min-h-10 cursor-pointer overflow-hidden whitespace-nowrap rounded-[6px] px-4 text-sm font-medium transition-colors ${i === sel ? "bg-[#00223D] text-white" : "text-[#2E3033] hover:bg-[#E4E7EB]"}`}>
                                    {x.name}
                                    {i === sel && playing && (
                                        <motion.span key={`${i}-${playing}`} aria-hidden className="absolute inset-x-0 bottom-0 h-[2px] origin-left bg-[#8BB0DA]" initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ duration: STEP / 1000, ease: "linear" }} />
                                    )}
                                </button>
                            ))}
                        </div>
                        <ol key={sel} className="flex min-h-[280px] flex-col gap-0 p-5">
                            {s.events.map(([t, e], i) => (
                                <motion.li key={e} initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.35, ease, delay: i * 0.25 }} className="grid grid-cols-[72px_1fr] gap-4 border-b border-[#EEF1F4] py-3 text-sm last:border-0">
                                    <span className="font-mono tabular-nums text-[#55595E]">{t}</span>
                                    <span className={/failed|not responding|down/i.test(e) ? "text-[#1A3454]" : "text-[#2E3033]"}>{e}</span>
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
