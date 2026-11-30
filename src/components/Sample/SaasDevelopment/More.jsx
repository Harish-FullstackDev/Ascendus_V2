"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { KeyRound, Play, RotateCcw, ScrollText, ShieldCheck } from "lucide-react";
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
    const [sel, setSel] = useState(0);
    const t = CONSOLE[sel];
    return (
        <section className={`${section} bg-white`}>
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-16">
                <div className="flex flex-col gap-8 lg:col-span-4">
                    <div className="flex flex-col gap-3">
                        <Heading accent="from the first release">User and tenant management, </Heading>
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
                            <li key={name} className="flex gap-4 border-b border-[#E2E7EC] py-4">
                                <span className="flex size-10 shrink-0 items-center justify-center rounded-[10px] bg-[#ECF2F9]">
                                    <Icon aria-hidden strokeWidth={1.75} className="size-5 text-[#1C5F85]" />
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
                    <div className={`overflow-hidden rounded-ui-lg border border-[#D3DAE2] bg-white ${shadow}`}>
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
                                        className={`min-h-9 whitespace-nowrap rounded-[6px] px-3 text-sm transition-colors ${i === sel ? "bg-white text-[#00223D]" : "text-white/75 hover:bg-white/10 hover:text-white"}`}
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
                                        <p className="mt-0.5 text-sm text-[#1C7A4A]">{t.signIn.note}</p>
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
// 6. Continuous releases. One release travels the pipeline and reaches
// customers in waves behind a feature flag. The visitor can make it fail at
// the first wave and watch it roll back before most customers see it.
// ---------------------------------------------------------------------------

const STAGES = ["Code merged", "Automated tests", "Staging", "First 2 customers", "First 10", "All 40 customers"];
const WAVE = [0, 0, 0, 2, 10, 40];
const TOTAL = 40;

export function Releases() {
    const [stage, setStage] = useState(-1);
    const [state, setState] = useState("idle"); // idle | running | done | rolledback
    const [fail, setFail] = useState(false);
    const timer = useRef(null);

    useEffect(() => () => clearTimeout(timer.current), []);

    useEffect(() => {
        if (state !== "running") return undefined;
        if (fail && stage === 3) {
            timer.current = setTimeout(() => setState("rolledback"), 1100);
            return () => clearTimeout(timer.current);
        }
        if (stage >= STAGES.length - 1) {
            timer.current = setTimeout(() => setState("done"), 700);
            return () => clearTimeout(timer.current);
        }
        timer.current = setTimeout(() => setStage((s) => s + 1), stage < 0 ? 100 : 850);
        return () => clearTimeout(timer.current);
    }, [state, stage, fail]);

    const run = () => {
        clearTimeout(timer.current);
        setStage(-1);
        setState("running");
    };

    const reached = state === "rolledback" ? 0 : WAVE[Math.max(0, stage)] ?? 0;
    const message = {
        idle: "Press the button to follow one release from merge to every customer.",
        running: stage >= 0 ? `${STAGES[stage]}…` : "Starting…",
        done: "Released to all 40 customers. Use of the new feature is now tracked customer by customer.",
        rolledback: "Errors rose for the first 2 customers, so the flag was switched off. The other 38 never saw the change.",
    }[state];

    return (
        <section className={`${section} bg-[#F3F6F9]`}>
            <div className="flex flex-col gap-10 sm:gap-12">
                <div className="flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between lg:gap-16">
                    <Heading accent="without surprising customers" className="max-w-[600px]">
                        Continuous releases{" "}
                    </Heading>
                    <Lead className="max-w-[520px]">
                        Release-process gaps turn every update into a risk. Automated tests, staging and feature flags let
                        a SaaS product ship often and to a few customers first.
                    </Lead>
                </div>

                <div className={`flex flex-col gap-8 rounded-ui-lg border border-[#D3DAE2] bg-white p-5 sm:p-8 ${shadow}`}>
                    <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                        <ExampleLabel>Example: one release of the supplier onboarding platform</ExampleLabel>
                        <div className="flex flex-wrap items-center gap-4">
                            <label className="flex min-h-11 cursor-pointer items-center gap-2 text-sm text-[#55595E]">
                                <input type="checkbox" checked={fail} onChange={(e) => setFail(e.target.checked)} className="size-4 accent-[#0061AF]" />
                                Make it fail at the first wave
                            </label>
                            <button
                                type="button"
                                onClick={run}
                                disabled={state === "running"}
                                className="inline-flex min-h-11 items-center gap-2 rounded-ui-sm bg-[#0061AF] px-5 text-white transition-[background-color,transform] duration-300 hover:-translate-y-0.5 hover:bg-[#004174] active:scale-[0.98] disabled:opacity-60"
                            >
                                {state === "idle" ? <Play aria-hidden className="size-4" /> : <RotateCcw aria-hidden className="size-4" />}
                                {state === "idle" ? "Ship a release" : "Ship again"}
                            </button>
                        </div>
                    </div>

                    {/* Pipeline */}
                    <ol className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6 lg:gap-0">
                        {STAGES.map((s, i) => {
                            const stopped = state === "rolledback" && i === 3;
                            const done = state !== "idle" && (i < stage || (state === "done" && i <= stage)) && !(state === "rolledback" && i >= 3);
                            const now = state === "running" && i === stage;
                            return (
                                <li key={s} className="relative flex flex-col gap-2 lg:pr-3">
                                    <div className="flex items-center">
                                        <span
                                            aria-hidden
                                            className={`grid size-7 shrink-0 place-items-center rounded-[6px] border-2 text-xs tabular-nums transition-colors duration-300 ${stopped ? "border-[#B26A00] bg-[#B26A00] text-white" : done ? "border-[#2D8EC5] bg-[#2D8EC5] text-white" : now ? "border-[#2D8EC5] bg-white text-[#2D8EC5]" : "border-[#C9CFD6] bg-white text-[#8A9099]"}`}
                                        >
                                            {i + 1}
                                        </span>
                                        {i < STAGES.length - 1 && (
                                            <span aria-hidden className="relative ml-2 hidden h-px flex-1 bg-[#E2E7EC] lg:block">
                                                <span className={`absolute inset-y-0 left-0 bg-[#2D8EC5] transition-[width] duration-700 ease-out ${done ? "w-full" : "w-0"}`} />
                                            </span>
                                        )}
                                    </div>
                                    <span className={`text-sm leading-snug ${now || done ? "text-[#2E3033]" : "text-[#8A9099]"} ${stopped ? "text-[#8A5300]" : ""}`}>{s}</span>
                                </li>
                            );
                        })}
                    </ol>

                    <div className="grid grid-cols-1 gap-8 border-t border-[#E2E7EC] pt-6 lg:grid-cols-12">
                        <div className="lg:col-span-7">
                            <p className="mb-3 text-sm text-[#55595E]">Customers on the new version: <span className="tabular-nums text-[#2E3033]">{reached} of {TOTAL}</span></p>
                            <div aria-hidden className="grid max-w-[480px] grid-cols-10 gap-1.5 sm:gap-2">
                                {Array.from({ length: TOTAL }, (_, i) => {
                                    const on = i < reached;
                                    const bad = state === "rolledback" && i < 2;
                                    return (
                                        <span
                                            key={i}
                                            className={`aspect-square rounded-[4px] transition-colors duration-500 ${bad ? "bg-[#F2D6AE]" : on ? "bg-[#0061AF]" : "bg-[#E2E7EC]"}`}
                                            style={{ transitionDelay: on ? `${(i % 10) * 30}ms` : "0ms" }}
                                        />
                                    );
                                })}
                            </div>
                        </div>
                        <div aria-live="polite" className="flex flex-col justify-center gap-3 lg:col-span-5">
                            {state === "done" && <Tag tone="green" className="w-fit">Released</Tag>}
                            {state === "rolledback" && <Tag tone="amber" className="w-fit">Rolled back</Tag>}
                            <p className="text-lg leading-[1.5] text-[#2E3033]">{message}</p>
                        </div>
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
                        <Heading accent="paying customers">Everything between the idea and </Heading>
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
                        <Heading accent="paying customers">From idea to </Heading>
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
