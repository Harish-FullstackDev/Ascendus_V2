"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowDown, ArrowRight, ArrowUp, Bot, Bug, Check, CircleDollarSign, ClipboardCheck, ClipboardList, Database, Gauge, Hand, Hash, Info, RefreshCcw, TimerOff, UserCheck, Workflow } from "lucide-react";
import { Heading, Lead, Photo, ease, section, shadow } from "@/components/Services/DigitalEngineering/Common";
import reviewPhoto from "@/assets/Solutions/S4hanaOnPremise/overview.webp";

// Quality Engineering & Testing (playbook section 53). One example runs down
// the page: a release that changes how SAP sends invoices and credit notes to
// the e-invoicing platform.

// ---------------------------------------------------------------------------
// Business challenges: one defect, found at six different moments, drawn as
// rising bars (cheap to fix on the left, costly on the right). Hovering or
// choosing a bar says who finds it there, what the fix takes and who else it
// reaches. Three problem cards sit under the chart. Bar heights show the
// direction only; no cost multiple is claimed.
// ---------------------------------------------------------------------------

const MOMENTS = [
    { phase: "Requirements", short: "Reqs", who: "A reviewer reading the acceptance criteria", fix: "Add one line to the requirement", reach: "No one", bar: "#D6E4F2", h: 16 },
    { phase: "Design", who: "The architect checking the field mapping", fix: "Change the design", reach: "No one", bar: "#D3E5FB", h: 28 },
    { phase: "Build", who: "The developer's automated test", fix: "Change the code and run the tests again", reach: "The build team", bar: "#BFD9F7", h: 42 },
    { phase: "System test", short: "Test", who: "The test team", fix: "Fix, retest and rerun the regression pack", reach: "The release plan", bar: "#46607E", h: 62 },
    { phase: "UAT", who: "Finance users in acceptance testing", fix: "Fix, retest and repeat the sign-off", reach: "Business users and the go-live date", bar: "#003D6E", h: 82 },
    { phase: "Production", short: "Live", who: "The tax platform, rejecting credit notes", fix: "Hotfix, incident review, resubmit every rejected document", reach: "Customers, finance and compliance", bar: "#B5491E", h: 100 },
];

const PROBLEMS = [
    { icon: TimerOff, title: "Late discovery", text: "Issues surface in live operations or at final audit, when the fix is urgent and expensive.", tone: "text-[#004174]" },
    { icon: Hash, title: "Incomplete coverage", text: "Testing checks components one by one but misses the seams between systems.", tone: "text-[#004174]" },
    { icon: CircleDollarSign, title: "Regression risk", text: "A routine update quietly breaks something downstream in a finance workflow.", tone: "text-[#B5491E]" },
];

export function Challenges() {
    const [at, setAt] = useState(5);
    const m = MOMENTS[at];
    const late = at === MOMENTS.length - 1;
    return (
        <section className={`${section} bg-white`}>
            <div className="flex flex-col gap-10 sm:gap-12">
                <div className="grid grid-cols-1 items-start gap-4 lg:grid-cols-12 lg:gap-12">
                    <Heading accent="Matters as Much as the Defect" className="lg:col-span-6">When a Defect Is Found </Heading>
                    <Lead className="max-w-[640px] lg:col-span-6 lg:pt-2">
                        Late defect discovery, incomplete coverage and unclear acceptance criteria all push problems towards the end. Move the defect earlier and see who it stops reaching.
                    </Lead>
                </div>

                <div className="flex flex-col gap-6 rounded-ui-lg border border-[#E2E7EC] bg-[#F3F6F9] p-5 sm:gap-8 sm:p-8">
                    <div className="relative">
                        {/* What finding it at the chosen moment means; sits in the open top-left of the chart. */}
                        <div aria-live="polite" className="mb-6 flex max-w-[520px] flex-col gap-2 lg:absolute lg:left-0 lg:top-0 lg:mb-0">
                            <p className="text-sm text-[#55595E]">Example defect: credit notes sent without a reference to the original invoice</p>
                            <AnimatePresence mode="wait" initial={false}>
                                <motion.dl key={at} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -4 }} transition={{ duration: 0.25, ease }} className="flex flex-col gap-1.5 text-sm sm:text-base">
                                    <div className="flex gap-2">
                                        <dt className="shrink-0 text-[#55595E]">Found in {m.phase.toLowerCase()} by:</dt>
                                        <dd className="font-medium text-[#2E3033]">{m.who}</dd>
                                    </div>
                                    <div className="flex gap-2">
                                        <dt className="shrink-0 text-[#55595E]">The fix:</dt>
                                        <dd className="font-medium text-[#2E3033]">{m.fix}</dd>
                                    </div>
                                    <div className="flex gap-2">
                                        <dt className="shrink-0 text-[#55595E]">It reaches:</dt>
                                        <dd className={`font-medium ${late ? "text-[#B5491E]" : "text-[#2E3033]"}`}>{m.reach}</dd>
                                    </div>
                                </motion.dl>
                            </AnimatePresence>
                        </div>

                        <div role="radiogroup" aria-label="Where the defect is found" className="grid grid-cols-6 items-end gap-2 border-b border-[#D5DBE1] sm:gap-6 lg:gap-10">
                            {MOMENTS.map((x, i) => {
                                const on = i === at;
                                return (
                                    <button
                                        key={x.phase}
                                        type="button"
                                        role="radio"
                                        aria-checked={on}
                                        onClick={() => setAt(i)}
                                        onMouseEnter={() => setAt(i)}
                                        onFocus={() => setAt(i)}
                                        className="group flex flex-col items-center gap-2 pb-2"
                                    >
                                        <span className="flex h-[150px] w-full items-end justify-center sm:h-[260px]">
                                            <span
                                                className={`w-full max-w-[80px] rounded-t-[6px] transition-[transform,box-shadow,opacity] duration-300 ${on ? "-translate-y-1 shadow-[0_10px_24px_-10px_rgba(0,34,61,0.45)]" : "opacity-90 group-hover:opacity-100"}`}
                                                style={{ height: `${x.h}%`, backgroundColor: x.bar }}
                                            />
                                        </span>
                                        <span className={`text-center text-xs leading-tight sm:text-sm ${i === MOMENTS.length - 1 ? "text-[#B5491E]" : "text-[#2E3033]"} ${on ? "font-semibold" : "font-medium"}`}><span className="sm:hidden">{x.short ?? x.phase}</span><span className="hidden sm:inline">{x.phase}</span></span>
                                    </button>
                                );
                            })}
                        </div>
                    </div>

                    <div className="flex flex-col items-start gap-2 text-sm sm:flex-row sm:items-center sm:justify-between sm:gap-4">
                        <span className="flex items-center gap-1.5 text-[#004174]">
                            <ArrowDown aria-hidden strokeWidth={2} className="size-4" />
                            Cheaper to fix
                        </span>
                        <span className="flex items-center gap-1.5 text-[#B5491E]">
                            Costlier to fix, and it reaches more people
                            <ArrowUp aria-hidden strokeWidth={2} className="size-4" />
                        </span>
                    </div>

                    <ul className="grid grid-cols-1 gap-3 md:grid-cols-3 md:gap-4">
                        {PROBLEMS.map((p) => {
                            const Icon = p.icon;
                            return (
                                <li key={p.title} className="flex flex-col gap-2 rounded-ui-md border border-[#E2E7EC] bg-white p-4 sm:p-5">
                                    <h3 className={`flex items-center gap-2 text-base font-medium sm:text-lg ${p.tone}`}>
                                        <Icon aria-hidden strokeWidth={1.75} className="size-5 shrink-0" />
                                        {p.title}
                                    </h3>
                                    <p className="text-sm leading-[1.55] text-[#55595E]">{p.text}</p>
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
// Solution and capabilities: test scope built around business-critical
// journeys. One plan card for the example release: each journey with the test
// types it needs and whether its checks are automated or run by hand.
// ---------------------------------------------------------------------------

const JOURNEYS = [
    { name: "Send to the tax platform and get cleared", tests: ["Functional", "Integration", "Regression", "UAT"], auto: true },
    { name: "Handle a rejection", tests: ["Functional", "Integration", "UAT"], auto: false },
    { name: "Issue a credit note", tests: ["Functional", "Integration", "Regression", "UAT"], auto: true },
    { name: "Create an invoice in SAP", tests: ["Functional", "Regression"], auto: true },
];

export function Coverage() {
    return (
        <section id="coverage" className={`${section} scroll-mt-[68px] bg-[#F3F6F9]`}>
            <div className="flex flex-col gap-10 sm:gap-12">
                <div className="flex flex-col gap-3">
                    <Heading accent="Business-Critical Journeys" className="max-w-[560px]">Test Scope Built Around </Heading>
                    <Lead className="max-w-[767px]">We define test scope around the journeys the business cannot afford to break, then coordinate the right testing for each: functional, integration, regression, UAT and performance.</Lead>
                </div>

                <div className={`overflow-hidden rounded-ui-lg border border-[#D3DAE2] bg-white ${shadow}`}>
                    <div className="flex flex-col gap-1 border-b border-[#E2E7EC] px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
                        <p className="flex items-center gap-2.5 text-sm font-medium text-[#2E3033]">
                            <ClipboardCheck aria-hidden strokeWidth={1.75} className="size-4 text-[#0061AF]" />
                            Illustrative test plan for the e-invoicing release
                        </p>
                        <p className="text-sm text-[#55595E]">Test types each journey needs</p>
                    </div>

                    <ul className="divide-y divide-[#E2E7EC]">
                        {JOURNEYS.map((row) => (
                            <li key={row.name} className="grid grid-cols-1 items-center gap-3 px-5 py-4 transition-colors duration-300 hover:bg-[#F8FAFC] sm:px-6 md:grid-cols-[minmax(0,5fr)_minmax(0,6fr)_160px] md:gap-6">
                                <h3 className="text-base font-medium text-[#2E3033] sm:text-lg">{row.name}</h3>
                                <ul aria-label="Test types" className="flex flex-wrap gap-2">
                                    {row.tests.map((t) => (
                                        <li key={t} className="inline-flex items-center gap-1.5 rounded-[4px] bg-[#0061AF] px-2.5 py-1 text-sm font-medium text-white">
                                            <Check aria-hidden strokeWidth={2.5} className="size-3.5" />
                                            {t}
                                        </li>
                                    ))}
                                </ul>
                                <span
                                    className={`inline-flex w-fit items-center gap-1.5 rounded-full border px-3 py-1 text-sm font-medium md:justify-self-end ${row.auto ? "border-[#BFD9F2] bg-[#E8F1FA] text-[#0061AF]" : "border-[#D5DBE1] bg-[#F3F6F9] text-[#55595E]"}`}
                                >
                                    {row.auto ? <Bot aria-hidden strokeWidth={1.75} className="size-4" /> : <Hand aria-hidden strokeWidth={1.75} className="size-4" />}
                                    {row.auto ? "Automate" : "Tested manually"}
                                </span>
                            </li>
                        ))}
                    </ul>

                    <p className="flex items-center justify-center gap-2 border-t border-[#E2E7EC] bg-[#F8FAFC] px-5 py-4 text-center text-sm text-[#55595E]">
                        <Info aria-hidden strokeWidth={1.75} className="size-4 shrink-0" />
                        Month-end reports and performance checks are added where the release needs them.
                    </p>
                </div>
            </div>
        </section>
    );
}

// ---------------------------------------------------------------------------
// Detailed service offerings, as a grid with a photograph of a review session.
// ---------------------------------------------------------------------------

const OFFERINGS = [
    { name: "Test strategy and planning", icon: ClipboardList, text: "Scope, risk, environments, data and entry and exit criteria, agreed before testing starts." },
    { name: "Functional and integration testing", icon: Workflow, text: "Each journey checked end to end, across SAP and the systems around it." },
    { name: "Regression testing", icon: RefreshCcw, text: "A maintained pack that proves existing processes still work after every change." },
    { name: "UAT coordination", icon: UserCheck, text: "Scripts, scheduling and support for business users, through to formal sign-off." },
    { name: "Defect tracking and triage", icon: Bug, text: "One list, clear severities, owners and retests, reported as the release progresses." },
    { name: "Automation opportunities", icon: Bot, text: "Where automated checks will pay back, and where manual testing is the better choice." },
    { name: "Performance testing", icon: Gauge, text: "Volume and response checks for the moments that peak, such as month-end." },
    { name: "Test data and environments", icon: Database, text: "Realistic, anonymised data and stable test systems, ready before each round begins." },
];

export function Offerings() {
    return (
        <section className={`${section} bg-white`}>
            <div className="flex flex-col gap-10">
                <div className="flex flex-col gap-3">
                    <Heading accent="One Project or Every Release" className="max-w-[560px]">Testing Services for </Heading>
                    <Lead className="max-w-[767px]">Take one service for a single go-live, or the full set as an ongoing part of how you deliver.</Lead>
                </div>
                <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                    <li className="sm:col-span-2 lg:row-span-2">
                        <Photo src={reviewPhoto} alt="Two colleagues reviewing test results on screen" className="h-full min-h-[260px]" />
                    </li>
                    {OFFERINGS.map((o) => (
                        <li key={o.name} className="group flex flex-col gap-2 rounded-ui-md border border-[#D3DAE2] bg-white p-5 transition-colors hover:border-[#5189C5]">
                            <span className="mb-1 flex size-10 items-center justify-center rounded-[8px] bg-[#C9D0D8] text-[#1A3454] transition-colors duration-200 group-hover:bg-[#0061AF] group-hover:text-white">
                                <o.icon aria-hidden strokeWidth={1.75} className="size-5" />
                            </span>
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
// Benefits and outcomes: the first and the final test round of the example
// release side by side. Round 1 is not ready; by round 3 every agreed
// criterion is met and the go-live decision reads Ready.
// ---------------------------------------------------------------------------

const ROUNDS = [
    { name: "Test round 1", ready: false, rows: [["Business journeys passed", "44 of 48"], ["Open critical defects", "2"], ["Acceptance criteria signed off", "3 of 5"]] },
    { name: "Test round 3", ready: true, rows: [["Business journeys passed", "48 of 48"], ["Open critical defects", "0"], ["Acceptance criteria signed off", "5 of 5"]] },
];

function RoundCard({ round }) {
    return (
        <div className={`flex flex-col gap-4 rounded-ui-lg p-5 sm:p-6 ${round.ready ? "bg-[#E8F1FA]" : "border border-[#E2E7EC] bg-white"} ${shadow}`}>
            <div className="flex items-center justify-between gap-3">
                <h3 className="text-lg font-medium text-[#2E3033]">{round.name}</h3>
                <span className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${round.ready ? "bg-[#C7DDF5] text-[#004174]" : "bg-[#EEF1F4] text-[#55595E]"}`}>
                    Go-live: {round.ready ? "Ready" : "Not yet"}
                </span>
            </div>
            <dl className="flex flex-col gap-1">
                {round.rows.map(([k, v], i) => (
                    <div key={k} className={`flex items-center justify-between gap-4 rounded-[6px] px-3 py-3 ${!round.ready && i % 2 === 0 ? "bg-[#F5F7FB]" : ""}`}>
                        <dt className="text-sm text-[#55595E]">{k}</dt>
                        <dd className="text-sm font-semibold tabular-nums text-[#2E3033]">{v}</dd>
                    </div>
                ))}
            </dl>
        </div>
    );
}

export function Readiness() {
    const [first, final] = ROUNDS;
    return (
        <section className={`${section} bg-[#F3F6F9]`}>
            <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
                <div className="flex flex-col gap-3 lg:col-span-4">
                    <Heading accent="Not a Feeling">Release with Evidence, </Heading>
                    <Lead>A release decision everyone can stand behind, signed off against criteria agreed at the start.</Lead>
                </div>
                <div className="grid grid-cols-1 items-center gap-4 lg:col-span-8 md:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] md:gap-5">
                    <RoundCard round={first} />
                    <span aria-hidden className="mx-auto grid size-10 place-items-center rounded-full bg-[#DCE6F1]">
                        <ArrowRight strokeWidth={2} className="size-4 rotate-90 text-[#004174] md:rotate-0" />
                    </span>
                    <RoundCard round={final} />
                </div>
            </div>
        </section>
    );
}
