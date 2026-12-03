"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, AtSign, BadgeCheck, Calendar, Check, CircleCheck, Landmark, TriangleAlert } from "lucide-react";
import { Heading, Lead, Photo, Tag, ease, section, shadow } from "@/components/Services/DigitalEngineering/Common";
import researchPhoto from "@/assets/Services/UiUxDesign/user-research.jpg";
import useAutoCycle from "@/components/Services/Hub/useAutoCycle";

// UI/UX Design (playbook section 51). One example runs down the page: a
// manager approving a supplier invoice in a finance system.

// ---------------------------------------------------------------------------
// Business challenges: one supplier invoice approval, before and after the
// redesign, drawn as two schematic screens side by side. Before: a legacy ERP
// screen of tabs, fields and buttons, with the four problems under it. After:
// one card with the facts and one Approve action, with what changed under it.
// ---------------------------------------------------------------------------

const BEFORE_ISSUES = ["Confusing navigation", "Lengthy workflows", "Inconsistent interfaces", "Low adoption"];
const AFTER_GAINS = ["One clear path", "One action to approve", "One consistent style", "Approvers use it directly"];

// Grey bar used to draw the schematic screens.
function Bar({ className = "" }) {
    return <span className={`block rounded-[3px] ${className}`} />;
}

function LegacyScreen() {
    return (
        <div aria-hidden className="flex flex-1 flex-col justify-between gap-4 rounded-ui-md bg-[#E6E9EF] p-4 sm:min-h-[300px] sm:p-5">
            <div className="flex items-center gap-1.5">
                {[0, 1, 2].map((k) => <span key={k} className="size-2 rounded-full bg-[#B8BEC8]" />)}
                <Bar className="ml-auto h-2 w-1/4 bg-[#D3D7DE]" />
            </div>
            <div className="grid grid-cols-7 gap-1">
                {Array.from({ length: 7 }, (_, k) => <Bar key={k} className={`h-3.5 ${k === 0 ? "bg-[#B8BEC8]" : "bg-[#D3D7DE]"}`} />)}
            </div>
            <div className="flex flex-1 flex-col justify-between gap-4 rounded-[4px] bg-white p-3 sm:p-4">
                {[[3, 3, 6], [5, 2.5, 2.5], [2.5, 7.5]].map((row, r) => (
                    <div key={r} className="flex gap-2">
                        {row.map((w, k) => (
                            <div key={k} className="flex flex-col gap-1" style={{ flex: w }}>
                                <Bar className="h-1.5 w-1/2 bg-[#D3D7DE]" />
                                <Bar className="h-5 bg-[#ECEEF5]" />
                            </div>
                        ))}
                    </div>
                ))}
                <div className="flex flex-col gap-1 rounded-[3px] bg-[#F1F2F6] p-1.5">
                    {[0, 1].map((r) => (
                        <div key={r} className="grid grid-cols-6 gap-1">
                            {Array.from({ length: 6 }, (_, k) => <Bar key={k} className={`h-2 ${r === 0 ? "bg-[#C9CED7]" : "bg-[#DDE0E7]"}`} />)}
                        </div>
                    ))}
                </div>
            </div>
            <div className="grid grid-cols-6 gap-1">
                {Array.from({ length: 6 }, (_, k) => <Bar key={k} className={`h-5 ${k === 5 ? "bg-[#B8BEC8]" : "bg-[#D3D7DE]"}`} />)}
            </div>
        </div>
    );
}

function TaskScreen() {
    const rows = [
        [Calendar, "w-2/5", "w-1/3 bg-[#E2E7EC]"],
        [Landmark, "w-1/2", "w-1/5 bg-[#E2E7EC]"],
        [AtSign, "w-1/3", "w-1/4 bg-[#C7DDF5]"],
    ];
    return (
        <div aria-hidden className="flex flex-1 flex-col justify-center gap-5 rounded-ui-md bg-[#F4F8FC] p-5 sm:min-h-[300px] sm:p-6">
            <div className="flex items-start justify-between gap-4">
                <div className="flex flex-1 flex-col gap-2">
                    <Bar className="h-4 w-3/5 bg-[#00223D]" />
                    <Bar className="h-2.5 w-2/5 bg-[#5A7894]" />
                </div>
                <div className="flex w-1/3 flex-col items-end gap-2">
                    <Bar className="h-6 w-full bg-[#0061AF]" />
                    <Bar className="h-2 w-1/2 bg-[#C9CFD6]" />
                </div>
            </div>
            <div className="flex flex-col gap-4 rounded-[8px] bg-white p-4 shadow-[0_1px_3px_rgba(10,58,82,0.06)]">
                {rows.map(([Icon, label, value], k) => (
                    <div key={k} className="flex items-center gap-3">
                        <span className="grid size-5 shrink-0 place-items-center rounded-[4px] bg-[#E8F1FA]">
                            <Icon strokeWidth={2} className="size-3 text-[#004174]" />
                        </span>
                        <Bar className={`h-2.5 bg-[#3E4A57] ${label}`} />
                        <Bar className={`ml-auto h-2 ${value}`} />
                    </div>
                ))}
            </div>
            <div className="grid grid-cols-[2fr_1fr] gap-3">
                <span className="flex min-h-11 items-center justify-center gap-2 rounded-[6px] bg-[#004174] text-sm font-medium text-white">
                    <CircleCheck strokeWidth={2} className="size-4" />
                    Approve
                </span>
                <span className="flex min-h-11 items-center justify-center rounded-[6px] bg-[#EEF1F4] text-sm font-medium text-[#55595E]">Reject</span>
            </div>
        </div>
    );
}

export function Challenges() {
    return (
        <section className={`${section} bg-white`}>
            <div className="flex flex-col gap-10 sm:gap-12">
                <div className="flex flex-col gap-3">
                    <Heading accent="Not the Task">When the Screen Shows the System, </Heading>
                    <Lead className="max-w-[767px]">One supplier invoice approval, before and after redesign.</Lead>
                </div>

                <div className="grid grid-cols-1 items-stretch gap-6 lg:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] lg:gap-10">
                    {/* Before */}
                    <figure className="flex h-full flex-col gap-6 rounded-ui-lg bg-[#F7F8FA] p-5 sm:p-7">
                        <figcaption className="flex items-center gap-3">
                            <Tag tone="amber">Before</Tag>
                            <span className="text-sm text-[#55595E]">Legacy core ERP</span>
                            <TriangleAlert aria-hidden strokeWidth={1.75} className="ml-auto size-5 text-[#2A4361]" />
                        </figcaption>
                        <LegacyScreen />
                        <ul className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                            {BEFORE_ISSUES.map((t) => (
                                <li key={t} className="flex items-center gap-2.5 rounded-[6px] bg-[#EEF0F4] px-3 py-2 text-sm text-[#2E3033]">
                                    <span aria-hidden className="size-1.5 shrink-0 rounded-full bg-[#2A4361]" />
                                    {t}
                                </li>
                            ))}
                        </ul>
                    </figure>

                    {/* The shift */}
                    <div aria-hidden className="flex flex-row items-center justify-center gap-3 self-center lg:flex-col">
                        <span className="grid size-12 place-items-center rounded-full bg-[#EEF3F8]">
                            <ArrowRight strokeWidth={2} className="size-5 rotate-90 text-[#00223D] lg:rotate-0" />
                        </span>
                        <span className="text-sm font-medium text-[#55595E]">Redesigned</span>
                    </div>

                    {/* After */}
                    <figure className={`flex h-full flex-col gap-6 rounded-ui-lg bg-[#E8F1FA] p-5 sm:p-7 ${shadow}`}>
                        <figcaption className="flex items-center gap-3">
                            <Tag tone="blue">After</Tag>
                            <span className="text-sm font-medium text-[#2E3033]">Redesigned around the task</span>
                            <BadgeCheck aria-hidden strokeWidth={1.75} className="ml-auto size-5 text-[#0061AF]" />
                        </figcaption>
                        <TaskScreen />
                        <ul className="grid grid-cols-1 gap-x-4 gap-y-3 px-1 sm:grid-cols-2">
                            {AFTER_GAINS.map((t) => (
                                <li key={t} className="flex items-center gap-2.5 text-sm text-[#2E3033]">
                                    <Check aria-hidden strokeWidth={2.5} className="size-4 shrink-0 text-[#0061AF]" />
                                    {t}
                                </li>
                            ))}
                        </ul>
                    </figure>
                </div>
            </div>
        </section>
    );
}

// ---------------------------------------------------------------------------
// Solution and capabilities: the six playbook capabilities as one path from
// people to screens. Each stage shows the artefact it produces for the example.
// ---------------------------------------------------------------------------

const STAGES = [
    { name: "Research", text: "We talk to approvers and watch them work, so the design starts from what they actually do." },
    { name: "Journey mapping", text: "Each step of the approval, where it slows down and where people give up." },
    { name: "Information architecture", text: "What belongs together, what is named what, and where people will look for it." },
    { name: "Wireframes", text: "The layout in grey boxes, quick to change while the structure is still moving." },
    { name: "Design systems", text: "Reusable components and rules, so every screen in the product behaves the same way." },
    { name: "Usability review", text: "Real users try the design on real tasks before a line of production code is written." },
];

function Artefact({ i }) {
    if (i === 0) {
        const notes = [
            ["I approve on my phone between meetings.", "#FFF1B8"],
            ["I can't tell if the goods actually arrived.", "#DCEBFA"],
            ["I ask finance what the codes mean.", "#FFF1B8"],
            ["If it matches the PO, I just want to say yes.", "#DCEBFA"],
            ["I don't know which tab has the invoice PDF.", "#FFF1B8"],
            ["Twenty of them pile up by month-end.", "#DCEBFA"],
        ];
        return (
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                {notes.map(([t, c], k) => (
                    <p key={t} className="min-h-[96px] rounded-[2px] p-3 text-sm leading-snug text-[#2E3033] shadow-[0_2px_6px_rgba(0,0,0,0.08)]" style={{ background: c, transform: `rotate(${[-1.2, 0.8, -0.4, 1, -0.8, 0.5][k]}deg)` }}>
                        &ldquo;{t}&rdquo;
                    </p>
                ))}
            </div>
        );
    }
    if (i === 1) {
        const steps = [["Notified", 0], ["Open", 1], ["Find PDF", 2], ["Check PO", 2], ["Check receipt", 2], ["Approve", 1]];
        return (
            <div className="flex flex-col gap-4">
                <div className="grid grid-cols-6 gap-2">
                    {steps.map(([s, pain]) => (
                        <div key={s} className="flex flex-col items-center gap-2 text-center">
                            <span className={`h-16 w-full rounded-[4px] ${pain === 2 ? "bg-[#F9D9D6]" : pain === 1 ? "bg-[#FFF1C2]" : "bg-[#D9EBE0]"}`} />
                            <span className="text-xs leading-tight text-[#2E3033] sm:text-sm">{s}</span>
                        </div>
                    ))}
                </div>
                <p className="text-sm text-[#55595E]">Red: where approvers stall. Three of the six steps are spent looking for information.</p>
            </div>
        );
    }
    if (i === 2) {
        // The structure as the approver meets it: a section, its three
        // areas, and the invoice's four tabs in the order they are needed.
        const areas = ["Invoices", "Purchase requests", "Expenses"];
        const tabs = ["Summary", "Match to PO and receipt", "Documents", "History"];
        return (
            <div className="flex flex-col gap-4">
                <span className="w-fit rounded-[4px] bg-[#00223D] px-2.5 py-1 text-xs font-medium uppercase tracking-[0.05em] text-white">Approvals</span>
                <div className="flex flex-col">
                    <div className="flex flex-wrap gap-2">
                        {areas.map((a, k) => (
                            <span key={a} className={`rounded-ui-sm border px-4 py-2 text-sm font-medium ${k === 0 ? "border-[#004174] bg-[#004174] text-white" : "border-[#D3DAE2] bg-white text-[#2E3033]"}`}>{a}</span>
                        ))}
                    </div>
                    {/* Ties the open area to its tabs. */}
                    <span aria-hidden className="ml-[26px] h-3 w-[1.5px] bg-[#004174]" />
                    <div className="flex flex-wrap gap-x-6 gap-y-1 border-b border-[#E2E7EC]">
                        {tabs.map((t, k) => (
                            <span key={t} className={`-mb-px border-b-2 py-2 text-sm font-medium ${k === 0 ? "border-[#004174] text-[#004174]" : "border-transparent text-[#55595E]"}`}>{t}</span>
                        ))}
                    </div>
                </div>
                <div aria-hidden className="flex flex-col gap-2.5 rounded-ui-sm border border-[#E2E7EC] bg-white p-4">
                    <span className="h-3 w-[70%] rounded-[2px] bg-[#E2E7EC]" />
                    <span className="h-2.5 w-[45%] rounded-[2px] bg-[#EEF1F4]" />
                    <span className="h-2.5 w-[60%] rounded-[2px] bg-[#EEF1F4]" />
                </div>
                <p className="text-sm text-[#55595E]">Four tabs, in the order an approver needs them.</p>
            </div>
        );
    }
    if (i === 3) {
        return (
            <div className="mx-auto flex w-full max-w-[360px] flex-col gap-3 rounded-[8px] border-2 border-dashed border-[#A4A9B0] p-4">
                <span className="h-3 w-1/3 rounded-[2px] bg-[#C9CFD6]" />
                <span className="h-7 w-1/2 rounded-[2px] bg-[#A4A9B0]" />
                {[0, 1, 2].map((k) => (
                    <span key={k} className="flex items-center gap-2"><span className="size-4 rounded-[2px] bg-[#C9CFD6]" /><span className="h-3 flex-1 rounded-[2px] bg-[#E2E7EC]" /></span>
                ))}
                <span className="h-10 rounded-[4px] bg-[#E2E7EC]" />
                <span className="flex gap-2"><span className="h-10 flex-1 rounded-[4px] bg-[#8A9099]" /><span className="h-10 flex-1 rounded-[4px] border-2 border-[#A4A9B0]" /></span>
            </div>
        );
    }
    if (i === 4) {
        return (
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div className="flex flex-col gap-3">
                    <p className="text-xs text-[#55595E]">Buttons</p>
                    <div className="flex gap-2"><span className="rounded-ui-sm bg-[#0061AF] px-4 py-2 text-sm text-white">Approve</span><span className="rounded-ui-sm border border-[#C9CFD6] px-4 py-2 text-sm">Ask a question</span></div>
                    <p className="text-xs text-[#55595E]">Status</p>
                    <div className="flex flex-wrap gap-2"><Tag tone="amber">Due soon</Tag><Tag tone="green">Matched</Tag><Tag tone="blue">With you</Tag></div>
                </div>
                <div className="flex flex-col gap-3">
                    <p className="text-xs text-[#55595E]">Colour</p>
                    <div className="flex gap-2">{["#00223D", "#0061AF", "#2D8EC5", "#00794C", "#2A4361", "#F3F6F9"].map((c) => <span key={c} className="size-9 rounded-[6px] border border-[#E2E7EC]" style={{ background: c }} />)}</div>
                    <p className="text-xs text-[#55595E]">Amount</p>
                    <p className="text-2xl font-medium tabular-nums text-[#2E3033]">SAR 61,900</p>
                </div>
            </div>
        );
    }
    const rows = [["P1", true, "48 s"], ["P2", true, "35 s"], ["P3", true, "62 s"], ["P4", false, "Gave up"], ["P5", true, "41 s"]];
    return (
        <div className="flex flex-col gap-4">
            <table className="w-full text-sm">
                <thead><tr className="text-left text-xs text-[#55595E]"><th className="py-1.5 font-normal">Participant</th><th className="py-1.5 font-normal">Approved the invoice</th><th className="py-1.5 font-normal">Time</th></tr></thead>
                <tbody>
                    {rows.map(([p, ok, t]) => (
                        <tr key={p} className="border-t border-[#EEF1F4]"><td className="py-2">{p}</td><td className="py-2">{ok ? <Check className="size-4 text-[#00794C]" strokeWidth={2.5} /> : <span className="text-[#1A3454]">No</span>}</td><td className="py-2 tabular-nums text-[#55595E]">{t}</td></tr>
                    ))}
                </tbody>
            </table>
            <p className="rounded-[6px] bg-[#F1F3F5] p-3 text-sm text-[#1A3454]">Finding: P4 missed &ldquo;Ask a question&rdquo;. Next round: label it as the way to reject or query.</p>
        </div>
    );
}

export function Approach() {
    const [sel, setSel] = useState(0);
    return (
        <section id="approach" className={`${section} scroll-mt-[68px] bg-[#F3F6F9]`}>
            <div className="flex flex-col gap-10 sm:gap-12">
                <div className="flex flex-col gap-3">
                    <Heading accent="to Screens People Use" className="max-w-[560px]">From People and Process </Heading>
                    <Lead className="max-w-[767px]">
                        We use user and process understanding to shape information architecture, journeys, wireframes and
                        interface systems. Pick a stage to see what it produced for the invoice approval.
                    </Lead>
                </div>

                <div role="tablist" aria-label="Design stages" className="relative grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-6 lg:gap-0">
                    <span aria-hidden className="absolute left-0 right-0 top-[15px] hidden h-px bg-[#C9CFD6] lg:block" />
                    {STAGES.map((s, i) => (
                        <button key={s.name} type="button" role="tab" aria-selected={i === sel} onMouseEnter={() => setSel(i)} onFocus={() => setSel(i)} onClick={() => setSel(i)} className="group relative flex flex-col items-start gap-2 rounded-ui-sm p-2 text-left lg:p-0 lg:pr-4">
                            <span className={`relative z-10 grid size-8 place-items-center rounded-[6px] border-2 text-sm tabular-nums transition-colors ${i === sel ? "border-[#0061AF] bg-[#0061AF] text-white" : i < sel ? "border-[#2D8EC5] bg-white text-[#2D8EC5]" : "border-[#C9CFD6] bg-white text-[#8A9099] group-hover:border-[#2D8EC5]"}`}>{i + 1}</span>
                            <span className={`text-base font-medium leading-snug transition-colors ${i === sel ? "text-[#0061AF]" : "text-[#2E3033] group-hover:text-[#0061AF]"}`}>{s.name}</span>
                        </button>
                    ))}
                </div>

                <div className={`grid grid-cols-1 gap-8 rounded-ui-lg border border-[#D3DAE2] bg-white p-5 sm:p-8 lg:grid-cols-12 lg:gap-12 ${shadow}`}>
                    <AnimatePresence mode="wait" initial={false}>
                        <motion.div key={sel} role="tabpanel" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} transition={{ duration: 0.3, ease }} className="grid grid-cols-1 gap-8 lg:col-span-12 lg:grid-cols-12 lg:gap-12">
                            <div className="flex flex-col gap-3 lg:col-span-4">
                                <p className="text-sm text-[#55595E]">Stage {sel + 1} of {STAGES.length}</p>
                                <h3 className="text-2xl font-medium text-[#2E3033]">{STAGES[sel].name}</h3>
                                <p className="text-base font-light leading-[1.6] text-[#55595E] sm:text-lg">{STAGES[sel].text}</p>
                            </div>
                            <div className="min-h-[260px] rounded-ui-md bg-[#F8FAFC] p-5 sm:p-6 lg:col-span-8">
                                <Artefact i={sel} />
                            </div>
                        </motion.div>
                    </AnimatePresence>
                </div>
            </div>
        </section>
    );
}

// ---------------------------------------------------------------------------
// Detailed service offerings, beside a photograph of a research interview.
// ---------------------------------------------------------------------------

const OFFERINGS = [
    { name: "UX audit of an existing application", when: "People avoid the system or need constant help.", get: "Prioritised list of issues with fixes" },
    { name: "Redesign of key workflows", when: "A few journeys carry most of the work and the frustration.", get: "Tested designs for those journeys" },
    { name: "UX for a new application", when: "You are building something and want it right first time.", get: "Journeys, wireframes and final screens" },
    { name: "Design system", when: "Several teams or products need to look and behave as one.", get: "Component library and usage rules" },
    { name: "Usability testing", when: "You need evidence before you build or roll out.", get: "Findings from real users on real tasks" },
    { name: "Accessibility review", when: "The application must work for everyone, including screen-reader users.", get: "WCAG 2.2 AA review and fixes" },
];

export function Offerings() {
    return (
        <section className={`${section} bg-white`}>
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-16">
                <div className="flex flex-col gap-6 lg:col-span-5">
                    <div className="flex flex-col gap-3">
                        <Heading accent="Start Where You Are">Service Offerings That </Heading>
                        <Lead>From one troublesome screen to a design system for a whole product family.</Lead>
                    </div>
                    <Photo src={researchPhoto} alt="A designer interviewing a user about how they work" className="aspect-[4/3] lg:sticky lg:top-[calc(var(--nav-offset,0px)+32px)]" />
                </div>
                <ul className="flex flex-col border-t border-[#C9CFD6] lg:col-span-7">
                    {OFFERINGS.map((o) => (
                        <li key={o.name} className="group grid grid-cols-1 gap-2 border-b border-[#C9CFD6] py-5 sm:grid-cols-[1fr_1fr] sm:gap-8">
                            <h3 className="text-lg font-medium text-[#2E3033] transition-colors group-hover:text-[#0061AF] sm:text-xl">{o.name}</h3>
                            <div className="flex flex-col gap-1.5">
                                <p className="text-base font-light leading-[1.5] text-[#55595E]"><span className="text-[#8A9099]">Fits when: </span>{o.when}</p>
                                <p className="text-sm text-[#1C5F85]"><span className="text-[#8A9099]">You get: </span>{o.get}</p>
                            </div>
                        </li>
                    ))}
                </ul>
            </div>
        </section>
    );
}

// ---------------------------------------------------------------------------
// Benefits and outcomes: the approver's journey drawn as an ease line, before
// and after, with what we measure to prove the change.
// ---------------------------------------------------------------------------

const JOURNEY = ["Notified", "Open invoice", "Find the PDF", "Check the PO", "Check receipt", "Decide", "Approve"];
const BEFORE = [62, 40, 18, 22, 14, 38, 30];
const AFTER = [80, 84, 88, 86, 84, 82, 92];
const MEASURES = [
    ["Time to approve", "From notification to decision"],
    ["Approvals done by the approver", "Not handed to finance"],
    ["Invoices returned or reworked", "Errors caught before posting"],
    ["Support requests about the screen", "Questions to the help desk"],
];

function linePath(vals, w, h) {
    const step = w / (vals.length - 1);
    return vals.map((v, i) => `${i === 0 ? "M" : "L"}${(i * step).toFixed(1)} ${(h - (v / 100) * h).toFixed(1)}`).join(" ");
}

export function Outcomes() {
    const { active: afterStep, setActive: setAfterStep, bind } = useAutoCycle(2, 4000);
    const after = afterStep === 1;
    const setAfter = (v) => setAfterStep(v ? 1 : 0);
    const W = 640;
    const H = 200;
    const vals = after ? AFTER : BEFORE;
    return (
        <section {...bind} className={`${section} bg-[#F3F6F9]`}>
            <div className="flex flex-col gap-10 sm:gap-12">
                <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between lg:gap-16">
                    <div className="flex max-w-[680px] flex-col gap-3">
                        <Heading accent="You Can Measure">Outcomes </Heading>
                        <Lead>Easier screens show up in the numbers the business already watches. We agree the measures before design starts and check them after release.</Lead>
                    </div>
                    <div role="group" aria-label="Journey" className="inline-flex w-fit rounded-ui-sm border border-[#C9CFD6] bg-white p-1">
                        {[[false, "Before"], [true, "After"]].map(([v, l]) => (
                            <button key={l} type="button" aria-pressed={after === v} onClick={() => setAfter(v)} onMouseEnter={() => setAfter(v)} onFocus={() => setAfter(v)} className={`min-h-10 rounded-[6px] px-5 text-sm font-medium transition-colors sm:text-base ${after === v ? "bg-[#00223D] text-white" : "cursor-pointer text-[#55595E] hover:bg-[#F1F3F5] hover:text-[#00223D]"}`}>{l}</button>
                        ))}
                    </div>
                </div>

                <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-16">
                    <div className={`rounded-ui-lg border border-[#D3DAE2] bg-white p-5 sm:p-8 lg:col-span-8 ${shadow}`}>
                        <div className="mb-6 flex items-center justify-between text-sm text-[#55595E]">
                            <span>Example: the approver&apos;s journey</span>
                            <span>How easy each step feels</span>
                        </div>
                        <svg viewBox={`-60 -16 ${W + 104} ${H + 72}`} className="h-auto w-full font-switzer" role="img" aria-label={`Ease of each step, ${after ? "after" : "before"} the redesign`}>
                            {[0, 50, 100].map((g) => (
                                <line key={g} x1="0" x2={W} y1={H - (g / 100) * H} y2={H - (g / 100) * H} stroke="#EEF1F4" />
                            ))}
                            <text x="-8" y="4" fontSize="11" textAnchor="end" fill="#8A9099">Easy</text>
                            <text x="-8" y={H + 4} fontSize="11" textAnchor="end" fill="#8A9099">Hard</text>
                            <motion.path d={linePath(vals, W, H)} initial={false} animate={{ d: linePath(vals, W, H) }} transition={{ duration: 0.7, ease }} fill="none" stroke={after ? "#0061AF" : "#2A4361"} strokeWidth="2.5" strokeLinejoin="round" />
                            {vals.map((v, i) => (
                                <motion.rect key={i} initial={false} animate={{ x: i * (W / (vals.length - 1)) - 5, y: H - (v / 100) * H - 5 }} transition={{ duration: 0.7, ease }} width="10" height="10" rx="2" fill="#FFFFFF" stroke={after ? "#0061AF" : "#2A4361"} strokeWidth="2" />
                            ))}
                            {JOURNEY.map((s, i) => (
                                <text key={s} x={i * (W / (JOURNEY.length - 1))} y={H + 36} fontSize="12" textAnchor="middle" fill="#55595E">{s}</text>
                            ))}
                        </svg>
                    </div>
                    <div className="flex flex-col gap-3 lg:col-span-4">
                        <p className="text-sm text-[#55595E]">What we measure, before and after</p>
                        <ul className="flex flex-col border-t border-[#C9CFD6]">
                            {MEASURES.map(([m, d]) => (
                                <li key={m} className="flex flex-col gap-0.5 border-b border-[#C9CFD6] py-4">
                                    <span className="text-lg font-medium text-[#2E3033]">{m}</span>
                                    <span className="text-base font-light text-[#55595E]">{d}</span>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            </div>
        </section>
    );
}
