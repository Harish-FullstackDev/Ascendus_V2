"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Check, ChevronRight, KeyRound, ScrollText, ShieldCheck } from "lucide-react";
import useAutoCycle from "@/components/Services/Hub/useAutoCycle";
import { ExampleLabel, Heading, Lead, Photo, Tag, ease, section, shadow } from "@/components/Services/DigitalEngineering/Common";
import buildPhoto from "@/assets/Services/SapTm/hero.webp";
import teamPhoto from "@/assets/Careers/collaborative-teams.webp";

// ---------------------------------------------------------------------------
// 5. User and tenant management: the platform's admin console. Switching the
// customer changes everything on screen, which is the point: users, sign-in,
// plan and audit log all belong to one customer.
// ---------------------------------------------------------------------------

const CONSOLE = [
    {
        name: "Retail group",
        signIn: { label: "Microsoft Entra ID", note: "Single sign-on, enforced" },
        plan: "Business plan, 120 seats",
        users: [
            ["Lina A.", "Customer admin", "Today"],
            ["Omar K.", "Approver", "Yesterday"],
            ["Priya S.", "Buyer", "2 days ago"],
            ["Supplier portal", "142 suppliers", "Today"],
        ],
        audit: ["Omar K. approved supplier Al Noor Trading", "Lina A. edited the Approver role", "Sign-in policy changed to SSO only"],
    },
    {
        name: "Hospital network",
        signIn: { label: "Okta", note: "Single sign-on, enforced" },
        plan: "Enterprise plan, 400 seats, own database",
        users: [
            ["Huda M.", "Customer admin", "Today"],
            ["Ravi N.", "Compliance reviewer", "Today"],
            ["Sara T.", "Buyer", "Last week"],
            ["Supplier portal", "318 suppliers", "Today"],
        ],
        audit: ["Ravi N. requested a renewed licence from MedSupply", "Huda M. exported the audit log", "Data residency set to Saudi Arabia"],
    },
    {
        name: "Contractor",
        signIn: { label: "Email and password", note: "Multi-factor authentication on" },
        plan: "Starter plan, 15 seats",
        users: [
            ["Faris B.", "Customer admin", "Yesterday"],
            ["Ana G.", "Buyer", "3 days ago"],
            ["Supplier portal", "27 suppliers", "Yesterday"],
        ],
        audit: ["Faris B. invited 4 suppliers", "Ana G. reset her password", "Plan upgraded from trial"],
    },
];

export function TenantConsole() {
    // Steps through the three customers on its own; hovering or focusing a
    // customer shows it and pauses the cycle until the pointer leaves the console.
    const { active: sel, setActive: setSel, bind } = useAutoCycle(CONSOLE.length, 4500);
    const t = CONSOLE[sel];
    return (
        <section className={`${section} bg-white`}>
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-16">
                <div className="flex flex-col gap-8 lg:col-span-4">
                    <div className="flex flex-col gap-3">
                        <Heading accent="from the First Release">User and Tenant Management, </Heading>
                        <Lead>
                            Fragmented user management is one of the hardest things to fix later. Each customer gets its own
                            admin, sign-in, roles and record of who did what.
                        </Lead>
                    </div>
                    <ul className="flex flex-col border-t border-[#E2E7EC]">
                        {[
                            [KeyRound, "Sign-in per customer", "Their identity provider, or passwords with multi-factor authentication."],
                            [ShieldCheck, "Roles per customer", "Customer admins manage their own users and permissions."],
                            [ScrollText, "Audit log", "Every change recorded against the customer and the person."],
                        ].map(([Icon, name, text]) => (
                            <li key={name} className="group flex gap-4 border-b border-[#E2E7EC] px-2 py-4 transition-colors duration-200 hover:bg-[#F1F3F5]">
                                <span className="flex size-10 shrink-0 items-center justify-center rounded-[10px] bg-[#ECF2F9] transition-colors duration-200 group-hover:bg-[#0061AF]">
                                    <Icon aria-hidden strokeWidth={1.75} className="size-5 text-[#005192] transition-colors duration-200 group-hover:text-white" />
                                </span>
                                <div className="flex flex-col gap-0.5">
                                    <h3 className="text-base font-medium text-[#2E3033] sm:text-lg">{name}</h3>
                                    <p className="text-base font-light leading-[1.5] text-[#55595E]">{text}</p>
                                </div>
                            </li>
                        ))}
                    </ul>
                </div>

                <div className="flex flex-col gap-3 lg:col-span-8">
                    <ExampleLabel>Example: the platform&apos;s admin console</ExampleLabel>
                    <div {...bind} className={`overflow-hidden rounded-ui-lg border border-[#D3DAE2] bg-white ${shadow}`}>
                        <div className="flex flex-col gap-3 bg-[#00223D] px-5 py-3 text-white sm:flex-row sm:items-center sm:justify-between">
                            <span className="font-medium">Admin console</span>
                            <div role="tablist" aria-label="Customer" className="flex gap-1 overflow-x-auto">
                                {CONSOLE.map((c, i) => (
                                    <button
                                        key={c.name}
                                        type="button"
                                        role="tab"
                                        aria-selected={i === sel}
                                        onClick={() => setSel(i)}
                                        onMouseEnter={() => setSel(i)}
                                        onFocus={() => setSel(i)}
                                        className={`min-h-9 cursor-pointer whitespace-nowrap rounded-[6px] px-3 text-sm transition-colors ${i === sel ? "bg-white text-[#00223D]" : "text-white/75 hover:bg-white/10 hover:text-white"}`}
                                    >
                                        {c.name}
                                    </button>
                                ))}
                            </div>
                        </div>

                        <AnimatePresence mode="wait" initial={false}>
                            <motion.div key={t.name} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.25 }} className="grid grid-cols-1 md:grid-cols-[1.4fr_1fr]">
                                <div className="border-b border-[#E2E7EC] p-5 md:border-b-0 md:border-r">
                                    <p className="text-sm text-[#55595E]">Users</p>
                                    <table className="mt-2 w-full text-sm">
                                        <thead>
                                            <tr className="text-left text-xs text-[#8A9099]">
                                                <th className="py-2 font-normal">Name</th>
                                                <th className="py-2 font-normal">Role</th>
                                                <th className="hidden py-2 font-normal sm:table-cell">Last active</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {t.users.map(([n, r, a]) => (
                                                <tr key={n} className="border-t border-[#EEF1F4]">
                                                    <td className="py-2.5 font-medium text-[#2E3033]">{n}</td>
                                                    <td className="py-2.5 text-[#55595E]">{r}</td>
                                                    <td className="hidden py-2.5 text-[#55595E] sm:table-cell">{a}</td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>
                                <div className="flex flex-col divide-y divide-[#E2E7EC]">
                                    <div className="p-5">
                                        <p className="text-sm text-[#55595E]">Sign-in</p>
                                        <p className="mt-1 font-medium text-[#2E3033]">{t.signIn.label}</p>
                                        <p className="mt-0.5 text-sm text-[#00794C]">{t.signIn.note}</p>
                                    </div>
                                    <div className="p-5">
                                        <p className="text-sm text-[#55595E]">Subscription</p>
                                        <p className="mt-1 font-medium text-[#2E3033]">{t.plan}</p>
                                    </div>
                                </div>
                                <div className="border-t border-[#E2E7EC] p-5 md:col-span-2">
                                    <p className="text-sm text-[#55595E]">Audit log</p>
                                    <ul className="mt-2 flex flex-col gap-2">
                                        {t.audit.map((e) => (
                                            <li key={e} className="flex items-start gap-3 text-sm text-[#2E3033]">
                                                <span aria-hidden className="mt-[7px] h-px w-3 shrink-0 bg-[#8A9099]" />
                                                {e}
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            </motion.div>
                        </AnimatePresence>
                    </div>
                    <p className="text-sm text-[#55595E]">Switch customer: nothing from one customer ever appears in another&apos;s console.</p>
                </div>
            </div>
        </section>
    );
}

// ---------------------------------------------------------------------------
// 6. Continuous releases. One release in two parts: it first passes the
// quality gates (automated tests, then staging), and only then reaches
// customers in waves behind a feature flag (2, then 10, then all 40). Plays by
// itself while on screen and loops; pauses on hover or focus (useAutoCycle).
// Reduced motion shows the finished state.
// ---------------------------------------------------------------------------

const TOTAL = 40;
const GATES = [
    { name: "Automated tests", note: "Unit and regression pass" },
    { name: "Staging", note: "Pre-production mirror validated" },
];
const WAVES = [
    { pct: "5%", cohort: "First 2 customers", active: 2 },
    { pct: "25%", cohort: "First 10", active: 10 },
    { pct: "100%", cohort: "All 40", active: 40 },
];
// Timeline: 0 nothing yet, 1 tests pass, 2 staging passes, 3-5 waves 1-3,
// 6 hold on the finished release before it starts again.
const STEPS = 7;
const RELEASE_STEP_MS = 1600;

export function Releases() {
    const reduce = useReducedMotion();
    const { active, bind } = useAutoCycle(STEPS, RELEASE_STEP_MS);
    const step = reduce ? STEPS - 1 : active;
    const gatesPassed = Math.min(step, GATES.length);
    const verified = gatesPassed === GATES.length;
    const waveIndex = step >= 3 ? Math.min(step - 3, WAVES.length - 1) : -1;
    const wave = waveIndex >= 0 ? WAVES[waveIndex] : null;
    const reached = wave ? wave.active : 0;

    return (
        <section className={`${section} bg-[#F3F6F9]`}>
            <div className="flex flex-col gap-10 sm:gap-12">
                <div className="flex flex-col gap-3">
                    <Heading accent="Without Surprising Customers" className="max-w-[600px]">
                        Continuous Releases{" "}
                    </Heading>
                    <Lead className="max-w-[767px]">Tests, staging and feature flags let a SaaS product ship often, to a few customers first.</Lead>
                </div>

                <div {...bind} className={`flex flex-col rounded-ui-lg border border-[#D3DAE2] bg-white ${shadow}`}>
                    <p className="sr-only">
                        A release first passes automated tests and staging. It then reaches 2 of 40 customers, then 10, then all 40. If a check fails at any wave, the release stops there.
                    </p>
                    <div className="flex flex-col gap-2 border-b border-[#E2E7EC] px-5 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-8 sm:py-6">
                        <ExampleLabel>Example: one release of a supplier onboarding platform</ExampleLabel>
                        <p className="text-sm text-[#55595E]">Target cohort: {TOTAL} active enterprise customers</p>
                    </div>

                    <div aria-hidden className="grid grid-cols-1 items-center gap-4 p-5 sm:p-8 lg:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] lg:gap-6">
                        {/* Part 1: quality gates */}
                        <div className="flex flex-col gap-8 rounded-ui-md bg-[#F3F6F9] p-5 sm:p-6">
                            <div className="flex items-center justify-between gap-3">
                                <p className="text-sm font-medium text-[#55595E]">Part 1: Quality gates</p>
                                <Tag tone={verified ? "green" : "grey"} className="transition-colors duration-300">{verified ? "100% verified" : "Checking"}</Tag>
                            </div>
                            <div className="relative grid grid-cols-2 gap-4">
                                {/* The line runs edge to edge through both gates, as in the reference.
                                    The stub into Automated tests fills as it passes; the stretch to
                                    Staging runs the whole way over one step, arriving as Staging
                                    turns green; the stub out fills once Staging passes. */}
                                <span className="absolute inset-x-0 top-5 h-[2px] bg-[#D5DBE1]">
                                    <span className="absolute inset-y-0 left-0 w-1/4 overflow-hidden">
                                        <span className={`absolute inset-y-0 left-0 bg-[#00794C] transition-[width] duration-300 ease-out ${gatesPassed >= 1 ? "w-full" : "w-0"}`} />
                                    </span>
                                    <span className="absolute inset-y-0 right-0 w-1/4 overflow-hidden">
                                        <span className={`absolute inset-y-0 left-0 bg-[#00794C] transition-[width] duration-300 ease-out ${gatesPassed >= 2 ? "w-full" : "w-0"}`} />
                                    </span>
                                </span>
                                <span className="absolute left-1/4 right-1/4 top-5 h-[2px]">
                                    <span
                                        className={`absolute inset-y-0 left-0 bg-[#00794C] ${gatesPassed >= 1 ? "w-full" : "w-0"}`}
                                        style={gatesPassed === 1 ? { transition: `width ${RELEASE_STEP_MS}ms linear` } : undefined}
                                    />
                                    <span className="absolute left-1/2 top-1/2 grid size-5 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border border-[#D5DBE1] bg-white">
                                        <ChevronRight
                                            strokeWidth={2}
                                            className={`size-3 transition-colors duration-300 ${gatesPassed >= 1 ? "text-[#00794C]" : "text-[#8A9099]"}`}
                                            style={gatesPassed === 1 ? { transitionDelay: `${RELEASE_STEP_MS / 2}ms` } : undefined}
                                        />
                                    </span>
                                </span>
                                {GATES.map((gate, i) => {
                                    const done = gatesPassed > i;
                                    return (
                                        <div key={gate.name} className="relative flex flex-col items-center gap-3 text-center">
                                            <span className={`grid size-10 place-items-center rounded-full border-2 transition-[background-color,border-color,transform] duration-500 ${done ? "scale-100 border-[#00794C] bg-[#00794C] text-white" : "scale-95 border-[#C9CFD6] bg-white text-transparent"}`}>
                                                <Check strokeWidth={2.5} className="size-5" />
                                            </span>
                                            <div className="flex flex-col gap-0.5">
                                                <span className={`text-base font-medium transition-colors duration-300 ${done ? "text-[#2E3033]" : "text-[#8A9099]"}`}>{gate.name}</span>
                                                <span className="text-sm text-[#55595E]">{gate.note}</span>
                                            </div>
                                        </div>
                                    );
                                })}
                            </div>
                        </div>

                        <span className="mx-auto grid size-10 place-items-center rounded-full border border-[#D5DBE1] bg-white">
                            <ArrowRight strokeWidth={1.75} className={`size-4 rotate-90 transition-colors duration-300 lg:rotate-0 ${verified ? "text-[#0061AF]" : "text-[#8A9099]"}`} />
                        </span>

                        {/* Part 2: waves */}
                        <div className={`flex flex-col gap-6 rounded-ui-md p-5 transition-colors duration-500 sm:p-6 ${wave ? "bg-[#E8F1FA]" : "bg-[#F3F6F9]"}`}>
                            <div className="flex flex-wrap items-center justify-between gap-3">
                                <p className="text-sm font-medium text-[#55595E]">Part 2: Progressive wave rollout</p>
                                <p className="text-sm font-medium text-[#0061AF]">Tenant isolation maintained</p>
                            </div>
                            <div className="flex items-center justify-between gap-3">
                                <p className="text-base font-medium text-[#2E3033]">{wave ? `Wave ${waveIndex + 1}` : "Waiting for the quality gates"}</p>
                                <span className="rounded-[4px] bg-white px-2 py-0.5 text-sm font-medium tabular-nums text-[#0061AF]">{wave ? wave.pct : "0%"}</span>
                            </div>
                            {/* Fixed label column so the grid never shifts as the cohort text changes. */}
                            <div className="grid grid-cols-1 items-center gap-4 sm:grid-cols-[160px_minmax(0,1fr)] sm:gap-6">
                                <div className="flex flex-col gap-1 whitespace-nowrap">
                                    <p className="text-base font-medium text-[#2E3033]">{wave ? wave.cohort : "No customers yet"}</p>
                                    <p className="text-sm tabular-nums text-[#55595E]">{reached} of {TOTAL} active</p>
                                </div>
                                <div className="grid w-full grid-cols-10 gap-1.5 sm:gap-2">
                                    {Array.from({ length: TOTAL }, (_, i) => {
                                        const on = i < reached;
                                        return (
                                            <span
                                                key={i}
                                                className={`aspect-square rounded-[3px] border transition-colors duration-500 ${on ? "border-[#00223D] bg-[#00223D]" : "border-[#D5DBE1] bg-white"}`}
                                                style={{ transitionDelay: on ? `${(i % 10) * 25 + Math.floor(i / 10) * 60}ms` : "0ms" }}
                                            />
                                        );
                                    })}
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="flex flex-col gap-2 border-t border-[#E2E7EC] px-5 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-8 sm:py-6">
                        <p className="flex items-center gap-3 text-base text-[#2E3033]">
                            <span className="grid size-8 shrink-0 place-items-center rounded-[6px] bg-[#E8F1FA]">
                                <ShieldCheck aria-hidden strokeWidth={1.75} className="size-4 text-[#0061AF]" />
                            </span>
                            If a check fails at any wave, the release stops there. Other customers are untouched.
                        </p>
                        <code className="font-mono text-xs text-[#8A9099]">feature_flag: cohort_canary</code>
                    </div>
                </div>
            </div>
        </section>
    );
}

// ---------------------------------------------------------------------------
// 7. What the work covers: the seven playbook capabilities beside a photograph
// of a build team, each with what it hands over.
// ---------------------------------------------------------------------------

const CAPS = [
    { name: "SaaS discovery", text: "Buyers, users, pricing and the MVP cut, worked out before any build starts.", get: "Product scope and MVP" },
    { name: "Multi-tenant architecture", text: "The tenancy model, security boundaries and how the platform scales with customers.", get: "Architecture outline" },
    { name: "Web applications", text: "The product customers use every day and the admin console that runs it.", get: "Customer app and admin console" },
    { name: "APIs", text: "Documented interfaces for integrations, partners and the customers' own systems.", get: "Versioned, documented APIs" },
    { name: "Testing", text: "Automated checks in the pipeline, plus testing against real customer scenarios.", get: "Test suite that runs on every change" },
    { name: "Deployment", text: "Cloud environments, release pipeline and feature flags for staged rollouts.", get: "Release pipeline" },
    { name: "Maintenance", text: "Monitoring, fixes and a planned roadmap of improvements after launch.", get: "Support and product roadmap" },
];

export function Capabilities() {
    return (
        <section className={`${section} bg-white`}>
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-16">
                <div className="flex flex-col gap-6 lg:col-span-5">
                    <div className="flex flex-col gap-3">
                        <Heading accent="Paying Customers">Everything Between the Idea and </Heading>
                        <Lead>One team from discovery to the product&apos;s second year.</Lead>
                    </div>
                    <Photo src={buildPhoto} alt="An engineering team building software at their desks" className="aspect-[4/3] lg:sticky lg:top-[calc(var(--nav-offset,0px)+32px)]" />
                </div>
                <ul className="grid grid-cols-1 gap-x-10 sm:grid-cols-2 lg:col-span-7">
                    {CAPS.map((c) => (
                        <li key={c.name} className="group flex flex-col gap-2 border-t border-[#C9CFD6] py-6">
                            <h3 className="text-lg font-medium text-[#2E3033] transition-colors group-hover:text-[#0061AF] sm:text-xl">{c.name}</h3>
                            <p className="text-base font-light leading-[1.5] text-[#55595E]">{c.text}</p>
                            <p className="mt-1 text-sm text-[#1C5F85]">
                                <span className="text-[#8A9099]">Hands over: </span>
                                {c.get}
                            </p>
                        </li>
                    ))}
                </ul>
            </div>
        </section>
    );
}

// ---------------------------------------------------------------------------
// 8. From idea to paying customers: four phases with a decision gate between
// each (playbook sections 9 and 11), under a photograph of the team at work.
// ---------------------------------------------------------------------------

const PHASES = [
    { name: "Discovery", text: "Users, buyers, pricing, integrations and the security questions.", out: "Scope, MVP cut, architecture outline" },
    { name: "MVP build", text: "The foundations and version one, released to a staging environment.", out: "Working product, test suite, pipeline" },
    { name: "First customers", text: "A small group of customers onboarded, with close support and feedback.", out: "Usage data, fixes, priorities" },
    { name: "Scale", text: "Releases on a steady rhythm, more customers, the roadmap from real use.", out: "Release train, monitoring, roadmap" },
];

export function Roadmap() {
    return (
        <section className={`${section} bg-[#F3F6F9]`}>
            <div className="flex flex-col gap-10 sm:gap-12">
                <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-16">
                    <div className="flex flex-col justify-end gap-3 lg:col-span-5">
                        <Heading accent="Paying Customers">From Idea to </Heading>
                        <Lead>
                            Four phases, each ending in a decision you make with evidence: carry on, adjust, or stop. Milestones,
                            owners and acceptance criteria are agreed before each one starts.
                        </Lead>
                    </div>
                    <Photo src={teamPhoto} alt="A team working together on laptops at a shared table" className="aspect-[16/9] lg:col-span-7 lg:aspect-[21/9]" position="object-[50%_35%]" />
                </div>

                <div className="flex flex-col gap-4">
                <p className="hidden items-center gap-3 text-sm text-[#55595E] md:flex">
                    <span aria-hidden className="size-[11px] rotate-45 border-2 border-[#0061AF] bg-white" />
                    Decision gate between phases: carry on, adjust or stop
                </p>
                <ol className="grid grid-cols-1 gap-4 md:grid-cols-4 md:gap-0">
                    {PHASES.map((p, i) => (
                        <li key={p.name} className="relative flex md:pr-10">
                            <div className="flex flex-1 flex-col gap-3 rounded-ui-md border border-[#D3DAE2] bg-white p-5">
                                <span className="text-sm tabular-nums text-[#8A9099]">Phase {i + 1}</span>
                                <h3 className="text-xl font-medium text-[#2E3033]">{p.name}</h3>
                                <p className="text-base font-light leading-[1.5] text-[#55595E]">{p.text}</p>
                                <p className="mt-auto border-t border-[#E2E7EC] pt-3 text-sm text-[#1C5F85]">{p.out}</p>
                            </div>
                            {i < PHASES.length - 1 && (
                                <span aria-hidden className="absolute right-[13px] top-1/2 hidden size-[14px] -translate-y-1/2 rotate-45 border-2 border-[#0061AF] bg-white md:block" />
                            )}
                        </li>
                    ))}
                </ol>
                </div>
            </div>
        </section>
    );
}
