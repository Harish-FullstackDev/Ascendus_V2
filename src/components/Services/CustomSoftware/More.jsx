"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Check, ChevronRight } from "lucide-react";
import { Heading, Lead } from "./Sections";

const pad = "px-8 sm:px-[64px]";
const ease = [0.16, 1, 0.3, 1];

// ---------------------------------------------------------------------------
// 4. What the work covers, as one project's log. The seven playbook
// capabilities in the order a build meets them, grouped by phase, each with
// the artefact it leaves behind on the example project.
// ---------------------------------------------------------------------------

const LOG = [
    {
        phase: "Discovery",
        name: "Requirements",
        text: "User stories and acceptance criteria written with the people who do the work, numbered so every later decision traces back.",
        artefact: "REQ-014  Above SAR 50,000 needs GM approval",
    },
    {
        phase: "Discovery",
        name: "Architecture",
        text: "A structure sized to the problem: what runs where, how data moves, and how the application grows without a rewrite.",
        artefact: "Web app  →  API layer  →  SAP connector",
    },
    {
        phase: "Build",
        name: "Web applications",
        text: "Browser-based applications that work on a desktop in the office and a phone on the warehouse floor.",
        artefact: "/requests   /approvals   /reports",
    },
    {
        phase: "Build",
        name: "API integration",
        text: "Connections to SAP and the other systems you run, so data is entered once and nobody re-keys it.",
        artefact: "POST /purchase-orders  →  201 Created",
    },
    {
        phase: "Build",
        name: "Testing",
        text: "Automated checks on every change, then user acceptance testing against the criteria agreed at the start.",
        artefact: "UAT  REQ-001 to REQ-031 accepted",
    },
    {
        phase: "Release",
        name: "Deployment",
        text: "Releases planned with your IT team: environments, cutover, a tested way back, and the first days of use.",
        artefact: "Cutover plan signed  ·  rollback rehearsed",
    },
    {
        phase: "Run",
        name: "Maintenance",
        text: "Fixes, updates and small improvements after go-live, so the software keeps fitting the process as it changes.",
        artefact: "Support hours and response times agreed",
    },
];

export function BuildLog() {
    return (
        <section className={`w-full bg-[#F3F6F9] ${pad} py-16 sm:py-20`}>
            <div className="flex flex-col gap-10 sm:gap-12">
                <div className="flex flex-col gap-3">
                    <Heading accent="the running application" className="max-w-[600px]">
                        Everything between the idea and{" "}
                    </Heading>
                    <Lead className="max-w-[767px]">
                        Requirements, architecture, web applications, API integration, testing, deployment and
                        maintenance, from one team. Each leaves something behind you can check.
                    </Lead>
                </div>

                <div className="flex flex-col gap-2">
                <p className="text-sm font-medium text-[#2E3033]">Example project: purchase requests</p>
                <ol className="relative flex flex-col">
                    {/* The project line the entries hang from */}
                    <span aria-hidden className="absolute bottom-10 left-[7px] top-10 w-px bg-[#C9CFD6] lg:left-[135px]" />
                    {LOG.map((row, i) => {
                        const firstOfPhase = i === 0 || LOG[i - 1].phase !== row.phase;
                        return (
                            <li
                                key={row.name}
                                className={`group relative grid grid-cols-[16px_1fr] gap-x-6 gap-y-2 py-6 lg:grid-cols-[104px_16px_220px_1fr_minmax(0,360px)] lg:items-baseline lg:gap-x-6 ${firstOfPhase && i > 0 ? "border-t border-[#C9CFD6]" : ""}`}
                            >
                                <span className="hidden text-sm text-[#55595E] lg:block">{firstOfPhase ? row.phase : ""}</span>
                                <span
                                    aria-hidden
                                    className="relative z-10 mt-1.5 size-[15px] self-start rounded-full border-2 border-[#2D8EC5] bg-[#F3F6F9] transition-colors duration-300 group-hover:bg-[#2D8EC5] lg:mt-0 lg:self-center"
                                />
                                <div className="flex flex-col gap-2 lg:contents">
                                    <h3 className="text-lg font-medium text-[#2E3033] transition-colors duration-300 group-hover:text-[#0061AF] sm:text-xl">
                                        {row.name}
                                        {firstOfPhase && <span className="ml-2 text-sm font-normal text-[#8A9099] lg:hidden">{row.phase}</span>}
                                    </h3>
                                    <p className="text-base font-light leading-[1.5] text-[#55595E]">{row.text}</p>
                                    <code className="w-fit rounded-[4px] border border-[#D3DAE2] bg-white px-3 py-1.5 font-mono text-[13px] leading-snug text-[#1C5F85] transition-colors duration-300 group-hover:border-[#2D8EC5] lg:justify-self-end">
                                        {row.artefact}
                                    </code>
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
// 5. The systems around the application. The app sits in the middle; six
// systems connect to it. Choosing one lights its line and says what moves.
// ---------------------------------------------------------------------------

const SYSTEMS = [
    { name: "SAP S/4HANA", side: "left", row: 0, flow: "Budgets, cost centres and purchase orders. The application reads budgets and writes orders back." },
    { name: "Legacy database", side: "left", row: 1, flow: "History moved across, or read in place until the old system is retired." },
    { name: "Bank interface", side: "left", row: 2, flow: "Payment files out and payment status back, where the bank offers an interface." },
    { name: "Microsoft Entra ID", side: "right", row: 0, flow: "Sign-in with the accounts people already have, and roles that decide who approves what." },
    { name: "Email and Teams", side: "right", row: 1, flow: "Approvers are told when something is waiting, with a link straight to the request." },
    { name: "E-invoicing solution", side: "right", row: 2, flow: "Invoice data handed to your e-invoicing setup in the format it expects." },
];

const G = { w: 760, h: 400, box: { w: 196, h: 56 }, app: { x: 290, y: 160, w: 180, h: 80 } };
const boxY = (row) => 24 + row * 136;
function connector(s) {
    const cy = boxY(s.row) + G.box.h / 2;
    const ay = G.app.y + G.app.h / 2 + (s.row - 1) * 22;
    if (s.side === "left") return `M${20 + G.box.w} ${cy} H252 V${ay} H${G.app.x}`;
    return `M${G.w - 20 - G.box.w} ${cy} H508 V${ay} H${G.app.x + G.app.w}`;
}

export function Connections() {
    const [sel, setSel] = useState(0);
    const current = SYSTEMS[sel];

    return (
        <section className={`w-full bg-white ${pad} py-16 sm:py-20`}>
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-16">
                <div className="flex flex-col gap-8 lg:col-span-4">
                    <div className="flex flex-col gap-3">
                        <Heading accent="you already run">Built to work with the systems </Heading>
                        <Lead>
                            A custom application is only as useful as its connections. We plan them with the build, not
                            after it.
                        </Lead>
                    </div>
                    <figure className="flex flex-col gap-3 border-t border-[#C9CFD6] pt-6">
                        <blockquote className="text-lg font-medium leading-snug text-[#2E3033]">
                            Four in ten MENA enterprises cite implementation cost and integration with legacy systems as
                            transformation challenges.
                        </blockquote>
                        <figcaption className="text-sm text-[#55595E]">
                            GSMA Intelligence, Enterprise Survey for GCC and MENA, November 2026
                        </figcaption>
                    </figure>
                </div>

                <div className="flex flex-col gap-6 lg:col-span-8">
                    {/* Desktop drawing */}
                    <svg viewBox={`0 0 ${G.w} ${G.h}`} className="hidden h-auto w-full font-switzer md:block" role="group" aria-label="Systems connected to the application">
                        {SYSTEMS.map((s, i) => (
                            <g key={s.name}>
                                <path d={connector(s)} fill="none" stroke={i === sel ? "#2D8EC5" : "#C9CFD6"} strokeWidth={i === sel ? 2 : 1.25} style={{ transition: "stroke 300ms" }} />
                                {i === sel && <path d={connector(s)} fill="none" stroke="#0061AF" strokeWidth="2.5" strokeDasharray="10 116" className="cs-current" />}
                            </g>
                        ))}
                        <rect x={G.app.x} y={G.app.y} width={G.app.w} height={G.app.h} rx="6" fill="#004174" />
                        <text x={G.app.x + G.app.w / 2} y={G.app.y + 36} textAnchor="middle" fontSize="16" fontWeight="500" fill="#FFFFFF">Your application</text>
                        <text x={G.app.x + G.app.w / 2} y={G.app.y + 57} textAnchor="middle" fontSize="12" fill="#BFD6EA">Purchase requests</text>
                        {SYSTEMS.map((s, i) => {
                            const x = s.side === "left" ? 20 : G.w - 20 - G.box.w;
                            const y = boxY(s.row);
                            const on = i === sel;
                            return (
                                <g
                                    key={s.name}
                                    role="button"
                                    tabIndex={0}
                                    aria-pressed={on}
                                    aria-label={s.name}
                                    onClick={() => setSel(i)}
                                    onMouseEnter={() => setSel(i)}
                                    onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && (e.preventDefault(), setSel(i))}
                                    className="cursor-pointer outline-none [&:focus-visible>rect]:stroke-[#0061AF] [&:focus-visible>rect]:[stroke-width:3]"
                                >
                                    <rect x={x} y={y} width={G.box.w} height={G.box.h} rx="6" fill={on ? "#E8F1FA" : "#FFFFFF"} stroke={on ? "#2D8EC5" : "#D3DAE2"} style={{ transition: "all 300ms" }} />
                                    <text x={x + 18} y={y + 34} fontSize="15" fontWeight="500" fill={on ? "#0061AF" : "#2E3033"}>{s.name}</text>
                                </g>
                            );
                        })}
                    </svg>

                    {/* Phones: the same choice as a list */}
                    <div className="flex flex-col gap-2 md:hidden">
                        {SYSTEMS.map((s, i) => (
                            <button
                                key={s.name}
                                type="button"
                                onClick={() => setSel(i)}
                                aria-pressed={i === sel}
                                className={`flex min-h-12 items-center justify-between rounded-ui-sm border px-4 py-3 text-left font-medium transition-colors ${i === sel ? "border-[#2D8EC5] bg-[#E8F1FA] text-[#0061AF]" : "border-[#D3DAE2] bg-white text-[#2E3033]"}`}
                            >
                                {s.name}
                                <span aria-hidden className={`h-px w-6 ${i === sel ? "bg-[#2D8EC5]" : "bg-[#C9CFD6]"}`} />
                            </button>
                        ))}
                    </div>

                    <div aria-live="polite" className="min-h-[96px] rounded-ui-md bg-[#F3F6F9] p-5 sm:p-6">
                        <AnimatePresence mode="wait" initial={false}>
                            <motion.div key={sel} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -4 }} transition={{ duration: 0.3, ease }}>
                                <p className="text-sm text-[#55595E]">Between the application and {current.name}</p>
                                <p className="mt-1 text-base leading-[1.5] text-[#2E3033] sm:text-lg">{current.flow}</p>
                            </motion.div>
                        </AnimatePresence>
                    </div>
                </div>
            </div>
        </section>
    );
}

// ---------------------------------------------------------------------------
// 6. Governance (playbook section 11), on the example project: the three
// milestones with an owner on each side, a change request moving through
// control, and the escalation route. Minimal motion: cards rise in once, the
// milestone links draw, and the change steps and escalation rows light in
// order up to where the example stands.
// ---------------------------------------------------------------------------

const MILESTONES = [
    { id: "M1", name: "Blueprint agreed", client: "Process owner", ours: "Delivery lead", state: "Signed off" },
    { id: "M2", name: "Release 1 accepted", client: "Finance lead", ours: "QA lead", state: "Signed off" },
    { id: "M3", name: "Cutover and handover", client: "IT manager", ours: "Delivery lead", state: "In progress" },
];
const CHANGE_STEPS = ["Request", "Sized", "Agreed", "Scheduled"];
const ESCALATION = ["Delivery lead", "Engagement manager", "Steering group"];

// Cards invert on hover: a navy fill spreads from the top-left corner and
// each piece turns light just after the fill reaches it (`t(1..4)`, nearest
// first), so nothing is ever light on white. Motion is in custom-software.css.
const card = "gv-card group relative overflow-hidden rounded-ui-lg border border-[#E2E7EC] bg-white shadow-[0px_10px_28px_rgba(10,58,82,0.06)]";
const t = (d = 1) => `gv-t gv-d${d}`;
const badge = (d = 1) => `${t(d)} bg-[#00223D] text-white group-hover:bg-white group-hover:text-[#00223D]`;
const tint = (d = 1) => `${t(d)} bg-[#F3F6F9] group-hover:bg-white/10`;
const Fill = () => <span aria-hidden className="gv-fill" />;

function GroupLabel({ n, children, inCard = false }) {
    return (
        <h3 className={`flex items-start gap-2.5 text-sm font-medium uppercase tracking-[0.04em] text-[#2E3033] ${inCard ? `${t(1)} group-hover:text-white` : ""}`}>
            <span className={`shrink-0 rounded-[4px] px-2 py-0.5 text-xs tabular-nums tracking-normal ${inCard ? badge(1) : "bg-[#00223D] text-white"}`}>{n}</span>
            {children}
        </h3>
    );
}

function Rise({ i = 0, className = "", children }) {
    const reduce = useReducedMotion();
    return (
        <motion.div
            initial={reduce ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6, ease, delay: i * 0.1 }}
            className={className}
        >
            {children}
        </motion.div>
    );
}

// Lights `count` items one by one once started; all lit at the end.
function useStepIn(count, gap = 280) {
    const reduce = useReducedMotion();
    const [lit, setLit] = useState(0);
    const [seen, setSeen] = useState(false);
    useEffect(() => {
        if (!seen) return undefined;
        if (reduce) {
            setLit(count);
            return undefined;
        }
        const timers = Array.from({ length: count }, (_, i) => setTimeout(() => setLit(i + 1), 250 + i * gap));
        return () => timers.forEach(clearTimeout);
    }, [seen, count, gap, reduce]);
    return [lit, () => setSeen(true)];
}

function Milestone({ m, i }) {
    return (
        <Rise i={i} className="relative w-full">
            {/* Link to the next milestone, drawn after the cards land. */}
            {i < MILESTONES.length - 1 && (
                <motion.span
                    aria-hidden
                    initial={{ scaleX: 0 }}
                    whileInView={{ scaleX: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, ease, delay: 0.5 + i * 0.15 }}
                    className="absolute -right-5 top-[46px] hidden h-px w-5 origin-left bg-[#C9CFD6] md:block"
                />
            )}
            <div className={`${card} flex h-full flex-col gap-6 p-5 sm:p-6`}>
                <Fill />
                <div className="flex items-start justify-between gap-4">
                    <span className={`grid size-11 place-items-center rounded-ui-sm text-sm font-medium ${badge(1)}`}>{m.id}</span>
                    <span className={`rounded-[4px] bg-[#E7F4EC] px-2 py-0.5 text-xs font-medium text-[#1C7A4A] ${t(3)} group-hover:bg-white/15 group-hover:text-white`}>
                        {m.state}
                    </span>
                </div>
                <h4 className={`text-xl font-medium text-[#2E3033] ${t(2)} group-hover:text-white`}>{m.name}</h4>
                <dl className={`mt-auto grid grid-cols-[auto_1fr] gap-x-4 gap-y-1.5 rounded-ui-sm px-4 py-3 text-sm ${tint(2)}`}>
                    <dt className={`text-[#55595E] ${t(2)} group-hover:text-white/70`}>Client</dt>
                    <dd className={`text-right font-medium text-[#2E3033] ${t(3)} group-hover:text-white`}>{m.client}</dd>
                    <dt className={`text-[#55595E] ${t(3)} group-hover:text-white/70`}>Ascendus</dt>
                    <dd className={`text-right font-medium text-[#0061AF] ${t(4)} group-hover:text-white`}>{m.ours}</dd>
                </dl>
            </div>
        </Rise>
    );
}

// One numbered row of a lit-in-order list (change steps, escalation route).
const step = (d) => `${t(d)} flex min-h-11 items-center rounded-ui-sm bg-[#F3F6F9] px-2.5 py-2 text-[#2E3033] group-hover:bg-white/10 group-hover:text-white`;

function ChangeControl() {
    const [lit, start] = useStepIn(CHANGE_STEPS.length);
    return (
        <Rise className="h-full">
            <motion.div onViewportEnter={start} viewport={{ once: true, margin: "-80px" }} className={`${card} flex h-full flex-col gap-6 p-5 sm:p-7`}>
                <Fill />
                <GroupLabel n="02" inCard>Change goes through control</GroupLabel>
                <ol className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                    {CHANGE_STEPS.map((name, i) => (
                        <li key={name} className={`${step(i + 1)} gap-2 text-sm font-medium ${i < lit ? "" : "opacity-40"}`}>
                            <span className={`grid size-6 shrink-0 place-items-center rounded-full text-xs ${badge(i + 1)}`}>{i + 1}</span>
                            {name}
                            {i < CHANGE_STEPS.length - 1 && (
                                <ChevronRight aria-hidden strokeWidth={1.75} className={`ml-auto hidden size-4 text-[#A4A9B0] sm:block ${t(i + 1)} group-hover:text-white/60`} />
                            )}
                        </li>
                    ))}
                </ol>
                <p className={`mt-auto text-sm text-[#55595E] lg:pt-6 ${t(2)} group-hover:text-white/80`}>Example: Arabic interface request moved to v1.2.</p>
            </motion.div>
        </Rise>
    );
}

function Escalation() {
    const [lit, start] = useStepIn(ESCALATION.length);
    return (
        <Rise i={1} className="h-full">
            <motion.div onViewportEnter={start} viewport={{ once: true, margin: "-80px" }} className={`${card} flex h-full flex-col gap-6 p-5 sm:p-7`}>
                <Fill />
                <GroupLabel n="03" inCard>Nothing stalls quietly</GroupLabel>
                <ol className="flex flex-col gap-2">
                    {ESCALATION.map((name, i) => (
                        <li key={name} className={`${step(i + 1)} gap-3 ${i < lit ? "" : "opacity-40"}`}>
                            <span className={`grid size-6 shrink-0 place-items-center rounded-[4px] text-xs font-medium ${badge(i + 1)}`}>{i + 1}</span>
                            {name}
                        </li>
                    ))}
                </ol>
            </motion.div>
        </Rise>
    );
}

export function Governance() {
    return (
        <section className={`w-full bg-[#F3F6F9] ${pad} py-16 sm:py-20`}>
            <div className="flex flex-col gap-10 sm:gap-14">
                <div className="flex flex-col gap-3">
                    <Heading accent="keeps the build accountable">Governance that </Heading>
                    <Lead className="max-w-[767px]">Agreed before work starts.</Lead>
                </div>

                <div className="flex flex-col gap-5">
                    <GroupLabel n="01">Owners on both sides</GroupLabel>
                    <ol className="grid grid-cols-1 gap-5 md:grid-cols-3">
                        {MILESTONES.map((m, i) => (
                            <li key={m.id} className="flex">
                                <Milestone m={m} i={i} />
                            </li>
                        ))}
                    </ol>
                    <p className="text-sm text-[#55595E]">Example project: purchase requests</p>
                </div>

                <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
                    <ChangeControl />
                    <Escalation />
                </div>
            </div>
        </section>
    );
}

// ---------------------------------------------------------------------------
// 7. Releases after go-live: deployment and maintenance as the example app's
// release history. v2.0 is the "later" box from the blueprint, arriving.
// ---------------------------------------------------------------------------

const RELEASES = [
    { v: "1.0", when: "Go-live", what: "Requests, department and GM approvals, and purchase orders created in SAP.", why: "Release 1 from the blueprint." },
    { v: "1.1", when: "First month", what: "Approvers can approve straight from the email notification.", why: "Approvers asked for fewer clicks." },
    { v: "1.2", when: "First quarter", what: "An Arabic interface for warehouse teams on their phones.", why: "Most requests turned out to come from the warehouse floor." },
    { v: "2.0", when: "Next phase", what: "A supplier portal for quotes and delivery dates.", why: "Planned in the blueprint as a later release." },
];

export function Releases() {
    const [sel, setSel] = useState(0);
    const r = RELEASES[sel];
    return (
        <section className={`w-full bg-white ${pad} py-16 sm:py-20`}>
            <div className="flex flex-col gap-10 sm:gap-14">
                <div className="flex flex-col gap-3">
                    <Heading accent="the first release" className="max-w-[560px]">
                        Go-live is{" "}
                    </Heading>
                    <Lead className="max-w-[767px]">
                        We deploy with your IT team and stay for what comes next: fixes, updates and the improvements users
                        ask for once the software is in their hands.
                    </Lead>
                </div>

                <div className="flex flex-col gap-8">
                    <p className="text-sm font-medium text-[#2E3033]">Example: the purchase request app after go-live</p>
                    <div role="tablist" aria-label="Releases" className="relative grid grid-cols-2 gap-y-6 sm:grid-cols-4">
                        <span aria-hidden className="absolute left-0 right-0 top-[11px] hidden h-px bg-[#C9CFD6] sm:block" />
                        <span
                            aria-hidden
                            className="absolute left-0 top-[11px] hidden h-px bg-[#2D8EC5] transition-[width] duration-700 ease-[cubic-bezier(.16,1,.3,1)] sm:block"
                            style={{ width: `${(sel / (RELEASES.length - 1)) * 75 + 2}%` }}
                        />
                        {RELEASES.map((rel, i) => {
                            const on = i === sel;
                            const past = i < sel;
                            return (
                                <button
                                    key={rel.v}
                                    type="button"
                                    role="tab"
                                    aria-selected={on}
                                    onClick={() => setSel(i)}
                                    onMouseEnter={() => setSel(i)}
                                    className="group relative flex flex-col items-start gap-3 text-left"
                                >
                                    <span
                                        aria-hidden
                                        className={`relative z-10 grid size-[23px] place-items-center rounded-[4px] border-2 transition-colors duration-300 ${on || past ? "border-[#2D8EC5] bg-[#2D8EC5] text-white" : "border-[#C9CFD6] bg-white"}`}
                                    >
                                        {(on || past) && <Check strokeWidth={3} className="size-3" />}
                                    </span>
                                    <span className={`text-[28px] font-medium leading-none tabular-nums transition-colors sm:text-[40px] ${on ? "text-[#0061AF]" : "text-[#A4A9B0] group-hover:text-[#55595E]"}`}>
                                        v{rel.v}
                                    </span>
                                    <span className="text-sm text-[#55595E]">{rel.when}</span>
                                </button>
                            );
                        })}
                    </div>

                    <div role="tabpanel" className="grid grid-cols-1 gap-6 border-t border-[#E2E7EC] pt-8 md:grid-cols-12 md:gap-16">
                        <AnimatePresence mode="wait" initial={false}>
                            <motion.div key={sel} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} transition={{ duration: 0.3, ease }} className="grid grid-cols-1 gap-6 md:col-span-12 md:grid-cols-12 md:gap-16">
                                <div className="flex flex-col gap-2 md:col-span-7">
                                    <p className="text-sm text-[#55595E]">What changed</p>
                                    <p className="text-xl font-medium leading-snug text-[#2E3033] sm:text-2xl">{r.what}</p>
                                </div>
                                <div className="flex flex-col gap-2 md:col-span-5">
                                    <p className="text-sm text-[#55595E]">Why</p>
                                    <p className="text-base font-light leading-[1.5] text-[#55595E] sm:text-lg">{r.why}</p>
                                </div>
                            </motion.div>
                        </AnimatePresence>
                    </div>
                </div>
            </div>
        </section>
    );
}

// ---------------------------------------------------------------------------
// 8. What to bring to the first conversation. A checklist the visitor can tick;
// the brief beside it fills in as they do, then points at the contact page.
// ---------------------------------------------------------------------------

const BRING = [
    { item: "The process, as it runs today", line: "How the work runs now, workarounds included" },
    { item: "Who uses it, and who approves", line: "The roles involved and where decisions sit" },
    { item: "The systems it touches", line: "SAP, Microsoft or other systems it must connect to" },
    { item: "What a good result looks like", line: "How you will know the software is working" },
    { item: "Any date that matters", line: "An audit, a regulation or a busy season to plan around" },
];

export function FirstConversation() {
    const [ticked, setTicked] = useState([]);
    const toggle = (i) => setTicked((t) => (t.includes(i) ? t.filter((x) => x !== i) : [...t, i].sort()));

    return (
        <section className={`w-full bg-[#F3F6F9] ${pad} py-16 sm:py-20`}>
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-16">
                <div className="flex flex-col gap-8 lg:col-span-6">
                    <div className="flex flex-col gap-3">
                        <Heading accent="the first conversation">What to bring to </Heading>
                        <Lead>
                            You don&apos;t need a specification. These five answers are enough for us to tell you whether
                            custom software is the right call, and roughly what the first release would be.
                        </Lead>
                    </div>
                    <ul className="flex flex-col border-t border-[#C9CFD6]">
                        {BRING.map((b, i) => {
                            const on = ticked.includes(i);
                            return (
                                <li key={b.item} className="border-b border-[#C9CFD6]">
                                    <label className="group flex min-h-14 cursor-pointer items-center gap-4 py-3">
                                        <input type="checkbox" checked={on} onChange={() => toggle(i)} className="peer sr-only" />
                                        <span
                                            aria-hidden
                                            className={`grid size-6 shrink-0 place-items-center rounded-[4px] border-2 transition-colors duration-200 peer-focus-visible:ring-2 peer-focus-visible:ring-[#0061AF] peer-focus-visible:ring-offset-2 ${on ? "border-[#0061AF] bg-[#0061AF] text-white" : "border-[#A4A9B0] bg-white group-hover:border-[#0061AF]"}`}
                                        >
                                            {on && <Check strokeWidth={3} className="size-3.5" />}
                                        </span>
                                        <span className={`text-lg transition-colors ${on ? "text-[#2E3033]" : "text-[#55595E] group-hover:text-[#2E3033]"}`}>{b.item}</span>
                                    </label>
                                </li>
                            );
                        })}
                    </ul>
                </div>

                <div className="lg:col-span-6 lg:pt-2">
                    <div className="flex flex-col rounded-ui-lg border border-[#D3DAE2] bg-white shadow-[0px_10px_28px_rgba(10,58,82,0.10)]">
                        <div className="flex items-center justify-between border-b border-[#E2E7EC] px-6 py-4">
                            <span className="font-medium text-[#2E3033]">Your requirement so far</span>
                            <span className="text-sm tabular-nums text-[#55595E]">{ticked.length} of {BRING.length}</span>
                        </div>
                        <ul className="flex flex-1 flex-col px-6 py-2">
                            {BRING.map((b, i) => {
                                const on = ticked.includes(i);
                                return (
                                    <li key={b.item} className="flex min-h-[60px] items-center gap-3 border-b border-dashed border-[#E2E7EC] last:border-0">
                                        <Check aria-hidden strokeWidth={2.25} className={`size-4 shrink-0 transition-opacity duration-300 ${on ? "text-[#1C7A4A] opacity-100" : "opacity-0"}`} />
                                        <AnimatePresence mode="wait" initial={false}>
                                            {on ? (
                                                <motion.span key="on" initial={{ opacity: 0, x: -6 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.25, ease }} className="text-base leading-[1.4] text-[#2E3033]">
                                                    {b.line}
                                                </motion.span>
                                            ) : (
                                                <motion.span key="off" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.2 }} className="text-base leading-[1.4] text-[#A4A9B0]">
                                                    {b.line}
                                                </motion.span>
                                            )}
                                        </AnimatePresence>
                                    </li>
                                );
                            })}
                        </ul>
                        <div className="flex flex-col gap-3 border-t border-[#E2E7EC] px-6 py-5 sm:flex-row sm:items-center sm:justify-between">
                            <span className="text-sm text-[#55595E]">
                                {ticked.length >= 3 ? "That is enough to start." : "Three answers are enough to start."}
                            </span>
                            <Link
                                href="/contact/"
                                className="group inline-flex min-h-12 items-center justify-center gap-2 rounded-ui-sm bg-[#0061AF] px-6 py-2.5 text-lg text-white transition-[background-color,transform] duration-300 hover:-translate-y-0.5 hover:bg-[#004174] active:translate-y-0 active:scale-[0.98]"
                            >
                                Book the first conversation
                                <ArrowRight aria-hidden className="size-5 transition-transform duration-300 group-hover:translate-x-0.5" />
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
