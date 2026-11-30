"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check, ChevronDown, FileText, Paperclip, Search } from "lucide-react";
import { ExampleLabel, Heading, Lead, Photo, Tag, ease, section, shadow } from "@/components/Services/DigitalEngineering/Common";
import researchPhoto from "@/assets/Services/UiUxDesign/user-research.jpg";

// UI/UX Design (playbook section 51). One example runs down the page: a
// manager approving a supplier invoice in a finance system.

// ---------------------------------------------------------------------------
// Business challenges: the same approval screen as built around the system,
// then redesigned around the task. The counts come from the two drawings.
// ---------------------------------------------------------------------------

const PROBLEMS = [
    { title: "Confusing navigation", text: "Seven tabs, and the one thing the approver needs is on the fourth." },
    { title: "Lengthy workflows", text: "Simulate, read the messages, then post: four actions to say yes." },
    { title: "Inconsistent interfaces", text: "Two date formats and three button styles on one screen." },
    { title: "Low adoption", text: "Approvers ask finance to approve for them, so the control is lost." },
];

const FIELDS = [
    ["CoCd", "1000"], ["Vendor", "200145"], ["Doc. date", "02.11.2026"], ["Pmnt terms", "ZB30"], ["Bus. area", "0001"], ["Ref. doc", "4500018231"],
    ["Tax code", "V1"], ["Cost ctr", "41000"], ["G/L acct", "400000"], ["Baseline", "2026-11-02"], ["Amount", "61,900.00"], ["Currency", "SAR"],
    ["Pmt block", "A"], ["Pmt method", "T"], ["Part. bank", "BK01"], ["Assignment", "—"], ["Text", "CHILLER PARTS Q4"], ["Plant", "1100"],
];
const TABS = ["Basic data", "Payment", "Details", "Tax", "Contacts", "Notes", "Attachments"];

function Pin({ n, className }) {
    return <span aria-hidden className={`absolute z-10 grid size-6 place-items-center rounded-[4px] bg-[#B26A00] text-xs font-medium text-white shadow-[0_2px_6px_rgba(0,0,0,0.2)] ${className}`}>{n}</span>;
}

function AsBuilt() {
    return (
        <div className="flex h-full flex-col bg-[#EEF0F2] text-[11px] text-[#333]">
            <div className="flex items-center gap-2 bg-[#DADDE1] px-3 py-1.5">
                <span className="font-medium">Invoice Verification: Display Document 5105600831</span>
                <span className="ml-auto hidden text-[#666] sm:inline">FY 2026</span>
            </div>
            <div className="relative flex gap-px overflow-hidden border-b border-[#C4C8CC] bg-[#C4C8CC] px-2 pt-1.5">
                {TABS.map((t, i) => (
                    <span key={t} className={`whitespace-nowrap px-2 py-1 ${i === 0 ? "bg-white" : "bg-[#E3E6E9] text-[#555]"}`}>{t}</span>
                ))}
                <Pin n={1} className="right-2 top-0.5" />
            </div>
            <div className="relative grid flex-1 grid-cols-2 content-start gap-x-3 gap-y-1.5 bg-white p-3 sm:grid-cols-3">
                {FIELDS.map(([k, v], i) => (
                    <label key={k} className={`flex items-center gap-1.5 ${i > 11 ? "hidden sm:flex" : ""}`}>
                        <span className="w-[62px] shrink-0 truncate text-[#666]">{k}</span>
                        <span className="flex-1 truncate border border-[#B9BEC4] bg-[#FAFAFA] px-1 py-0.5 font-mono text-[10px]">{v}</span>
                    </label>
                ))}
                <Pin n={3} className="left-[84px] top-[28px]" />
            </div>
            <div className="relative flex flex-wrap gap-1.5 border-t border-[#C4C8CC] bg-[#E3E6E9] p-2">
                {["Hold", "Park", "Simulate", "Messages", "Post", "Cancel"].map((b, i) => (
                    <span key={b} className={`px-2 py-1 ${i === 4 ? "bg-[#4A6FA5] text-white" : i === 2 ? "border border-[#888] bg-white" : "bg-[#CDD1D5]"}`}>{b}</span>
                ))}
                <Pin n={2} className="-top-3 left-[150px]" />
            </div>
            <div className="relative flex items-center justify-between bg-[#FFF4D6] px-3 py-1.5 text-[#7A5B00]">
                <span>23 invoices waiting for approval</span>
                <Pin n={4} className="-top-3 right-3" />
            </div>
        </div>
    );
}

function Redesigned() {
    return (
        <div className="flex h-full flex-col bg-[#F3F6F9] p-4 text-[#2E3033]">
            <div className="flex flex-1 flex-col gap-4 rounded-ui-md border border-[#D3DAE2] bg-white p-5">
                <div className="flex items-start justify-between gap-3">
                    <div>
                        <p className="text-xs text-[#55595E]">Invoice to approve</p>
                        <p className="mt-0.5 text-base font-medium">Gulf Cooling Supplies</p>
                    </div>
                    <Tag tone="amber">Due in 6 days</Tag>
                </div>
                <p className="text-[28px] font-medium tabular-nums leading-none">SAR 61,900</p>
                <ul className="flex flex-col gap-2 text-sm">
                    {["Matches purchase order 4500018231", "Goods received on 30 October", "Within your approval limit"].map((t) => (
                        <li key={t} className="flex items-center gap-2"><Check className="size-4 text-[#1C7A4A]" strokeWidth={2.5} />{t}</li>
                    ))}
                </ul>
                <div className="flex items-center gap-2 rounded-[8px] bg-[#F8FAFC] p-2.5 text-sm text-[#55595E]"><Paperclip className="size-4" /> Invoice PDF, 2 pages</div>
                <div className="mt-auto flex gap-2">
                    <span className="flex min-h-11 flex-1 items-center justify-center rounded-ui-sm bg-[#0061AF] text-sm font-medium text-white">Approve</span>
                    <span className="flex min-h-11 flex-1 items-center justify-center rounded-ui-sm border border-[#C9CFD6] text-sm font-medium">Ask a question</span>
                </div>
            </div>
        </div>
    );
}

export function Challenges() {
    const [after, setAfter] = useState(false);
    const counts = [
        ["Fields on screen", "18", "6"],
        ["Tabs to search", "7", "0"],
        ["Actions to approve", "4", "1"],
    ];
    return (
        <section className={`${section} bg-white`}>
            <div className="flex flex-col gap-10 sm:gap-12">
                <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between lg:gap-16">
                    <div className="flex max-w-[700px] flex-col gap-3">
                        <Heading accent="not the task">When the screen shows the system, </Heading>
                        <Lead>
                            Enterprise software can reflect system complexity rather than the user&apos;s actual task. Here is
                            one approval screen, as built and as redesigned.
                        </Lead>
                    </div>
                    <div role="group" aria-label="Screen version" className="inline-flex w-fit rounded-ui-sm border border-[#C9CFD6] bg-white p-1">
                        {[
                            [false, "As built"],
                            [true, "Redesigned"],
                        ].map(([v, l]) => (
                            <button key={l} type="button" aria-pressed={after === v} onClick={() => setAfter(v)} className={`min-h-10 rounded-[6px] px-5 text-sm font-medium transition-colors sm:text-base ${after === v ? "bg-[#00223D] text-white" : "text-[#55595E] hover:text-[#2E3033]"}`}>
                                {l}
                            </button>
                        ))}
                    </div>
                </div>

                <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-16">
                    <ol className="flex flex-col border-t border-[#E2E7EC] lg:col-span-5">
                        {PROBLEMS.map((p, i) => (
                            <li key={p.title} className="flex gap-4 border-b border-[#E2E7EC] py-4">
                                <span aria-hidden className={`mt-0.5 grid size-6 shrink-0 place-items-center rounded-[4px] text-xs font-medium text-white transition-colors duration-300 ${after ? "bg-[#1C7A4A]" : "bg-[#B26A00]"}`}>
                                    {after ? <Check className="size-3.5" strokeWidth={3} /> : i + 1}
                                </span>
                                <div className="flex flex-col gap-1">
                                    <h3 className="text-lg font-medium text-[#2E3033]">{p.title}</h3>
                                    <p className="text-base font-light leading-[1.5] text-[#55595E]">{p.text}</p>
                                </div>
                            </li>
                        ))}
                    </ol>

                    <div className="flex flex-col gap-4 lg:col-span-7">
                        <ExampleLabel>Example: approving a supplier invoice</ExampleLabel>
                        <div className={`relative h-[380px] overflow-hidden rounded-ui-lg border border-[#D3DAE2] ${shadow}`}>
                            <AnimatePresence mode="wait" initial={false}>
                                <motion.div key={String(after)} initial={{ opacity: 0, scale: 0.985 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.985 }} transition={{ duration: 0.35, ease }} className="absolute inset-0">
                                    {after ? <Redesigned /> : <AsBuilt />}
                                </motion.div>
                            </AnimatePresence>
                        </div>
                        <dl className="grid grid-cols-3 gap-px overflow-hidden rounded-ui-md border border-[#E2E7EC] bg-[#E2E7EC]">
                            {counts.map(([k, b, a]) => (
                                <div key={k} className="flex flex-col gap-1 bg-white p-3 sm:p-4">
                                    <dt className="text-xs text-[#55595E] sm:text-sm">{k}</dt>
                                    <dd className={`text-xl font-medium tabular-nums transition-colors ${after ? "text-[#1C7A4A]" : "text-[#8A5300]"}`}>{after ? a : b}</dd>
                                </div>
                            ))}
                        </dl>
                    </div>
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
                            <span className={`h-16 w-full rounded-[4px] ${pain === 2 ? "bg-[#F9D9D6]" : pain === 1 ? "bg-[#FFF1C2]" : "bg-[#DDF0DF]"}`} />
                            <span className="text-xs leading-tight text-[#2E3033] sm:text-sm">{s}</span>
                        </div>
                    ))}
                </div>
                <p className="text-sm text-[#55595E]">Red: where approvers stall. Three of the six steps are spent looking for information.</p>
            </div>
        );
    }
    if (i === 2) {
        const tree = [
            ["Approvals", 0], ["Invoices", 1], ["Summary", 2], ["Match to PO and receipt", 2], ["Documents", 2], ["History", 2], ["Purchase requests", 1], ["Expenses", 1],
        ];
        return (
            <ul className="flex flex-col gap-1.5 font-medium">
                {tree.map(([t, d]) => (
                    <li key={t} className="flex items-center gap-2 text-sm text-[#2E3033]" style={{ paddingLeft: d * 28 }}>
                        {d > 0 && <span aria-hidden className="h-px w-4 bg-[#A4A9B0]" />}
                        <span className={`rounded-[4px] border px-2.5 py-1 ${d === 0 ? "border-[#004174] bg-[#004174] text-white" : d === 1 ? "border-[#2D8EC5] bg-[#E8F1FA]" : "border-[#D3DAE2] bg-white font-normal"}`}>{t}</span>
                    </li>
                ))}
            </ul>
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
                    <div className="flex gap-2">{["#00223D", "#0061AF", "#2D8EC5", "#1C7A4A", "#B26A00", "#F3F6F9"].map((c) => <span key={c} className="size-9 rounded-[6px] border border-[#E2E7EC]" style={{ background: c }} />)}</div>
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
                        <tr key={p} className="border-t border-[#EEF1F4]"><td className="py-2">{p}</td><td className="py-2">{ok ? <Check className="size-4 text-[#1C7A4A]" strokeWidth={2.5} /> : <span className="text-[#8A5300]">No</span>}</td><td className="py-2 tabular-nums text-[#55595E]">{t}</td></tr>
                    ))}
                </tbody>
            </table>
            <p className="rounded-[6px] bg-[#FDF3E3] p-3 text-sm text-[#6B4A1A]">Finding: P4 missed &ldquo;Ask a question&rdquo;. Next round: label it as the way to reject or query.</p>
        </div>
    );
}

export function Approach() {
    const [sel, setSel] = useState(0);
    return (
        <section id="approach" className={`${section} scroll-mt-[68px] bg-[#F3F6F9]`}>
            <div className="flex flex-col gap-10 sm:gap-12">
                <div className="flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between lg:gap-16">
                    <Heading accent="to screens people use" className="max-w-[560px]">From people and process </Heading>
                    <Lead className="max-w-[540px]">
                        We use user and process understanding to shape information architecture, journeys, wireframes and
                        interface systems. Pick a stage to see what it produced for the invoice approval.
                    </Lead>
                </div>

                <div role="tablist" aria-label="Design stages" className="relative grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-6 lg:gap-0">
                    <span aria-hidden className="absolute left-0 right-0 top-[15px] hidden h-px bg-[#C9CFD6] lg:block" />
                    {STAGES.map((s, i) => (
                        <button key={s.name} type="button" role="tab" aria-selected={i === sel} onClick={() => setSel(i)} className="group relative flex flex-col items-start gap-2 rounded-ui-sm p-2 text-left lg:p-0 lg:pr-4">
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
                        <Heading accent="start where you are">Service offerings that </Heading>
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
    const [after, setAfter] = useState(true);
    const W = 640;
    const H = 200;
    const vals = after ? AFTER : BEFORE;
    return (
        <section className={`${section} bg-[#F3F6F9]`}>
            <div className="flex flex-col gap-10 sm:gap-12">
                <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between lg:gap-16">
                    <div className="flex max-w-[680px] flex-col gap-3">
                        <Heading accent="you can measure">Outcomes </Heading>
                        <Lead>Easier screens show up in the numbers the business already watches. We agree the measures before design starts and check them after release.</Lead>
                    </div>
                    <div role="group" aria-label="Journey" className="inline-flex w-fit rounded-ui-sm border border-[#C9CFD6] bg-white p-1">
                        {[[false, "Before"], [true, "After"]].map(([v, l]) => (
                            <button key={l} type="button" aria-pressed={after === v} onClick={() => setAfter(v)} className={`min-h-10 rounded-[6px] px-5 text-sm font-medium transition-colors sm:text-base ${after === v ? "bg-[#00223D] text-white" : "text-[#55595E] hover:text-[#2E3033]"}`}>{l}</button>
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
                            <motion.path d={linePath(vals, W, H)} initial={false} animate={{ d: linePath(vals, W, H) }} transition={{ duration: 0.7, ease }} fill="none" stroke={after ? "#0061AF" : "#B26A00"} strokeWidth="2.5" strokeLinejoin="round" />
                            {vals.map((v, i) => (
                                <motion.rect key={i} initial={false} animate={{ x: i * (W / (vals.length - 1)) - 5, y: H - (v / 100) * H - 5 }} transition={{ duration: 0.7, ease }} width="10" height="10" rx="2" fill="#FFFFFF" stroke={after ? "#0061AF" : "#B26A00"} strokeWidth="2" />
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
