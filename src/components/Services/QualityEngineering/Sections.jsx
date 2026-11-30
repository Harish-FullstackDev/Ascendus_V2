"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Bot, Check, CircleDot } from "lucide-react";
import { ExampleLabel, Heading, Lead, Photo, Tag, ease, section, shadow } from "@/components/Services/DigitalEngineering/Common";
import reviewPhoto from "@/assets/Solutions/S4hanaOnPremise/overview.webp";

// Quality Engineering & Testing (playbook section 53). One example runs down
// the page: a release that changes how SAP sends invoices and credit notes to
// the e-invoicing platform.

// ---------------------------------------------------------------------------
// Business challenges: one defect, found at six different moments. The later
// it is found, the more people it reaches.
// ---------------------------------------------------------------------------

const MOMENTS = [
    { phase: "Requirements", who: "A reviewer reading the acceptance criteria", fix: "Add one line to the requirement", reach: "No one" },
    { phase: "Design", who: "The architect checking the field mapping", fix: "Change the design", reach: "No one" },
    { phase: "Build", who: "The developer's automated test", fix: "Change the code and run the tests again", reach: "The build team" },
    { phase: "System test", who: "The test team", fix: "Fix, retest and rerun the regression pack", reach: "The release plan" },
    { phase: "UAT", who: "Finance users in acceptance testing", fix: "Fix, retest and repeat the sign-off", reach: "Business users and the go-live date" },
    { phase: "Production", who: "The tax platform, rejecting credit notes", fix: "Hotfix, incident review, resubmit every rejected document", reach: "Customers, finance and compliance" },
];

const PROBLEMS = [
    ["Late defect discovery", "Issues surface in UAT or production, where they cost the most."],
    ["Incomplete coverage", "Testing follows the screens, not the journeys the business depends on."],
    ["Regression risk", "A change in one place quietly breaks something that used to work."],
    ["Unclear acceptance criteria", "Nobody agreed what 'done' means, so nobody can sign it off."],
];

export function Challenges() {
    const [at, setAt] = useState(5);
    const m = MOMENTS[at];
    return (
        <section className={`${section} bg-white`}>
            <div className="flex flex-col gap-10 sm:gap-12">
                <div className="flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between lg:gap-16">
                    <Heading accent="matters as much as the defect" className="max-w-[600px]">When a defect is found </Heading>
                    <Lead className="max-w-[520px]">Late defect discovery, incomplete coverage, regression risk and unclear acceptance criteria all push problems towards the end. Move the defect earlier and see who it stops reaching.</Lead>
                </div>

                <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-16">
                    <div className="flex flex-col gap-6 lg:col-span-7">
                        <ExampleLabel>Example defect: credit notes sent without a reference to the original invoice</ExampleLabel>
                        <div role="radiogroup" aria-label="Found during" className="grid grid-cols-3 gap-2 sm:grid-cols-6">
                            {MOMENTS.map((x, i) => (
                                <button key={x.phase} type="button" role="radio" aria-checked={i === at} onClick={() => setAt(i)} className="group flex flex-col gap-2 text-left">
                                    <span className="flex h-[84px] w-full items-end">
                                        <span className={`w-full rounded-[4px] transition-colors duration-300 ${i === at ? (i > 3 ? "bg-[#B26A00]" : "bg-[#0061AF]") : i < at ? "bg-[#D6E4F2]" : "bg-[#EEF1F4] group-hover:bg-[#E2E7EC]"}`} style={{ height: `${30 + i * 10}px` }} />
                                    </span>
                                    <span className={`text-sm leading-tight ${i === at ? "font-medium text-[#2E3033]" : "text-[#55595E]"}`}>{x.phase}</span>
                                </button>
                            ))}
                        </div>
                        <input type="range" min={0} max={5} value={at} onChange={(e) => setAt(Number(e.target.value))} aria-label="Phase where the defect is found" className="w-full accent-[#0061AF]" />
                        <div className={`rounded-ui-lg border bg-white p-5 sm:p-6 ${at > 3 ? "border-[#E8D3B5]" : "border-[#D3DAE2]"} ${shadow}`}>
                            <AnimatePresence mode="wait" initial={false}>
                                <motion.dl key={at} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -4 }} transition={{ duration: 0.25, ease }} className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                                    {[["Who finds it", m.who], ["What it takes to fix", m.fix], ["Who else it reaches", m.reach]].map(([k, v]) => (
                                        <div key={k} className="flex flex-col gap-1">
                                            <dt className="text-sm text-[#55595E]">{k}</dt>
                                            <dd className="text-base font-medium leading-snug text-[#2E3033]">{v}</dd>
                                        </div>
                                    ))}
                                </motion.dl>
                            </AnimatePresence>
                        </div>
                    </div>
                    <ul className="flex flex-col border-t border-[#E2E7EC] lg:col-span-5">
                        {PROBLEMS.map(([t, d]) => (
                            <li key={t} className="flex flex-col gap-1 border-b border-[#E2E7EC] py-4">
                                <h3 className="text-lg font-medium text-[#2E3033]">{t}</h3>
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
// Solution and capabilities: test scope built around business-critical
// journeys. A coverage matrix for the example release; picking a journey
// explains its risk and whether its checks are worth automating.
// ---------------------------------------------------------------------------

const TYPES = ["Functional", "Integration", "Regression", "UAT", "Performance"];
// 2 required, 1 recommended, 0 not needed
const JOURNEYS = [
    { name: "Create an invoice in SAP", risk: "Medium", plan: [2, 1, 2, 1, 0], auto: true, why: "Changed screens and validation, used hundreds of times a day.", autoWhy: "Runs in every release, so automated checks pay back quickly." },
    { name: "Send to the tax platform and get cleared", risk: "High", plan: [2, 2, 2, 2, 1], auto: true, why: "The integration this release changes. A failure stops invoicing.", autoWhy: "API-level checks run on every build against the test platform." },
    { name: "Handle a rejection", risk: "High", plan: [2, 2, 1, 2, 0], auto: false, why: "Rare, but when it happens finance needs a clear path to fix and resend.", autoWhy: "Too varied to automate well; tested manually with prepared cases." },
    { name: "Issue a credit note", risk: "High", plan: [2, 2, 2, 2, 0], auto: true, why: "Where the example defect lives: the reference to the original invoice.", autoWhy: "A stable rule, ideal for an automated regression check." },
    { name: "Month-end tax report", risk: "Medium", plan: [1, 1, 2, 2, 1], auto: false, why: "Reads everything above; errors show up as totals that do not match.", autoWhy: "Run once a month; reconciliation by finance in UAT is the better check." },
];

export function Coverage() {
    const [sel, setSel] = useState(3);
    const j = JOURNEYS[sel];
    return (
        <section id="coverage" className={`${section} scroll-mt-[68px] bg-[#F3F6F9]`}>
            <div className="flex flex-col gap-10 sm:gap-12">
                <div className="flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between lg:gap-16">
                    <Heading accent="business-critical journeys" className="max-w-[560px]">Test scope built around </Heading>
                    <Lead className="max-w-[540px]">We define test scope around the journeys the business cannot afford to break, then coordinate the right testing for each: functional, integration, regression, UAT and performance.</Lead>
                </div>

                <div className={`grid grid-cols-1 gap-8 rounded-ui-lg border border-[#D3DAE2] bg-white p-5 sm:p-8 lg:grid-cols-12 lg:gap-10 ${shadow}`}>
                    <div className="flex flex-col gap-3 lg:col-span-8">
                        <ExampleLabel>Example: test plan for the e-invoicing release</ExampleLabel>
                        <div className="overflow-x-auto">
                            <table className="w-full min-w-[560px] border-collapse text-sm">
                                <thead>
                                    <tr className="text-left text-[#55595E]">
                                        <th className="py-2 pr-3 font-normal">Journey</th>
                                        <th className="px-2 py-2 font-normal">Risk</th>
                                        {TYPES.map((t) => <th key={t} className="px-2 py-2 text-center font-normal">{t}</th>)}
                                        <th className="px-2 py-2 text-center font-normal">Automate</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {JOURNEYS.map((row, r) => (
                                        <tr key={row.name} onClick={() => setSel(r)} onMouseEnter={() => setSel(r)} className={`cursor-pointer border-t border-[#EEF1F4] transition-colors ${r === sel ? "bg-[#F3F7FB]" : "hover:bg-[#F8FAFC]"}`}>
                                            <td className="py-3 pr-3">
                                                <button type="button" onClick={() => setSel(r)} aria-pressed={r === sel} className={`text-left font-medium ${r === sel ? "text-[#0061AF]" : "text-[#2E3033]"}`}>{row.name}</button>
                                            </td>
                                            <td className="px-2 py-3"><Tag tone={row.risk === "High" ? "amber" : "grey"}>{row.risk}</Tag></td>
                                            {row.plan.map((v, c) => (
                                                <td key={c} className="px-2 py-3">
                                                    <span aria-label={["Not needed", "Recommended", "Required"][v]} className={`mx-auto block h-5 w-full max-w-[56px] rounded-[3px] ${v === 2 ? "bg-[#004174]" : v === 1 ? "bg-[#9CC4E6]" : "border border-dashed border-[#D3DAE2]"}`} />
                                                </td>
                                            ))}
                                            <td className="px-2 py-3 text-center">{row.auto ? <Bot aria-label="Automate" className="mx-auto size-4 text-[#0061AF]" /> : <span className="text-[#A4A9B0]">–</span>}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                        <div className="flex flex-wrap gap-5 pt-2 text-sm text-[#55595E]">
                            <span className="flex items-center gap-2"><span aria-hidden className="h-3 w-6 rounded-[2px] bg-[#004174]" /> Required</span>
                            <span className="flex items-center gap-2"><span aria-hidden className="h-3 w-6 rounded-[2px] bg-[#9CC4E6]" /> Recommended</span>
                            <span className="flex items-center gap-2"><Bot aria-hidden className="size-4 text-[#0061AF]" /> Automation opportunity</span>
                        </div>
                    </div>
                    <div aria-live="polite" className="flex flex-col gap-5 rounded-ui-md bg-[#F8FAFC] p-5 lg:col-span-4">
                        <AnimatePresence mode="wait" initial={false}>
                            <motion.div key={sel} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.25, ease }} className="flex flex-col gap-5">
                                <p className="text-lg font-medium leading-snug text-[#2E3033]">{j.name}</p>
                                <div><p className="text-sm text-[#55595E]">Why this risk</p><p className="mt-1 text-base leading-[1.5] text-[#2E3033]">{j.why}</p></div>
                                <div><p className="text-sm text-[#55595E]">{j.auto ? "Worth automating" : "Keep manual"}</p><p className="mt-1 text-base leading-[1.5] text-[#2E3033]">{j.autoWhy}</p></div>
                            </motion.div>
                        </AnimatePresence>
                    </div>
                </div>
            </div>
        </section>
    );
}

// ---------------------------------------------------------------------------
// Detailed service offerings, as a grid with a photograph of a review session.
// ---------------------------------------------------------------------------

const OFFERINGS = [
    { name: "Test strategy and planning", text: "Scope, risk, environments, data and entry and exit criteria, agreed before testing starts." },
    { name: "Functional and integration testing", text: "Each journey checked end to end, across SAP and the systems around it." },
    { name: "Regression testing", text: "A maintained pack that proves existing processes still work after every change." },
    { name: "UAT coordination", text: "Scripts, scheduling and support for business users, through to formal sign-off." },
    { name: "Defect tracking and triage", text: "One list, clear severities, owners and retests, reported as the release progresses." },
    { name: "Automation opportunities", text: "Where automated checks will pay back, and where manual testing is the better choice." },
    { name: "Performance testing", text: "Volume and response checks for the moments that peak, such as month-end." },
];

export function Offerings() {
    return (
        <section className={`${section} bg-white`}>
            <div className="flex flex-col gap-10">
                <div className="flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between lg:gap-16">
                    <Heading accent="one project or every release" className="max-w-[560px]">Testing services for </Heading>
                    <Lead className="max-w-[540px]">Take one service for a single go-live, or the full set as an ongoing part of how you deliver.</Lead>
                </div>
                <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                    <li className="sm:col-span-2 lg:row-span-2">
                        <Photo src={reviewPhoto} alt="Two colleagues reviewing test results on screen" className="h-full min-h-[260px]" />
                    </li>
                    {OFFERINGS.map((o) => (
                        <li key={o.name} className="group flex flex-col gap-2 rounded-ui-md border border-[#D3DAE2] bg-white p-5 transition-colors hover:border-[#2D8EC5]">
                            <CircleDot aria-hidden strokeWidth={1.75} className="size-5 text-[#1C5F85]" />
                            <h3 className="text-lg font-medium leading-snug text-[#2E3033] transition-colors group-hover:text-[#0061AF]">{o.name}</h3>
                            <p className="text-base font-light leading-[1.5] text-[#55595E]">{o.text}</p>
                        </li>
                    ))}
                </ul>
            </div>
        </section>
    );
}

// ---------------------------------------------------------------------------
// Benefits and outcomes: the release readiness board. Each fix-and-retest round
// moves the criteria; the decision turns to go only when all are met.
// ---------------------------------------------------------------------------

const ROUNDS = [
    { journeys: 44, critical: 2, high: 5, criteria: 3, regression: false },
    { journeys: 47, critical: 1, high: 2, criteria: 4, regression: false },
    { journeys: 48, critical: 0, high: 1, criteria: 5, regression: true },
];

export function Readiness() {
    const [r, setR] = useState(0);
    const s = ROUNDS[r];
    const rows = [
        ["Business journeys passed", `${s.journeys} of 48`, s.journeys === 48],
        ["Open critical defects", String(s.critical), s.critical === 0],
        ["Open high defects", s.high === 1 ? "1, with an agreed workaround" : String(s.high), s.high <= 1],
        ["Acceptance criteria signed off", `${s.criteria} of 5`, s.criteria === 5],
        ["Regression pack", s.regression ? "Passed" : "Not yet run on the final build", s.regression],
    ];
    const go = rows.every((x) => x[2]);
    return (
        <section className={`${section} bg-[#F3F6F9]`}>
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-16">
                <div className="flex flex-col gap-6 lg:col-span-5">
                    <div className="flex flex-col gap-3">
                        <Heading accent="not a feeling">Release with evidence, </Heading>
                        <Lead>The outcome of quality engineering is a release decision everyone can stand behind: fewer surprises in production, go-lives that land on the planned date, and sign-off based on agreed criteria.</Lead>
                    </div>
                    <ul className="flex flex-col gap-3">
                        {["Defects found where they are cheapest to fix", "Releases that keep to the plan", "Sign-off against criteria agreed at the start"].map((t) => (
                            <li key={t} className="flex items-start gap-3 text-base text-[#2E3033] sm:text-lg"><Check aria-hidden className="mt-1 size-5 shrink-0 text-[#0061AF]" strokeWidth={2.25} />{t}</li>
                        ))}
                    </ul>
                </div>
                <div className="flex flex-col gap-3 lg:col-span-7">
                    <ExampleLabel>Example: readiness board for the e-invoicing release</ExampleLabel>
                    <div className={`overflow-hidden rounded-ui-lg border border-[#D3DAE2] bg-white ${shadow}`}>
                        <div className="flex items-center justify-between gap-4 border-b border-[#E2E7EC] px-5 py-4">
                            <span className="font-medium text-[#2E3033]">Go-live decision</span>
                            <motion.span key={String(go)} initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className={`rounded-[4px] px-3 py-1 text-sm font-medium ${go ? "bg-[#1C7A4A] text-white" : "bg-[#FDF3E3] text-[#8A5300]"}`}>
                                {go ? "Go" : "Not yet"}
                            </motion.span>
                        </div>
                        <ul>
                            {rows.map(([k, v, ok]) => (
                                <li key={k} className="flex items-center justify-between gap-4 border-b border-[#EEF1F4] px-5 py-3.5 last:border-0">
                                    <span className="text-base text-[#2E3033]">{k}</span>
                                    <span className={`flex items-center gap-2 text-right text-sm font-medium ${ok ? "text-[#1C7A4A]" : "text-[#8A5300]"}`}>
                                        {ok && <Check className="size-4" strokeWidth={2.5} />}{v}
                                    </span>
                                </li>
                            ))}
                        </ul>
                        <div className="flex items-center justify-between gap-4 border-t border-[#E2E7EC] bg-[#F8FAFC] px-5 py-4">
                            <span className="text-sm text-[#55595E]">Test round {r + 1} of {ROUNDS.length}</span>
                            {r < ROUNDS.length - 1 ? (
                                <button type="button" onClick={() => setR(r + 1)} className="inline-flex min-h-11 items-center rounded-ui-sm bg-[#0061AF] px-5 text-sm font-medium text-white transition-[background-color,transform] hover:-translate-y-0.5 hover:bg-[#004174] active:scale-[0.98]">Fix and retest</button>
                            ) : (
                                <button type="button" onClick={() => setR(0)} className="min-h-11 px-2 text-sm text-[#0061AF] underline-offset-4 hover:underline">Start again</button>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
