"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Armchair, Banknote, Building2, Check, CircleUserRound, CreditCard, Eye, EyeOff, FileSignature, FileStack, FileText, GraduationCap, Hourglass, IdCard, KeyRound, Landmark, Laptop, LockKeyhole, MonitorSmartphone, Shield, ShieldCheck, UsersRound, Wallet } from "lucide-react";
import { ExampleLabel, Heading, Lead, Photo, Tag, ease, section, shadow } from "@/components/Services/DigitalEngineering/Common";
import teamPhoto from "@/assets/Services/SapSuccessFactors/intro.webp";
import useAutoCycle from "@/components/Services/Hub/useAutoCycle";

// Enterprise Application Development (playbook section 45). One example runs
// down the page: onboarding a new joiner across HR, IT, Facilities, Payroll and
// the line manager.

// ---------------------------------------------------------------------------
// Business challenges: the joiner's first week as a department timeline.
// Today each team starts only when the one before it hands over; connected,
// the HR record starts every team at once and the joiner is ready on day 1.
// Bars glide between the two states. Below, the three frictions behind it.
// ---------------------------------------------------------------------------

const DAYS = ["Day -5", "Day 1", "Day 2", "Day 3", "Day 4", "Day 5"];
// Bar positions in day columns: [start, end] on a 0..6 scale.
const LANES = [
    { team: "HR", task: "Contract & record", today: [0.12, 1.55], connected: [0.05, 1.0], lead: true },
    { team: "IT Operations", task: "Accounts & laptop", today: [1.1, 2.55], connected: [0.55, 1.6] },
    { team: "Facilities", task: "Desk & access card", today: [2.12, 3.45], connected: [0.55, 1.6] },
    { team: "Payroll & Finance", task: "Bank & salary setup", today: [3.1, 4.45], connected: [0.55, 1.6] },
    { team: "Line Manager", task: "Training & 1st week plan", today: [4.2, 5.75], connected: [1.0, 2.55] },
];

const PROBLEMS = [
    { icon: Hourglass, title: "Manual hand-offs", text: "Each team starts only when someone remembers to email." },
    { icon: FileStack, title: "Fragmented data", text: "Details retyped into multiple disconnected systems." },
    { icon: LockKeyhole, title: "Inconsistent access", text: "Some accounts arrive on day one, some in week two." },
];

const MODES = [
    { v: false, label: "Today (Disconnected)" },
    { v: true, label: "Connected (Ascendus)" },
];

export function Challenges() {
    // Flips between Today and Connected on its own; pauses while pointer or
    // focus is on the timeline, and stays still for reduced-motion users.
    const { active, setActive, bind } = useAutoCycle(MODES.length, 4000);
    const connected = MODES[active].v;
    const setConnected = (v) => setActive(MODES.findIndex((m) => m.v === v));
    const col = 100 / DAYS.length;
    return (
        <section className={`${section} bg-white`}>
            <div className="flex flex-col gap-10 sm:gap-12">
                <div className="flex flex-col gap-3">
                    <Heading accent="Between Departments">Where Enterprise Work Waits </Heading>
                    <Lead className="max-w-[767px]">Enterprise applications must fit systems, user roles, security and business processes. Follow one new joiner through their first week.</Lead>
                </div>

                <div {...bind} className={`flex flex-col rounded-ui-lg border border-[#E2E7EC] bg-white p-5 sm:p-8 ${shadow}`}>
                    <div className="flex flex-col gap-4 border-b border-[#E2E7EC] pb-6 sm:flex-row sm:items-center sm:justify-between">
                        <div role="group" aria-label="Process" className="grid w-full grid-cols-2 rounded-ui-sm bg-[#F3F6F9] p-1 sm:inline-flex sm:w-fit">
                            {MODES.map((m) => (
                                <button
                                    key={m.label}
                                    type="button"
                                    aria-pressed={connected === m.v}
                                    onClick={() => setConnected(m.v)}
                                    onMouseEnter={() => setConnected(m.v)}
                                    onFocus={() => setConnected(m.v)}
                                    className={`min-h-10 cursor-pointer rounded-[6px] px-2 py-1.5 text-[13px] font-medium leading-tight transition-colors duration-300 sm:px-4 sm:text-sm ${connected === m.v ? "bg-[#00223D] text-white" : "text-[#55595E] hover:bg-white hover:text-[#00223D]"}`}
                                >
                                    {m.label}
                                </button>
                            ))}
                        </div>
                        <p aria-live="polite" className="w-fit rounded-ui-sm bg-[#ECF2F9] px-4 py-2 text-sm text-[#2E3033]">
                            <span className="font-medium">Ready to work:</span>{" "}
                            <span className="font-medium text-[#0061AF]">{connected ? "Day 1" : "Day 5"}</span>
                            {connected && <span className="text-[#55595E]"> (was Day 5)</span>}
                        </p>
                    </div>

                    <div className="-mx-5 overflow-x-auto px-5 sm:mx-0 sm:px-0">
                        <div className="min-w-[720px]">
                            <div className="grid grid-cols-[132px_1fr] border-b border-[#E2E7EC] py-4 sm:grid-cols-[180px_1fr] text-xs font-medium uppercase tracking-[0.06em] text-[#55595E]">
                                <span className="sticky left-0 z-10 bg-white">Department</span>
                                <div className="grid" style={{ gridTemplateColumns: `repeat(${DAYS.length}, 1fr)` }}>
                                    {DAYS.map((d) => (
                                        <span key={d} className="text-center tabular-nums">{d}</span>
                                    ))}
                                </div>
                            </div>
                            <ul className="flex flex-col gap-3 pt-5">
                                {LANES.map((l, i) => {
                                    const [start, end] = connected ? l.connected : l.today;
                                    return (
                                        <li key={l.team} className="group grid grid-cols-[132px_1fr] items-center sm:grid-cols-[180px_1fr]">
                                            <span className="sticky left-0 z-10 self-stretch bg-white pr-3 text-sm font-medium leading-snug text-[#2E3033] transition-colors duration-200 group-hover:text-[#0061AF] sm:pr-4 sm:text-base"><span className="flex h-full items-center">{l.team}</span></span>
                                            <div className="relative h-11 rounded-ui-sm bg-[#F3F6F9] transition-colors duration-200 group-hover:bg-[#E4E7EB]">
                                                <motion.div
                                                    initial={false}
                                                    animate={{ left: `${start * col}%`, width: `${(end - start) * col}%` }}
                                                    transition={{ duration: 0.7, ease, delay: i * 0.05 }}
                                                    className={`absolute inset-y-1.5 flex items-center overflow-hidden rounded-[6px] px-3 text-sm font-medium text-white ${l.lead ? "bg-[#5189C5] group-hover:bg-[#0061AF]" : "bg-[#005192] group-hover:bg-[#004174]"} transition-colors duration-200`}
                                                >
                                                    <span className="truncate">{l.task}</span>
                                                </motion.div>
                                            </div>
                                        </li>
                                    );
                                })}
                            </ul>
                        </div>
                    </div>
                </div>

                <ul className="grid grid-cols-1 gap-5 md:grid-cols-3">
                    {PROBLEMS.map((p) => {
                        const Icon = p.icon;
                        return (
                            <li key={p.title} className="group flex gap-5 rounded-ui-lg border border-[#E2E7EC] bg-white p-5 transition-[transform,box-shadow,border-color] duration-[240ms] ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-[3px] hover:border-[#AFC9E6] hover:shadow-[0_8px_22px_rgba(15,23,42,0.07),0_2px_6px_rgba(15,23,42,0.04)] motion-reduce:transition-none motion-reduce:hover:translate-y-0 sm:p-6">
                                <span aria-hidden className="grid size-12 shrink-0 place-items-center rounded-ui-sm bg-[#ECF2F9] text-[#0061AF] transition-colors duration-200 group-hover:bg-[#0061AF] group-hover:text-white">
                                    <Icon strokeWidth={1.75} className="size-6" />
                                </span>
                                <div className="flex flex-col gap-1.5">
                                    <h3 className="text-lg font-medium text-[#2E3033]">{p.title}</h3>
                                    <p className="text-base font-light leading-[1.5] text-[#55595E]">{p.text}</p>
                                </div>
                            </li>
                        );
                    })}
                </ul>
            </div>
        </section>
    );
}

// ---------------------------------------------------------------------------
// Solution and capabilities: designed around data ownership. One card per
// team with the records it owns; each card links down to one shared line:
// one version of each record, read by every other team. Cards rise in once
// and the links draw after them.
// ---------------------------------------------------------------------------

const OWNERS = [
    { team: "HR", icon: IdCard, owns: [["Employee record", FileText], ["Contract", FileSignature]] },
    { team: "IT", icon: Shield, owns: [["Accounts", CircleUserRound], ["Access rights", KeyRound], ["Laptop", Laptop], ["Equipment", MonitorSmartphone]] },
    { team: "Facilities", icon: Building2, owns: [["Desk", Armchair], ["Access card", CreditCard]] },
    { team: "Payroll", icon: Wallet, owns: [["Bank details", Landmark], ["Salary details", Banknote]] },
    { team: "Line Manager", icon: UsersRound, owns: [["Training plan", GraduationCap]] },
];

export function Ownership() {
    const reduce = useReducedMotion();
    // Lights one team at a time; hovering or focusing a card lights it and
    // pauses the cycle until the pointer or focus leaves the row of cards.
    const { active, setActive, bind } = useAutoCycle(OWNERS.length, 2800);
    return (
        <section id="ownership" className={`${section} scroll-mt-[68px] bg-[#F3F6F9]`}>
            <div className="flex flex-col gap-10 sm:gap-12">
                <div className="flex flex-col gap-3">
                    <Heading accent="Who Owns Each Piece of Data" className="max-w-[560px]">Designed Around </Heading>
                    <Lead className="max-w-[767px]">We design around the operating process, data ownership, integration points and lifecycle support. One owner per piece of data; everyone else reads the same version.</Lead>
                </div>

                <div className="flex flex-col">
                    <ul {...bind} className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-5">
                        {OWNERS.map((o, i) => {
                            const Icon = o.icon;
                            const on = i === active;
                            return (
                                <motion.li
                                    key={o.team}
                                    initial={reduce ? false : { opacity: 0, y: 14 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true, margin: "-60px" }}
                                    transition={{ duration: 0.55, ease, delay: i * 0.08 }}
                                    onMouseEnter={() => setActive(i)}
                                    onFocus={() => setActive(i)}
                                    tabIndex={0}
                                    className="relative flex flex-col outline-none [&:focus-visible>div]:ring-2 [&:focus-visible>div]:ring-[#0061AF] [&:focus-visible>div]:ring-offset-2"
                                >
                                    <div className={`flex h-full min-h-[200px] flex-col gap-6 rounded-ui-lg border p-5 transition-colors duration-300 sm:p-6 ${on ? "border-[#004174] bg-[#004174]" : "border-[#D3DAE2] bg-white"} ${shadow}`}>
                                        <div className="flex flex-col gap-1">
                                            <div className="flex items-start justify-between gap-3">
                                                <h3 className={`text-xl font-medium leading-snug transition-colors duration-300 sm:text-2xl ${on ? "text-white" : "text-[#2E3033]"}`}>{o.team}</h3>
                                                <Icon aria-hidden strokeWidth={1.75} className={`mt-1.5 size-5 shrink-0 transition-colors duration-300 ${on ? "text-white/85" : "text-[#005192]"}`} />
                                            </div>
                                            <span className={`text-xs font-medium uppercase tracking-[0.06em] transition-colors duration-300 ${on ? "text-[#D5E2F2]" : "text-[#0061AF]"}`}>Owns</span>
                                        </div>
                                        <ul className="flex flex-col gap-2">
                                            {o.owns.map(([name, ItemIcon]) => (
                                                <li key={name} className={`flex min-h-9 items-center gap-2 rounded-[6px] px-3 py-1.5 text-sm font-medium transition-colors duration-300 ${on ? "bg-white/12 text-white" : "bg-[#F3F6F9] text-[#2E3033]"}`}>
                                                    <ItemIcon aria-hidden strokeWidth={2} className={`size-4 shrink-0 transition-colors duration-300 ${on ? "text-white/85" : "text-[#005192]"}`} />
                                                    {name}
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                    {/* Link down to the shared line (desktop). */}
                                    <motion.span
                                        aria-hidden
                                        initial={reduce ? false : { scaleY: 0 }}
                                        whileInView={{ scaleY: 1 }}
                                        viewport={{ once: true }}
                                        transition={{ duration: 0.4, ease, delay: 0.5 + i * 0.08 }}
                                        className="mx-auto hidden h-8 w-px origin-top bg-[#5189C5] lg:block"
                                    />
                                </motion.li>
                            );
                        })}
                    </ul>
                    <motion.p
                        initial={reduce ? false : { opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, ease, delay: 0.8 }}
                        className="mt-5 flex items-center justify-center gap-3 rounded-ui-lg border border-[#AFC9E6] bg-white px-5 py-5 text-center text-base font-medium text-[#00223D] shadow-[0_1px_2px_rgba(15,23,42,0.04),0_4px_12px_rgba(0,97,175,0.08)] lg:mt-0"
                    >
                        <span aria-hidden className="grid size-9 shrink-0 place-items-center rounded-full bg-[#ECF2F9] text-[#0061AF]">
                            <ShieldCheck strokeWidth={1.75} className="size-5" />
                        </span>
                        One version of each record. Every other team reads it, never copies it.
                    </motion.p>
                </div>
            </div>
        </section>
    );
}

// ---------------------------------------------------------------------------
// Detailed service offerings beside a photograph of a working team (same
// arrangement as the SaaS page's capabilities), each with what it hands over.
// ---------------------------------------------------------------------------

const OFFERINGS = [
    { name: "Employee and partner portals", text: "One front door for staff, suppliers or customers, with the right view for each.", get: "Portal with role-based views" },
    { name: "Role-based workflow applications", text: "Processes that cross departments, with approvals, rules and a record of every step.", get: "Workflow application and audit trail" },
    { name: "APIs and data interfaces", text: "Connections to SAP, Microsoft and in-house systems, so data is entered once.", get: "Documented interfaces to your systems" },
    { name: "Architecture for in-house applications", text: "Structure, security and hosting decided for the life of the application, not the first release.", get: "Architecture and hosting design" },
    { name: "Testing and release", text: "Functional, integration and access testing, released with your IT team.", get: "Tested release, signed off by each department" },
    { name: "Support and maintenance", text: "Fixes, updates and changes as the organisation and its systems evolve.", get: "Support plan and change roadmap" },
];

export function Offerings() {
    return (
        <section className={`${section} bg-white`}>
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-16">
                <div className="flex flex-col gap-6 lg:col-span-5">
                    <div className="flex flex-col gap-3">
                        <Heading accent="That Cross Departments">Applications for Work </Heading>
                        <Lead>Build a new application, connect the ones you have, or take over one that has outgrown its first design.</Lead>
                    </div>
                    <Photo src={teamPhoto} alt="Colleagues from several departments working together at a meeting table" className="aspect-[4/3] lg:sticky lg:top-[calc(var(--nav-offset,0px)+32px)]" position="object-[50%_45%]" />
                </div>
                <ul className="grid grid-cols-1 gap-x-10 sm:grid-cols-2 lg:col-span-7">
                    {OFFERINGS.map((o) => (
                        <li key={o.name} className="group flex flex-col gap-2 border-t border-[#C9CFD6] py-6">
                            <h3 className="text-lg font-medium text-[#2E3033] transition-colors group-hover:text-[#0061AF] sm:text-xl">{o.name}</h3>
                            <p className="text-base font-light leading-[1.5] text-[#55595E]">{o.text}</p>
                            <p className="mt-1 text-sm text-[#1C5F85]">
                                <span className="text-[#8A9099]">Hands over: </span>
                                {o.get}
                            </p>
                        </li>
                    ))}
                </ul>
            </div>
        </section>
    );
}

// ---------------------------------------------------------------------------
// Benefits and outcomes: the same onboarding record, seen by different roles.
// Consistent, role-based access is the outcome people notice first.
// ---------------------------------------------------------------------------

const ROLES = ["New joiner", "Line manager", "HR", "IT"];
const FIELDS = [
    { k: "Name and start date", v: "Sara Al-Harbi, 4 January", see: [1, 1, 1, 1] },
    { k: "Role and department", v: "Procurement analyst, Finance", see: [1, 1, 1, 1] },
    { k: "Salary", v: "Visible to HR only", see: [1, 0, 1, 0] },
    { k: "Bank details", v: "SA44 •••• •••• 1290", see: [1, 0, 0, 0] },
    { k: "Accounts", v: "Email, ERP, Teams: ready", see: [1, 1, 1, 1] },
    { k: "Access card", v: "Building C, issued", see: [1, 1, 1, 0] },
];
const OUTCOMES = ["New joiners productive from day one", "One source of truth for each record", "Access given and removed consistently", "Every change recorded for audit"];

export function Access() {
    // Steps through the roles on its own; hovering or focusing a role shows
    // it and pauses the cycle until the pointer or focus leaves the record.
    const { active: role, setActive: setRole, bind } = useAutoCycle(ROLES.length, 3500);
    return (
        <section className={`${section} bg-[#F3F6F9]`}>
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-16">
                <div className="flex flex-col gap-6 lg:col-span-5">
                    <div className="flex flex-col gap-3">
                        <Heading accent="Sees Only What They Should">Everyone Sees the Same Record, and </Heading>
                        <Lead>Role-based applications fix inconsistent access at the source. The outcomes show up across the organisation.</Lead>
                    </div>
                    <ul className="flex flex-col gap-3">
                        {OUTCOMES.map((t) => (
                            <li key={t} className="flex items-start gap-3 text-base text-[#2E3033] sm:text-lg"><Check aria-hidden className="mt-1 size-5 shrink-0 text-[#0061AF]" strokeWidth={2.25} />{t}</li>
                        ))}
                    </ul>
                </div>
                <div className="flex flex-col gap-3 lg:col-span-7">
                    <ExampleLabel>Example: the joiner&apos;s record, by role</ExampleLabel>
                    <div {...bind} className={`overflow-hidden rounded-ui-lg border border-[#D3DAE2] bg-white ${shadow}`}>
                        <div role="tablist" aria-label="View as" className="flex gap-1 overflow-x-auto border-b border-[#E2E7EC] bg-[#F8FAFC] px-3 py-2">
                            <span className="self-center px-2 text-sm text-[#55595E]">View as</span>
                            {ROLES.map((r, i) => (
                                <button key={r} type="button" role="tab" aria-selected={i === role} onClick={() => setRole(i)} onMouseEnter={() => setRole(i)} onFocus={() => setRole(i)} className={`min-h-9 cursor-pointer whitespace-nowrap rounded-[6px] px-3 text-sm font-medium transition-colors ${i === role ? "bg-[#00223D] text-white" : "text-[#2E3033] hover:bg-[#E4E7EB] hover:text-[#00223D]"}`}>{r}</button>
                            ))}
                        </div>
                        <ul>
                            {FIELDS.map((f) => {
                                const ok = f.see[role];
                                return (
                                    <li key={f.k} className="flex items-center justify-between gap-4 border-b border-[#EEF1F4] px-5 py-3.5 last:border-0">
                                        <span className="flex items-center gap-2 text-sm text-[#55595E]">
                                            {ok ? <Eye aria-hidden className="size-4 text-[#005192]" /> : <EyeOff aria-hidden className="size-4 text-[#A4A9B0]" />}
                                            {f.k}
                                        </span>
                                        <motion.span key={`${role}-${f.k}`} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.25 }} className={`text-right text-sm font-medium ${ok ? "text-[#2E3033]" : "text-[#A4A9B0]"}`}>
                                            {ok ? f.v : "Not shown for this role"}
                                        </motion.span>
                                    </li>
                                );
                            })}
                        </ul>
                        <div className="flex items-center gap-2 border-t border-[#E2E7EC] bg-[#F8FAFC] px-5 py-3 text-sm text-[#55595E]">
                            <Tag tone="blue">Audit</Tag> Every view and change is logged against the person and role.
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
