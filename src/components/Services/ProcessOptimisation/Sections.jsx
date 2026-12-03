"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, CircleAlert, CircleHelp, ClipboardList, Hourglass, RefreshCw } from "lucide-react";
import { ExampleLabel, Heading, Lead, Tag, ease, section, shadow } from "@/components/Services/DigitalEngineering/Common";
import { ACTIVITIES, BPMN, CAUSES, FRICTION, KPI, LANES, PLATFORMS, TARGET, TODAY } from "./More";

// Business Process Optimisation (playbook section 55). One illustrative
// example runs down the page: a supplier invoice at a distributor, from the
// lanes it crosses today, to why it stalls, to the redesigned process and
// the measures that keep it there.

// Same props on server and client; reduced motion snaps to the end state.
function useReveal() {
    const reduce = useReducedMotion();
    return (from, to, duration, delay = 0) => ({
        initial: from,
        whileInView: to,
        viewport: { once: true, amount: 0.2 },
        transition: reduce ? { duration: 0 } : { duration, ease, delay },
    });
}

function Header({ title, accent, lead }) {
    return (
        <div className="flex flex-col gap-3">
            <Heading accent={accent} className="max-w-[720px]">{title}</Heading>
            <Lead className="max-w-[767px]">{lead}</Lead>
        </div>
    );
}

const card = `rounded-ui-lg border border-[#E2E6EC] bg-white p-6 sm:p-8 ${shadow}`;

// ---------------------------------------------------------------------------
// 3. Business challenges: the invoice across four department lanes, with the
// four playbook problems beside it.
// ---------------------------------------------------------------------------

const FRICTION_ICONS = { approvals: RefreshCw, entry: ClipboardList, bottlenecks: CircleAlert, ownership: CircleHelp };

function Step({ name, flag }) {
    const base = "relative inline-flex min-h-9 items-center gap-1.5 rounded-[6px] border px-3 py-1.5 text-sm lg:px-2 lg:text-[13px]";
    if (flag === "wait") {
        return (
            <span className={`${base} border-[#0061AF] bg-[#E8F1FA] font-medium text-[#0061AF]`}>
                <Hourglass aria-hidden strokeWidth={1.75} className="size-4 shrink-0" />
                {name}
            </span>
        );
    }
    if (flag === "twice") {
        return (
            <span className={`${base} mt-3 border-[#E2E6EC] bg-[#E2E6EC] text-[#2E3033]`}>
                <span className="absolute -top-3 right-2 whitespace-nowrap rounded-[4px] bg-[#D5E2F2] px-1.5 text-xs leading-5 text-[#415773]">keyed twice</span>
                {name}
            </span>
        );
    }
    if (flag === "repeat") {
        return (
            <span className={`${base} border-[#E2E6EC] bg-[#E2E6EC] text-[#2E3033]`}>
                <RefreshCw aria-hidden strokeWidth={1.75} className="size-4 shrink-0 text-[#415773]" />
                {name}
            </span>
        );
    }
    return <span className={`${base} border-[#E2E6EC] bg-white ${flag === "paper" ? "text-[#717782]" : "text-[#2E3033]"}`}>{name}</span>;
}

export function Friction() {
    const reveal = useReveal();
    return (
        <section id="invoice" className={`${section} scroll-mt-[68px] bg-white`}>
            <div className="flex flex-col gap-10 sm:gap-12">
                <Header
                    title="Fourteen Steps, Four Departments, "
                    accent="One Invoice"
                    lead="Work crosses departments, gets approved twice and is typed in again. Nobody owns the whole path."
                />
                <div className="grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,1fr)_264px] lg:items-start">
                    <motion.div {...reveal({ opacity: 0, y: 12 }, { opacity: 1, y: 0 }, 0.6)} className={`rounded-ui-lg bg-[#00223D] p-5 sm:p-8 ${shadow}`}>
                        <ExampleLabel className="mb-5 font-normal text-white/80">Illustrative example: a supplier invoice at a distributor.</ExampleLabel>
                        <ol data-no-typography className="overflow-hidden rounded-ui-md bg-white">
                            {LANES.map((lane) => (
                                <li key={lane.name} className="grid grid-cols-1 border-b border-[#E2E6EC] last:border-b-0 sm:grid-cols-[132px_minmax(0,1fr)] lg:grid-cols-[112px_minmax(0,1fr)]">
                                    <span className="flex items-center bg-[#F3F6F9] px-4 py-2.5 text-sm font-medium text-[#2E3033] sm:border-r sm:border-[#E2E6EC] sm:py-0">{lane.name}</span>
                                    <span className="flex flex-wrap items-center gap-x-2 gap-y-2.5 px-4 py-4 lg:gap-x-1.5">
                                        {/* The arrow travels with the step before it, so a wrapped
                                            line ends on an arrow and the next starts on a step. */}
                                        {lane.steps.map((s, i) => (
                                            <span key={s.name} className="inline-flex items-center gap-2 lg:gap-1.5">
                                                <Step {...s} />
                                                {i < lane.steps.length - 1 && <ArrowRight aria-hidden strokeWidth={1.75} className="size-4 shrink-0 text-[#A4A9B0]" />}
                                            </span>
                                        ))}
                                    </span>
                                </li>
                            ))}
                        </ol>
                    </motion.div>
                    <ul className="flex flex-col border-b border-[#E2E6EC]">
                        {FRICTION.map(({ key, title, text }, i) => {
                            const Icon = FRICTION_ICONS[key];
                            return (
                                <motion.li key={key} {...reveal({ opacity: 0, y: 8 }, { opacity: 1, y: 0 }, 0.45, 0.2 + i * 0.07)} className="flex flex-col gap-1.5 border-t border-[#E2E6EC] py-5">
                                    <h3 className="flex items-center gap-2 text-base font-medium text-[#00223D]">
                                        <Icon aria-hidden strokeWidth={1.75} className="size-[18px] shrink-0 text-[#0061AF]" />
                                        {title}
                                    </h3>
                                    <p className="text-sm leading-[1.55] text-[#55595E]">{text}</p>
                                </motion.li>
                            );
                        })}
                    </ul>
                </div>
            </div>
        </section>
    );
}

// ---------------------------------------------------------------------------
// 4. Solution story: the playbook's "identify root causes" as a fishbone of
// why the invoice is paid late.
// ---------------------------------------------------------------------------

function CauseChip({ children, isKey }) {
    return (
        <li
            className={`w-full max-w-[220px] rounded-[6px] border px-3 py-1.5 text-center text-sm leading-[1.4] ${
                isKey ? "border-[#0061AF] bg-[#E8F1FA] font-medium text-[#0061AF]" : "border-[#E2E6EC] bg-[#F3F6F9] text-[#2E3033]"
            }`}
        >
            {children}
        </li>
    );
}

// Spine geometry: the effect box is 46px tall, so the spine sits 23px into
// its row. Each rib reaches past its cell by exactly that much to meet it.
const SPINE_HALF = 23;

function CauseGroup({ name, items, keyIndex, below }) {
    const label = <p className="text-xs font-medium uppercase tracking-[0.08em] text-[#55595E]">{name}</p>;
    const chips = (
        <ul className="flex w-full flex-col items-center gap-2">
            {items.map((item, i) => (
                <CauseChip key={item} isKey={i === keyIndex}>{item}</CauseChip>
            ))}
        </ul>
    );
    if (below) {
        return (
            <div className="flex flex-col items-center px-3">
                <Rib below />
                <div className="mt-2 flex w-full flex-col items-center gap-3">
                    {label}
                    {chips}
                </div>
            </div>
        );
    }
    return (
        <div className="flex flex-col items-center px-3">
            <div className="flex w-full flex-col items-center gap-3">
                {label}
                {chips}
            </div>
            <Rib />
        </div>
    );
}

// A rib of the fishbone: one slanted SVG line from the cause stack to the
// spine. Above the spine it fills the leftover height of its cell, so it
// always starts at the stack, whatever the stack's length.
function Rib({ below }) {
    return (
        <span aria-hidden className={`relative block w-4 ${below ? "h-4" : "min-h-4 flex-1"}`}>
            <svg
                viewBox="0 0 16 100"
                preserveAspectRatio="none"
                className="absolute inset-x-0 w-4 overflow-visible"
                style={below ? { top: -SPINE_HALF, height: `calc(100% + ${SPINE_HALF}px)` } : { top: 0, height: `calc(100% + ${SPINE_HALF}px)` }}
            >
                <line x1="2" y1={below ? 0 : 100} x2="14" y2={below ? 100 : 0} stroke="#A4A9B0" strokeWidth="1.25" vectorEffect="non-scaling-stroke" />
            </svg>
        </span>
    );
}

export function RootCause() {
    const reveal = useReveal();
    return (
        <section className={`${section} bg-[#F3F6F9]`}>
            <div className="flex flex-col gap-10 sm:gap-12">
                <Header
                    title="Why It Stalls, "
                    accent="Not Just Where"
                    lead="We map the current process, then trace each delay back to its root cause before recommending redesign or automation."
                />
                <motion.div {...reveal({ opacity: 0, y: 12 }, { opacity: 1, y: 0 }, 0.6)} className={card}>
                    <ExampleLabel className="mb-8 font-normal text-[#55595E]">Illustrative example: root causes of late supplier payment.</ExampleLabel>

                    {/* md+: the fishbone. Causes above and below, the spine running into the effect. */}
                    <div data-no-typography className="hidden md:block">
                        <div className="grid grid-cols-[repeat(3,minmax(0,1fr))_168px]">
                            {CAUSES.top.map((c) => <CauseGroup key={c.name} name={c.name} items={c.items} keyIndex={c.key} />)}
                            <span />
                        </div>
                        <div className="relative z-[1] flex items-center">
                            <span aria-hidden className="h-0.5 flex-1 bg-[#415773]" />
                            <span className="flex h-[46px] w-[168px] shrink-0 items-center justify-center rounded-[6px] border border-[#A4A9B0] bg-[#E2E6EC] px-4 text-center text-base font-medium text-[#2E3033]">{CAUSES.effect}</span>
                        </div>
                        <div className="grid grid-cols-[repeat(3,minmax(0,1fr))_168px]">
                            {CAUSES.bottom.map((c) => <CauseGroup key={c.name} name={c.name} items={c.items} below />)}
                            <span />
                        </div>
                    </div>

                    {/* Phones: the effect first, then each cause as a short list. */}
                    <div className="flex flex-col gap-6 md:hidden">
                        <p className="rounded-[6px] border border-[#A4A9B0] bg-[#E2E6EC] px-4 py-2.5 text-base font-medium text-[#2E3033]">Effect: {CAUSES.effect}</p>
                        {[...CAUSES.top, ...CAUSES.bottom].map((c) => (
                            <div key={c.name} className="flex flex-col gap-2">
                                <p className="text-xs font-medium uppercase tracking-[0.08em] text-[#55595E]">{c.name}</p>
                                <ul className="flex flex-col gap-2">
                                    {c.items.map((item, i) => (
                                        <li key={item} className={`rounded-[6px] border px-3 py-2 text-sm ${i === c.key ? "border-[#0061AF] bg-[#E8F1FA] font-medium text-[#0061AF]" : "border-[#E2E6EC] bg-[#F3F6F9] text-[#2E3033]"}`}>
                                            {item}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        ))}
                    </div>
                </motion.div>
            </div>
        </section>
    );
}

// ---------------------------------------------------------------------------
// 5. Capabilities: the six playbook capabilities as activities in order, each
// ending in an artefact the client keeps. The order matters, so the rail
// nodes carry the step number.
// ---------------------------------------------------------------------------

export function Activities() {
    const reveal = useReveal();
    const last = ACTIVITIES.length - 1;
    return (
        <section className={`${section} bg-white`}>
            <div className="flex flex-col gap-10 sm:gap-12">
                <Header title="Six Activities, " accent="Six Artefacts" lead="Each piece of work ends in a document your team keeps." />
                <ol className="flex flex-col">
                    {ACTIVITIES.map(({ name, text, artefact }, i) => (
                        <motion.li
                            key={name}
                            {...reveal({ opacity: 0, y: 8 }, { opacity: 1, y: 0 }, 0.45, i * 0.06)}
                            className="group relative grid grid-cols-[32px_minmax(0,1fr)] gap-x-5 sm:gap-x-6"
                        >
                            {/* Rail: each row draws its own share, so it meets every node centre. */}
                            <span aria-hidden className={`absolute left-[15.5px] w-px bg-[#E2E6EC] ${i === 0 ? "bottom-0 top-10" : i === last ? "top-0 h-10" : "inset-y-0"}`} />
                            <span className="relative z-[1] mt-6 grid size-8 place-items-center rounded-full border-[1.5px] border-[#C5D6E6] bg-white text-xs font-medium text-[#1C5F85] transition-colors duration-300 group-hover:border-[#0061AF] group-hover:bg-[#0061AF] group-hover:text-white">
                                {String(i + 1).padStart(2, "0")}
                            </span>
                            <div className={`flex flex-col gap-3 py-6 md:flex-row md:items-start md:justify-between md:gap-10 ${i < last ? "border-b border-[#E2E6EC]" : ""}`}>
                                <div className="flex flex-col gap-1.5">
                                    <h3 className="text-lg font-medium text-[#0061AF]">{name}</h3>
                                    <p className="max-w-[640px] text-base font-light leading-[1.5] text-[#55595E]">{text}</p>
                                </div>
                                <p className="flex shrink-0 items-center gap-2 text-sm text-[#55595E] md:pt-1">
                                    Hands over:
                                    <Tag>{artefact}</Tag>
                                </p>
                            </div>
                        </motion.li>
                    ))}
                </ol>
            </div>
        </section>
    );
}

// ---------------------------------------------------------------------------
// 6. Benefits and outcomes: the same invoice, today and redesigned. The
// page's one authored motion: the removed steps are struck through one by
// one, then the target process arrives.
// ---------------------------------------------------------------------------

// Hyphenated words ("sign-off", "Re-key") never break at the hyphen.
function Label({ text }) {
    return text.split(" ").map((w, i) => (
        <span key={i}>
            {i > 0 && " "}
            {w.includes("-") ? <span className="whitespace-nowrap">{w}</span> : w}
        </span>
    ));
}

export function Redesigned() {
    const reduce = useReducedMotion();
    const t = (delay, duration) => (reduce ? { duration: 0 } : { duration, ease, delay });
    const cuts = TODAY.map((s, i) => (s.cut ? i : -1)).filter((i) => i >= 0);
    const after = 0.3 + cuts.length * 0.18 + 0.2;
    const chip = "flex min-h-12 items-center justify-center rounded-[6px] border px-3 py-2 text-center text-sm leading-[1.35]";
    return (
        <section className={`${section} bg-[#F3F6F9]`}>
            <div className="flex flex-col gap-10 sm:gap-12">
                <Header title="The Same Invoice, " accent="Redesigned" lead="Same invoice, fewer handoffs. Real measures are agreed in discovery." />
                <motion.div initial="hidden" whileInView="shown" viewport={{ once: true, amount: 0.35 }} className={card}>
                    <ExampleLabel className="mb-6 font-normal text-[#55595E]">Illustrative example. Real measures are agreed in discovery.</ExampleLabel>

                    <div className="mb-3 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 text-sm">
                        <span className="font-medium text-[#2E3033]">Today: {TODAY.length} steps</span>
                        <span className="text-[#55595E]">5 handoffs across 4 teams</span>
                    </div>
                    <ol data-no-typography className="grid grid-cols-2 gap-2 sm:grid-cols-4 lg:grid-cols-7">
                        {TODAY.map((s, i) => (
                            <li key={s.name} className={`${chip} ${s.cut ? "border-[#E2E6EC] bg-[#F3F6F9] text-[#717782]" : "border-[#E2E6EC] bg-white text-[#2E3033]"}`}>
                                {s.cut ? (
                                    <span>
                                        {/* The strike is a background line drawn on every line of
                                            the label (box-decoration-break), so wrapped labels are
                                            struck through too. */}
                                        <motion.span
                                            variants={{ hidden: { backgroundSize: "0% 1px" }, shown: { backgroundSize: "100% 1px", transition: t(0.3 + cuts.indexOf(i) * 0.18, 0.4) } }}
                                            style={{ backgroundImage: "linear-gradient(currentColor, currentColor)", backgroundRepeat: "no-repeat", backgroundPosition: "0 56%" }}
                                            className="[-webkit-box-decoration-break:clone] [box-decoration-break:clone]"
                                        >
                                            {i + 1}. <Label text={s.name} />
                                        </motion.span>
                                        <span className="sr-only"> (removed)</span>
                                    </span>
                                ) : (
                                    <span>
                                        {i + 1}. <Label text={s.name} />
                                    </span>
                                )}
                            </li>
                        ))}
                    </ol>

                    <div className="my-6 h-px bg-[#E2E6EC]" />

                    <div className="mb-3 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 text-sm font-medium text-[#1C7A4A]">
                        <span>Target: {TARGET.length} steps</span>
                        <span>1 consolidated handoff</span>
                    </div>
                    <ol data-no-typography className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-5 xl:grid-cols-9">
                        {TARGET.map((s, i) => (
                            <motion.li
                                key={s.name}
                                variants={{ hidden: { opacity: 0, y: 6 }, shown: { opacity: 1, y: 0, transition: t(after + i * 0.05, 0.45) } }}
                                className={`${chip} ${s.changed ? "border-[#BFDCCB] bg-[#E7F4EC] font-medium text-[#1C7A4A]" : "border-[#E2E6EC] bg-white text-[#2E3033]"}`}
                            >
                                {i + 1}. <Label text={s.name} />
                            </motion.li>
                        ))}
                    </ol>
                </motion.div>
            </div>
        </section>
    );
}

// ---------------------------------------------------------------------------
// KPI definition: the measure tree. One outcome, three drivers, two measures
// per driver, each with an owner. Every connector segment belongs to one
// row, so the joins land exactly on box centres at any width.
// ---------------------------------------------------------------------------

const line = "absolute bg-[#C5D6E6]";

export function Measures() {
    const reveal = useReveal();
    const last = KPI.drivers.length - 1;
    const mid = Math.floor(KPI.drivers.length / 2);
    return (
        <section className={`${section} bg-white`}>
            <div className="flex flex-col gap-10 sm:gap-12">
                <Header title="Measures " accent="With Owners" lead="A measure without an owner is a report nobody acts on." />
                <motion.div {...reveal({ opacity: 0, y: 12 }, { opacity: 1, y: 0 }, 0.6)} className={card}>
                    <ExampleLabel className="mb-6 font-normal text-[#55595E]">Illustrative example: a measure tree for days to pay.</ExampleLabel>
                    <div aria-hidden className="mb-3 hidden text-sm text-[#55595E] lg:grid lg:grid-cols-[248px_40px_minmax(0,0.85fr)_40px_minmax(0,1.3fr)]">
                        <span>Executive outcome</span>
                        <span />
                        <span>Drivers</span>
                        <span />
                        <span>Measures and owners</span>
                    </div>
                    <div className="grid grid-cols-1 gap-6 lg:grid-cols-[248px_minmax(0,1fr)] lg:items-center lg:gap-0">
                        <div className="flex flex-col gap-1 rounded-ui-md bg-[#0061AF] p-5 text-white">
                            <span className="text-xl font-medium">{KPI.outcome.name}</span>
                            <span className="text-sm text-white/80">{KPI.outcome.target}</span>
                        </div>
                        <ol className="flex flex-col gap-6 lg:gap-0">
                            {KPI.drivers.map((d, i) => (
                                <li key={d.name} className="grid grid-cols-1 gap-3 lg:grid-cols-[40px_minmax(0,0.85fr)_40px_minmax(0,1.3fr)] lg:gap-0">
                                    {/* Outcome to driver */}
                                    <span aria-hidden className="relative hidden lg:block">
                                        <span className={`${line} top-1/2 h-px ${i === mid ? "left-0" : "left-1/2"} right-0`} />
                                        <span className={`${line} left-1/2 w-px ${i === 0 ? "bottom-0 top-1/2" : i === last ? "top-0 bottom-1/2" : "inset-y-0"}`} />
                                    </span>
                                    <div className="self-center rounded-ui-sm border border-[#E2E6EC] bg-[#F3F6F9] px-4 py-3.5 text-base font-medium text-[#2E3033]">{d.name}</div>
                                    {/* Driver to its two measures */}
                                    <span aria-hidden className="relative hidden lg:block">
                                        <span className={`${line} left-0 right-1/2 top-1/2 h-px`} />
                                        <span className={`${line} bottom-1/4 left-1/2 top-1/4 w-px`} />
                                        <span className={`${line} left-1/2 right-0 top-1/4 h-px`} />
                                        <span className={`${line} left-1/2 right-0 top-3/4 h-px`} />
                                    </span>
                                    <ul className="grid grid-cols-1 gap-2 pl-4 lg:grid-rows-2 lg:gap-0 lg:pl-0">
                                        {d.measures.map((m) => (
                                            <li key={m.name} className="flex flex-col items-start gap-1.5 self-center rounded-ui-sm border border-[#E2E6EC] bg-white px-4 py-3 lg:my-1.5 lg:flex-row lg:items-center lg:justify-between lg:gap-3">
                                                <span className="text-sm text-[#2E3033]">{m.name}</span>
                                                <Tag tone="grey">{m.owner}</Tag>
                                            </li>
                                        ))}
                                    </ul>
                                </li>
                            ))}
                        </ol>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}

// ---------------------------------------------------------------------------
// Technologies and platforms: the BPMN notation every map uses, and the
// orchestration platforms the target process can run on.
// ---------------------------------------------------------------------------

function BpmnSymbol({ kind }) {
    const stroke = "#415773";
    return (
        <svg aria-hidden width="40" height="40" viewBox="0 0 40 40" className="shrink-0">
            {kind === "start" && (
                <>
                    <circle cx="20" cy="20" r="16" fill="#E8F1FA" stroke="#0061AF" strokeWidth="1.5" />
                    <circle cx="20" cy="20" r="5" fill="#0061AF" />
                </>
            )}
            {kind === "task" && (
                <>
                    <rect x="2.75" y="8.75" width="34.5" height="22.5" rx="4" fill="#F3F6F9" stroke={stroke} strokeWidth="1.5" />
                    <text x="20" y="23.5" textAnchor="middle" fontSize="9" fill={stroke}>Task</text>
                </>
            )}
            {kind === "gateway" && (
                <>
                    <rect x="8.5" y="8.5" width="23" height="23" transform="rotate(45 20 20)" fill="#fff" stroke={stroke} strokeWidth="1.5" />
                    <path d="M16.5 16.5l7 7M23.5 16.5l-7 7" stroke={stroke} strokeWidth="1.5" strokeLinecap="round" />
                </>
            )}
            {kind === "lane" && (
                <>
                    <rect x="2.75" y="6.75" width="34.5" height="26.5" rx="2" fill="#fff" stroke="#C5D6E6" strokeWidth="1.5" />
                    <rect x="2" y="6" width="5" height="28" fill="#C5D6E6" />
                    <text x="22" y="23.5" textAnchor="middle" fontSize="9" fill="#0061AF">Lane</text>
                </>
            )}
        </svg>
    );
}

export function CommonLanguage() {
    const reveal = useReveal();
    return (
        <section className={`${section} bg-[#F3F6F9]`}>
            <div className="flex flex-col gap-10 sm:gap-12">
                <Header
                    title="A Common Language "
                    accent="for Every Department"
                    lead="We draw processes in BPMN so Finance, Procurement and IT read the same map."
                />
                <motion.div {...reveal({ opacity: 0, y: 12 }, { opacity: 1, y: 0 }, 0.6)} className={card}>
                    <ul className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
                        {BPMN.map((b) => (
                            <li key={b.key} className="flex gap-4">
                                <BpmnSymbol kind={b.key} />
                                <div className="flex flex-col gap-1">
                                    <h3 className="text-base font-medium text-[#2E3033]">{b.name}</h3>
                                    <p className="text-sm leading-[1.55] text-[#55595E]">{b.text}</p>
                                </div>
                            </li>
                        ))}
                    </ul>
                    <div className="my-8 h-px bg-[#E2E6EC]" />
                    <p className="mb-4 text-sm font-medium text-[#55595E]">Orchestration platforms we work with</p>
                    <ul className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                        {PLATFORMS.map((p) => (
                            <li key={p.name} className="flex min-h-14 items-center justify-center gap-2.5 rounded-ui-sm border border-[#E2E6EC] bg-white px-4 py-3">
                                <Image src={p.logo} alt="" width={p.w} height={p.h} style={{ width: p.w, height: p.h }} className="shrink-0 object-contain" />
                                {p.suffix ? (
                                    <span className="text-lg font-medium text-[#108ECE]">
                                        {p.suffix}
                                        <span className="sr-only"> ({p.name})</span>
                                    </span>
                                ) : (
                                    <span className="text-base font-medium text-[#2E3033]">{p.name}</span>
                                )}
                            </li>
                        ))}
                    </ul>
                    <p className="mt-4 text-xs leading-[1.5] text-[#717782]">
                        Names describe platforms we work with. They do not imply a vendor partnership, accreditation or certification. Logos are trademarks of their owners.
                    </p>
                </motion.div>
            </div>
        </section>
    );
}
