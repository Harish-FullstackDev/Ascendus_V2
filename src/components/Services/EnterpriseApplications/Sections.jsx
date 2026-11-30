"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check, Eye, EyeOff, Mail } from "lucide-react";
import { ExampleLabel, Heading, Lead, Photo, Tag, ease, section, shadow } from "@/components/Services/DigitalEngineering/Common";
import teamPhoto from "@/assets/Services/SapSuccessFactors/intro.webp";

// Enterprise Application Development (playbook section 45). One example runs
// down the page: onboarding a new joiner across HR, IT, Facilities, Payroll and
// the line manager.

// ---------------------------------------------------------------------------
// Business challenges: the joiner's first week drawn as lanes and days. Today
// each team waits for an email from the one before; connected, one record
// starts every task at once. The counts come from the drawing.
// ---------------------------------------------------------------------------

const DAYS = [-5, -4, -3, -2, -1, 1, 2, 3, 4, 5];
const LANES = [
    { team: "HR", task: "Contract and employee record", today: [0, 2], connected: [0, 2] },
    { team: "IT", task: "Accounts and laptop", today: [5, 2], connected: [2, 2] },
    { team: "Facilities", task: "Desk and access card", today: [6, 2], connected: [2, 2] },
    { team: "Payroll", task: "Bank details and salary", today: [7, 2], connected: [2, 2] },
    { team: "Manager", task: "Training and first-week plan", today: [8, 2], connected: [3, 2] },
];

const PROBLEMS = [
    ["Manual hand-offs", "Each team starts only when the previous one remembers to email."],
    ["Fragmented data", "The joiner's details are typed into five systems, five slightly different ways."],
    ["Inconsistent access", "Some accounts arrive on day one, some in week two, and some are never removed."],
    ["Limited automation", "Nothing triggers the next step, so people chase it."],
];

export function Challenges() {
    const [connected, setConnected] = useState(false);
    const col = 100 / DAYS.length;
    const counts = [
        ["Hand-offs by email", "4", "0"],
        ["Places the joiner is typed in", "5", "1"],
        ["Ready to work", "Day 5", "Day 1"],
    ];
    return (
        <section className={`${section} bg-white`}>
            <div className="flex flex-col gap-10 sm:gap-12">
                <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between lg:gap-16">
                    <div className="flex max-w-[700px] flex-col gap-3">
                        <Heading accent="between departments">Where enterprise work waits: </Heading>
                        <Lead>Enterprise applications must fit systems, user roles, security and business processes. Follow one new joiner through their first week.</Lead>
                    </div>
                    <div role="group" aria-label="Process" className="inline-flex w-fit rounded-ui-sm border border-[#C9CFD6] bg-white p-1">
                        {[[false, "Today"], [true, "Connected"]].map(([v, l]) => (
                            <button key={l} type="button" aria-pressed={connected === v} onClick={() => setConnected(v)} className={`min-h-10 rounded-[6px] px-5 text-sm font-medium transition-colors sm:text-base ${connected === v ? "bg-[#00223D] text-white" : "text-[#55595E] hover:text-[#2E3033]"}`}>{l}</button>
                        ))}
                    </div>
                </div>

                <div className="flex flex-col gap-4">
                    <ExampleLabel>Example: onboarding one new joiner</ExampleLabel>
                    <div className="overflow-x-auto rounded-ui-lg border border-[#D3DAE2]">
                        <div className="min-w-[760px]">
                            <div className="grid grid-cols-[140px_1fr] border-b border-[#E2E7EC] bg-[#F8FAFC] text-sm text-[#55595E]">
                                <span className="px-4 py-3">Team</span>
                                <div className="relative grid" style={{ gridTemplateColumns: `repeat(${DAYS.length}, 1fr)` }}>
                                    {DAYS.map((d) => (
                                        <span key={d} className={`py-3 text-center tabular-nums ${d === 1 ? "font-medium text-[#0061AF]" : ""}`}>{d < 0 ? `Day ${d}` : d === 1 ? "Day 1" : `Day ${d}`}</span>
                                    ))}
                                </div>
                            </div>
                            {LANES.map((l, i) => {
                                const [start, len] = connected ? l.connected : l.today;
                                return (
                                    <div key={l.team} className="grid grid-cols-[140px_1fr] border-b border-[#EEF1F4] last:border-0">
                                        <span className="px-4 py-4 text-base font-medium text-[#2E3033]">{l.team}</span>
                                        <div className="relative h-[60px]">
                                            <span aria-hidden className="absolute inset-y-0 border-l-2 border-dashed border-[#9CC4E6]" style={{ left: `${col * 5}%` }} />
                                            <motion.div
                                                initial={false}
                                                animate={{ left: `${start * col}%`, width: `${len * col}%` }}
                                                transition={{ duration: 0.7, ease, delay: i * 0.05 }}
                                                className={`absolute top-1/2 flex h-9 -translate-y-1/2 items-center rounded-[6px] px-3 text-sm ${start + len <= 5 ? "bg-[#004174] text-white" : "bg-[#F2D6AE] text-[#6B4A1A]"}`}
                                            >
                                                <span className="truncate">{l.task}</span>
                                            </motion.div>
                                            {!connected && i > 0 && (
                                                <span className="absolute top-1/2 grid size-7 -translate-y-1/2 place-items-center rounded-[6px] border border-[#E8D3B5] bg-white text-[#B26A00]" style={{ left: `calc(${start * col}% - 34px)` }}>
                                                    <Mail aria-label="Waits for an email" className="size-3.5" />
                                                </span>
                                            )}
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                    <dl className="grid grid-cols-3 gap-px overflow-hidden rounded-ui-md border border-[#E2E7EC] bg-[#E2E7EC]">
                        {counts.map(([k, b, a]) => (
                            <div key={k} className="flex flex-col gap-1 bg-white p-3 sm:p-4">
                                <dt className="text-xs text-[#55595E] sm:text-sm">{k}</dt>
                                <dd className={`text-xl font-medium tabular-nums transition-colors ${connected ? "text-[#1C7A4A]" : "text-[#8A5300]"}`}>{connected ? a : b}</dd>
                            </div>
                        ))}
                    </dl>
                </div>

                <ul className="grid grid-cols-1 gap-x-10 sm:grid-cols-2 lg:grid-cols-4">
                    {PROBLEMS.map(([t, d]) => (
                        <li key={t} className="flex flex-col gap-1 border-t border-[#E2E7EC] py-4">
                            <h3 className="text-lg font-medium text-[#2E3033]">{t}</h3>
                            <p className="text-base font-light leading-[1.5] text-[#55595E]">{d}</p>
                        </li>
                    ))}
                </ul>
            </div>
        </section>
    );
}

// ---------------------------------------------------------------------------
// Solution and capabilities: designed around data ownership. Each piece of the
// joiner's data has one owner; everyone else reads it. Picking a team shows
// what it owns and reads, then the capabilities that build it.
// ---------------------------------------------------------------------------

const TEAMS = ["HR", "IT", "Facilities", "Payroll", "Manager"];
// 2 owns, 1 reads, 0 no access
const DATA = [
    { item: "Employee record", cells: [2, 1, 1, 1, 1] },
    { item: "Contract", cells: [2, 0, 0, 1, 1] },
    { item: "Accounts and access rights", cells: [1, 2, 0, 0, 1] },
    { item: "Laptop and equipment", cells: [0, 2, 0, 0, 1] },
    { item: "Desk and access card", cells: [0, 0, 2, 0, 1] },
    { item: "Bank and salary details", cells: [1, 0, 0, 2, 0] },
    { item: "Training plan", cells: [1, 0, 0, 0, 2] },
];
const DOES = [
    "Creates the employee record once; every other team works from it.",
    "Receives the joiner automatically, provisions accounts and equipment, removes them on exit.",
    "Sees the start date and location, issues the desk and access card.",
    "Gets the record and bank details directly, without re-keying a form.",
    "Approves access, sees what is ready, plans the first week.",
];
const CAPS = ["Portals", "Role-based applications", "APIs", "Data interfaces", "Architecture", "Testing", "Maintenance"];

export function Ownership() {
    const [team, setTeam] = useState(0);
    return (
        <section id="ownership" className={`${section} scroll-mt-[68px] bg-[#F3F6F9]`}>
            <div className="flex flex-col gap-10 sm:gap-12">
                <div className="flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between lg:gap-16">
                    <Heading accent="who owns each piece of data" className="max-w-[560px]">Designed around </Heading>
                    <Lead className="max-w-[540px]">We design around the operating process, data ownership, integration points and lifecycle support. One owner per piece of data; everyone else reads the same version.</Lead>
                </div>

                <div className={`grid grid-cols-1 gap-8 rounded-ui-lg border border-[#D3DAE2] bg-white p-5 sm:p-8 lg:grid-cols-12 lg:gap-10 ${shadow}`}>
                    <div className="flex flex-col gap-3 lg:col-span-8">
                        <ExampleLabel>Example: the joiner&apos;s data and who owns it</ExampleLabel>
                        <div className="overflow-x-auto">
                            <table className="w-full min-w-[520px] border-collapse text-sm">
                                <thead>
                                    <tr>
                                        <th className="py-2 pr-3 text-left font-normal text-[#55595E]">Data</th>
                                        {TEAMS.map((t, i) => (
                                            <th key={t} className="px-1 py-2">
                                                <button type="button" onClick={() => setTeam(i)} aria-pressed={i === team} className={`min-h-9 w-full rounded-[6px] px-2 text-sm font-medium transition-colors ${i === team ? "bg-[#00223D] text-white" : "text-[#2E3033] hover:bg-[#EEF1F4]"}`}>{t}</button>
                                            </th>
                                        ))}
                                    </tr>
                                </thead>
                                <tbody>
                                    {DATA.map((row) => (
                                        <tr key={row.item} className="border-t border-[#EEF1F4]">
                                            <td className="py-3 pr-3 font-medium text-[#2E3033]">{row.item}</td>
                                            {row.cells.map((v, c) => (
                                                <td key={c} className={`px-1 py-3 transition-colors ${c === team ? "bg-[#F3F7FB]" : ""}`}>
                                                    {v === 2 && <span className="mx-auto block w-fit rounded-[4px] bg-[#004174] px-2 py-0.5 text-xs font-medium text-white">Owns</span>}
                                                    {v === 1 && <span className="mx-auto block w-fit rounded-[4px] border border-[#9CC4E6] px-2 py-0.5 text-xs text-[#1C5F85]">Reads</span>}
                                                    {v === 0 && <span className="mx-auto block w-fit text-[#C9CFD6]">–</span>}
                                                </td>
                                            ))}
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                    <div aria-live="polite" className="flex flex-col gap-4 rounded-ui-md bg-[#F8FAFC] p-5 lg:col-span-4">
                        <AnimatePresence mode="wait" initial={false}>
                            <motion.div key={team} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.25, ease }} className="flex flex-col gap-4">
                                <p className="text-sm text-[#55595E]">In the application</p>
                                <p className="text-xl font-medium text-[#2E3033]">{TEAMS[team]}</p>
                                <p className="text-base leading-[1.5] text-[#2E3033]">{DOES[team]}</p>
                                <p className="text-sm text-[#55595E]">Owns {DATA.filter((d) => d.cells[team] === 2).length}, reads {DATA.filter((d) => d.cells[team] === 1).length} of {DATA.length} items</p>
                            </motion.div>
                        </AnimatePresence>
                    </div>
                </div>

                <div className="flex flex-col gap-3">
                    <p className="text-sm text-[#55595E]">What we build it with</p>
                    <ul className="flex flex-wrap gap-2">
                        {CAPS.map((c) => (
                            <li key={c} className="rounded-ui-sm border border-[#C9CFD6] bg-white px-4 py-2 text-base font-medium text-[#2E3033]">{c}</li>
                        ))}
                    </ul>
                </div>
            </div>
        </section>
    );
}

// ---------------------------------------------------------------------------
// Detailed service offerings, under a wide photograph of a working team.
// ---------------------------------------------------------------------------

const OFFERINGS = [
    { name: "Employee and partner portals", text: "One front door for staff, suppliers or customers, with the right view for each." },
    { name: "Role-based workflow applications", text: "Processes that cross departments, with approvals, rules and a record of every step." },
    { name: "APIs and data interfaces", text: "Connections to SAP, Microsoft and in-house systems, so data is entered once." },
    { name: "Architecture for in-house applications", text: "Structure, security and hosting decided for the life of the application, not the first release." },
    { name: "Testing and release", text: "Functional, integration and access testing, released with your IT team." },
    { name: "Support and maintenance", text: "Fixes, updates and changes as the organisation and its systems evolve." },
];

export function Offerings() {
    return (
        <section className={`${section} bg-white`}>
            <div className="flex flex-col gap-10">
                <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-16">
                    <div className="flex flex-col justify-end gap-3 lg:col-span-5">
                        <Heading accent="that cross departments">Applications for work </Heading>
                        <Lead>Build a new application, connect the ones you have, or take over one that has outgrown its first design.</Lead>
                    </div>
                    <Photo src={teamPhoto} alt="Colleagues from several departments working together at a meeting table" className="aspect-[16/9] lg:col-span-7 lg:aspect-[21/9]" position="object-[50%_45%]" />
                </div>
                <ul className="grid grid-cols-1 gap-x-10 sm:grid-cols-2 lg:grid-cols-3">
                    {OFFERINGS.map((o) => (
                        <li key={o.name} className="group flex flex-col gap-2 border-t border-[#C9CFD6] py-6">
                            <h3 className="text-lg font-medium text-[#2E3033] transition-colors group-hover:text-[#0061AF] sm:text-xl">{o.name}</h3>
                            <p className="text-base font-light leading-[1.5] text-[#55595E]">{o.text}</p>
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
    const [role, setRole] = useState(1);
    return (
        <section className={`${section} bg-[#F3F6F9]`}>
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-16">
                <div className="flex flex-col gap-6 lg:col-span-5">
                    <div className="flex flex-col gap-3">
                        <Heading accent="sees only what they should">Everyone sees the same record, and </Heading>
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
                    <div className={`overflow-hidden rounded-ui-lg border border-[#D3DAE2] bg-white ${shadow}`}>
                        <div role="tablist" aria-label="View as" className="flex gap-1 overflow-x-auto border-b border-[#E2E7EC] bg-[#F8FAFC] px-3 py-2">
                            <span className="self-center px-2 text-sm text-[#55595E]">View as</span>
                            {ROLES.map((r, i) => (
                                <button key={r} type="button" role="tab" aria-selected={i === role} onClick={() => setRole(i)} className={`min-h-9 whitespace-nowrap rounded-[6px] px-3 text-sm font-medium transition-colors ${i === role ? "bg-[#00223D] text-white" : "text-[#2E3033] hover:bg-[#EEF1F4]"}`}>{r}</button>
                            ))}
                        </div>
                        <ul>
                            {FIELDS.map((f) => {
                                const ok = f.see[role];
                                return (
                                    <li key={f.k} className="flex items-center justify-between gap-4 border-b border-[#EEF1F4] px-5 py-3.5 last:border-0">
                                        <span className="flex items-center gap-2 text-sm text-[#55595E]">
                                            {ok ? <Eye aria-hidden className="size-4 text-[#1C5F85]" /> : <EyeOff aria-hidden className="size-4 text-[#A4A9B0]" />}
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
