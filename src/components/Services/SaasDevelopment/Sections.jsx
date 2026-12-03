"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { AlertTriangle, Check, FileSearch, GitBranch, Layers } from "lucide-react";
import { ExampleLabel, Heading, Lead, Photo, ease, section, shadow } from "@/components/Services/DigitalEngineering/Common";
import discoveryPhoto from "@/assets/Services/MicrosoftAms/why-choose-ams.webp";
import useAutoCycle from "@/components/Services/Hub/useAutoCycle";

// SaaS Development page (playbook section 47). One example product runs down
// the page: a supplier onboarding platform sold to procurement teams, where
// every customer company is a tenant.

// ---------------------------------------------------------------------------
// 1. The MVP cut. Twelve candidate features in priority order, drawn as a two
// level staircase: version one on the raised step, the rest one step down
// under "Later", with the cut line between them. Fully readable at rest; on
// entry the version one blocks rise, the cut line draws down and the later
// blocks settle onto their lower step.
// ---------------------------------------------------------------------------

const V1 = [
    "Supplier invitation and sign‑up",
    "Document upload with expiry tracking",
    "Approval workflow",
    "Customer admin and roles",
    "Email alerts",
    "Basic reports",
];

const LATER = [
    "Single sign‑on with the customer's identity provider",
    "Export to SAP and other ERPs",
    "Supplier risk scoring",
    "Automated renewal reminders",
    "Invoicing in any currency",
    "Custom approval rules",
];

const TOTAL = V1.length + LATER.length;

// Small drawn "SAP" tag under the ERP export feature (a plain mark, not
// SAP's artwork).
function SapMark() {
    return (
        <svg viewBox="0 0 44 20" role="img" aria-label="SAP" className="mt-2 block h-3.5 w-auto text-[#8A9099]">
            <path d="M0.5 0.5H43.2L33.7 19.5H0.5V0.5Z" fill="currentColor" fillOpacity="0.14" stroke="currentColor" strokeWidth="1" />
            <text x="6" y="14" fill="currentColor" fontSize="10.5" fontWeight="700" letterSpacing="0.4">SAP</text>
        </svg>
    );
}

function FeatureBlock({ name, n, v1, className = "" }) {
    return (
        <div
            className={`flex flex-col justify-between gap-3 rounded-ui-sm border p-3 transition-[translate,border-color] duration-200 hover:-translate-y-0.5 ${
                v1 ? "border-[#004174] bg-[#004174] text-white hover:border-[#00223D]" : "border-[#D3DAE2] bg-white text-[#55595E] hover:border-[#9FB4C7]"
            } ${className}`}
        >
            <span>
                <span data-no-typography className={`block leading-snug ${v1 ? "font-medium" : ""}`}>{name}</span>
                {/^Export to SAP/.test(name) && <SapMark />}
            </span>
            <span className={`text-xs font-medium tabular-nums ${v1 ? "text-white/75" : "text-[#8A9099]"}`}>{String(n).padStart(2, "0")}</span>
        </div>
    );
}

function CutTag() {
    return <span className="whitespace-nowrap rounded-[4px] bg-[#0061AF] px-2.5 py-1 text-xs font-medium text-white">Version one ends here</span>;
}

function V1Meta({ className = "" }) {
    return (
        <span className={`flex flex-wrap items-baseline gap-x-3 gap-y-0.5 text-sm ${className}`}>
            <span className="tabular-nums text-[#55595E]">{V1.length} of {TOTAL} features</span>
            <span className="font-medium text-[#00794C]">Enough to prove the idea</span>
        </span>
    );
}

export function MvpCut() {
    const reduce = useReducedMotion();
    // Same props on server and client; reduced motion snaps to the end state.
    const v = (from, to, duration, delay) => ({
        variants: { hidden: from, shown: { ...to, transition: reduce ? { duration: 0 } : { duration, ease, delay } } },
    });
    const view = { initial: "hidden", whileInView: "shown", viewport: { once: true, amount: 0.3 } };

    return (
        <section className={`${section} bg-white`}>
            <div className="flex flex-col gap-10 sm:gap-14">
                <div className="flex flex-col gap-3">
                    <Heading accent="Proves the Idea" className="max-w-[560px]">
                        Start with the Smallest Product That{" "}
                    </Heading>
                    <Lead className="max-w-[767px]">
                        An unclear MVP is where many SaaS products lose their first year. We shape the scope around the
                        users who must adopt it and the customers who must pay for it.
                    </Lead>
                </div>

                <div className={`flex flex-col gap-6 rounded-ui-lg border border-[#D3DAE2] bg-white p-5 sm:p-7 ${shadow}`}>
                    <ExampleLabel className="text-[#55595E]">Example product: a supplier onboarding platform</ExampleLabel>

                    {/* 1440 and up: the staircase on one 12-column grid (narrower, the
                        blocks get too thin for whole words). */}
                    <motion.div {...view} className="hidden min-[1440px]:block">
                        <div className="grid grid-cols-12 items-end gap-2">
                            <motion.div {...v({ opacity: 0 }, { opacity: 1 }, 0.5, 0)} className="col-span-6 flex flex-col items-center">
                                <span className="text-sm font-medium text-[#0061AF]">Version one</span>
                                <span aria-hidden className="mt-1.5 h-2 w-full border-x-[1.5px] border-t-[1.5px] border-[#0061AF]" />
                                <V1Meta className="mt-2 flex-col items-center" />
                            </motion.div>
                            <motion.div {...v({ opacity: 0 }, { opacity: 1 }, 0.5, 0.55)} className="col-span-6 flex flex-col items-center">
                                <span className="text-sm font-medium text-[#55595E]">Later</span>
                                <span aria-hidden className="mt-1.5 h-2 w-full border-x-[1.5px] border-t-[1.5px] border-[#C9CFD6]" />
                            </motion.div>
                        </div>

                        <div className="relative mt-3 pt-10">
                            {/* The cut line sits in the middle of the gap between blocks 6 and 7. */}
                            <motion.span
                                {...v({ scaleY: 0 }, { scaleY: 1 }, 0.5, 0.4)}
                                aria-hidden
                                className="absolute bottom-0 left-1/2 top-3 w-[1.5px] origin-top -translate-x-1/2 bg-[repeating-linear-gradient(180deg,#0061AF_0_5px,transparent_5px_9px)]"
                            />
                            <motion.span {...v({ opacity: 0, y: -4 }, { opacity: 1, y: 0 }, 0.35, 0.35)} className="absolute left-1/2 top-0 z-10 -translate-x-1/2">
                                <CutTag />
                            </motion.span>

                            <ol className="grid grid-cols-12 items-start gap-2 text-[13px]">
                                {V1.map((f, i) => (
                                    <motion.li key={f} {...v({ opacity: 0, y: 14 }, { opacity: 1, y: 0 }, 0.45, i * 0.055)}>
                                        <FeatureBlock name={f} n={i + 1} v1 className="mb-9 h-[184px]" />
                                    </motion.li>
                                ))}
                                {LATER.map((f, i) => (
                                    <motion.li key={f} {...v({ opacity: 0, y: -20 }, { opacity: 1, y: 0 }, 0.5, 0.6 + i * 0.05)}>
                                        <FeatureBlock name={f} n={V1.length + i + 1} className="mt-9 h-[184px]" />
                                    </motion.li>
                                ))}
                            </ol>
                        </div>
                    </motion.div>

                    {/* Narrower screens: the two groups stacked, the cut line between. */}
                    <motion.div {...view} className="flex flex-col gap-5 min-[1440px]:hidden">
                        <div className="flex flex-col gap-3">
                            <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                                <span className="text-sm font-medium text-[#0061AF]">Version one</span>
                                <V1Meta />
                            </div>
                            <ol className="grid grid-cols-2 gap-2 text-sm sm:grid-cols-3 lg:grid-cols-6">
                                {V1.map((f, i) => (
                                    <motion.li key={f} {...v({ opacity: 0, y: 12 }, { opacity: 1, y: 0 }, 0.45, i * 0.05)}>
                                        <FeatureBlock name={f} n={i + 1} v1 className="h-[124px] lg:h-[156px]" />
                                    </motion.li>
                                ))}
                            </ol>
                        </div>

                        <div className="relative flex items-center justify-center py-1">
                            <motion.span
                                {...v({ scaleX: 0 }, { scaleX: 1 }, 0.5, 0.35)}
                                aria-hidden
                                className="absolute inset-x-0 top-1/2 h-[1.5px] origin-center bg-[repeating-linear-gradient(90deg,#0061AF_0_5px,transparent_5px_9px)]"
                            />
                            <span className="relative"><CutTag /></span>
                        </div>

                        <div className="flex flex-col gap-3">
                            <span className="text-sm font-medium text-[#55595E]">Later</span>
                            <ol className="grid grid-cols-2 gap-2 text-sm sm:grid-cols-3 lg:grid-cols-6">
                                {LATER.map((f, i) => (
                                    <motion.li key={f} {...v({ opacity: 0, y: -10 }, { opacity: 1, y: 0 }, 0.45, 0.5 + i * 0.05)}>
                                        <FeatureBlock name={f} n={V1.length + i + 1} className="h-[124px] lg:h-[156px]" />
                                    </motion.li>
                                ))}
                            </ol>
                        </div>
                    </motion.div>

                    <p className="border-t border-[#E2E7EC] pt-5 text-base font-light leading-[1.5] text-[#55595E]">
                        Real customers run their supplier onboarding end to end, and you learn what they use before
                        building the rest.
                    </p>
                </div>
            </div>
        </section>
    );
}

// ---------------------------------------------------------------------------
// 2. Problems that surface after launch. The same growth line drawn twice:
// without foundations, each new customer milestone cracks something; with
// them, the same moment passes quietly. Visitor switches between the two.
// ---------------------------------------------------------------------------

const MOMENTS = [
    {
        at: 3,
        topic: "User management",
        without: "Customer 3 wants its own roles. Roles are hard-coded, so a release is needed for one customer.",
        with: "Each customer's admin configures roles for their own users.",
    },
    {
        at: 10,
        topic: "Architecture",
        without: "Reports slow down for everyone while one large customer runs its month-end.",
        with: "Heavy work runs in background jobs, so one customer's load stays its own.",
    },
    {
        at: 25,
        topic: "Release process",
        without: "A fix made for one customer breaks a feature for all of them.",
        with: "Changes ship behind feature flags, to a few customers first.",
    },
    {
        at: 50,
        topic: "Security review",
        without: "A buyer's security questionnaire asks for audit logs that were never built.",
        with: "Audit logs and tenant isolation were part of the foundations from the start.",
    },
];

export function AfterLaunch() {
    const { active: builtStep, setActive: setBuiltStep, bind } = useAutoCycle(2, 4000);
    const built = builtStep === 1;
    const setBuilt = (v) => setBuiltStep(v ? 1 : 0);
    return (
        <section {...bind} className={`${section} bg-[#F3F6F9]`}>
            <div className="flex flex-col gap-10 sm:gap-12">
                <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between lg:gap-16">
                    <div className="flex max-w-[680px] flex-col gap-3">
                        <Heading accent="After Launch">Problems That Surface </Heading>
                        <Lead>
                            Non-scalable architecture, fragmented user management and release gaps rarely show in a demo.
                            They show when customers arrive.
                        </Lead>
                    </div>
                    <div role="group" aria-label="Foundations" className="inline-flex w-fit rounded-ui-sm border border-[#C9CFD6] bg-white p-1">
                        {[
                            [false, "Built without foundations"],
                            [true, "Built with them"],
                        ].map(([val, label]) => (
                            <button
                                key={label}
                                type="button"
                                aria-pressed={built === val}
                                onClick={() => setBuilt(val)} onMouseEnter={() => setBuilt(val)} onFocus={() => setBuilt(val)}
                                className={`min-h-10 rounded-[6px] px-4 text-sm font-medium transition-colors duration-300 sm:text-base ${built === val ? "bg-[#00223D] text-white" : "cursor-pointer text-[#55595E] hover:bg-[#F1F3F5] hover:text-[#00223D]"}`}
                            >
                                {label}
                            </button>
                        ))}
                    </div>
                </div>

                <div className="flex flex-col gap-4">
                    <ExampleLabel>Example: the supplier onboarding platform as customers sign up</ExampleLabel>
                    <ol className="relative grid grid-cols-1 gap-6 md:grid-cols-4 md:gap-6">
                        {/* growth axis */}
                        <span aria-hidden className="absolute bottom-[19px] left-0 right-0 hidden h-px bg-[#C9CFD6] md:block" />
                        <span aria-hidden className="absolute bottom-0 left-[11px] top-0 w-px bg-[#C9CFD6] md:hidden" />
                        {MOMENTS.map((m, i) => (
                            <li key={m.at} className="relative flex flex-col gap-3 pl-10 md:pl-0">
                                <div className={`relative min-h-[176px] rounded-ui-md border bg-white p-5 transition-colors duration-500 ${built ? "border-[#B7D8C4]" : "border-[#C9D0D8]"}`}>
                                    <div className="flex items-center gap-2">
                                        {built ? (
                                            <Check aria-hidden strokeWidth={2.25} className="size-4 text-[#00794C]" />
                                        ) : (
                                            <AlertTriangle aria-hidden strokeWidth={2} className="size-4 text-[#2A4361]" />
                                        )}
                                        <span className="text-sm font-medium text-[#2E3033]">{m.topic}</span>
                                    </div>
                                    <AnimatePresence mode="wait" initial={false}>
                                        <motion.p
                                            key={String(built)}
                                            initial={{ opacity: 0, y: 6 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            exit={{ opacity: 0, y: -4 }}
                                            transition={{ duration: 0.3, ease, delay: i * 0.06 }}
                                            className="mt-3 text-base leading-[1.5] text-[#55595E]"
                                        >
                                            {built ? m.with : m.without}
                                        </motion.p>
                                    </AnimatePresence>
                                </div>
                                <span aria-hidden className={`mx-auto hidden h-6 w-px md:block ${built ? "bg-[#00794C]" : "border-l border-dashed border-[#2A4361]"}`} />
                                <div className="flex items-center gap-3 md:justify-center">
                                    <span aria-hidden className={`absolute left-[5px] grid size-[13px] place-items-center rounded-[3px] border-2 bg-white md:static ${built ? "border-[#00794C]" : "border-[#2A4361]"}`} />
                                    <span className="text-sm tabular-nums text-[#55595E]">Customer {m.at}</span>
                                </div>
                            </li>
                        ))}
                    </ol>
                </div>
            </div>
        </section>
    );
}

// ---------------------------------------------------------------------------
// 3. Multi-tenant architecture. Three ways to keep customers' data apart,
// drawn on the same three customers and one application; the visitor picks a
// model and reads its trade-offs.
// ---------------------------------------------------------------------------

const TENANTS = [
    { name: "Retail group", color: "#004174" },
    { name: "Hospital network", color: "#005192" },
    { name: "Contractor", color: "#5189C5" },
];

const MODELS = [
    {
        id: "shared",
        name: "Shared database",
        how: "Every customer's rows sit in the same tables, each marked with its customer. The application filters on that mark everywhere.",
        isolation: 1,
        cost: 1,
        effort: 1,
        suits: "Many smaller customers, early products, low cost per customer.",
    },
    {
        id: "schema",
        name: "Separate schemas",
        how: "One database, but each customer gets its own set of tables. Data is apart by structure, not only by a filter.",
        isolation: 2,
        cost: 2,
        effort: 2,
        suits: "Mid-size customers who ask how their data is separated.",
    },
    {
        id: "database",
        name: "Separate databases",
        how: "Each customer has a database of its own, which can sit in the region or cloud account they require.",
        isolation: 3,
        cost: 3,
        effort: 3,
        suits: "Large or regulated customers, data residency requirements.",
    },
];

function Meter({ label, value, low, high }) {
    return (
        <div className="flex flex-col gap-1.5">
            <div className="flex items-baseline justify-between text-sm">
                <span className="text-[#2E3033]">{label}</span>
                <span className="text-[#55595E]">{[low, "Medium", high][value - 1]}</span>
            </div>
            <div aria-hidden className="flex gap-1">
                {[1, 2, 3].map((n) => (
                    <span key={n} className={`h-1.5 flex-1 rounded-[2px] transition-colors duration-500 ${n <= value ? "bg-[#0061AF]" : "bg-[#E2E7EC]"}`} />
                ))}
            </div>
        </div>
    );
}

function TenancyDiagram({ model }) {
    const fade = { initial: { opacity: 0, y: 8 }, animate: { opacity: 1, y: 0 }, exit: { opacity: 0, y: -6 }, transition: { duration: 0.35, ease } };
    return (
        <svg viewBox="0 0 720 400" className="h-auto w-full font-switzer" role="img" aria-label={`${model.name}: three customers on one application`}>
            {TENANTS.map((t, i) => (
                <g key={t.name}>
                    <rect x={40 + i * 230} y="16" width="180" height="56" rx="6" fill="#FFFFFF" stroke={t.color} strokeWidth="1.5" />
                    <text x={56 + i * 230} y="40" fontSize="12" fill="#55595E">Customer</text>
                    <text x={56 + i * 230} y="59" fontSize="15" fontWeight="500" fill="#2E3033">{t.name}</text>
                    <line x1={130 + i * 230} x2={130 + i * 230} y1="72" y2="150" stroke="#C9CFD6" strokeWidth="1.5" />
                </g>
            ))}
            <rect x="40" y="150" width="640" height="60" rx="6" fill="#004174" />
            <text x="360" y="178" textAnchor="middle" fontSize="16" fontWeight="500" fill="#FFFFFF">One application, one codebase</text>
            <text x="360" y="197" textAnchor="middle" fontSize="12" fill="#D5E2F2">Every request knows which customer it belongs to</text>

            <AnimatePresence mode="wait" initial={false}>
                {model.id === "shared" && (
                    <motion.g key="shared" {...fade}>
                        <line x1="360" x2="360" y1="210" y2="272" stroke="#5189C5" strokeWidth="1.5" />
                        <rect x="200" y="272" width="320" height="112" rx="6" fill="#FFFFFF" stroke="#C9CFD6" />
                        <text x="216" y="294" fontSize="12" fill="#55595E">One database, shared tables</text>
                        {[0, 1, 2, 0, 2, 1, 0].map((c, r) => (
                            <g key={r}>
                                <rect x="216" y={304 + r * 10.5} width="288" height="7" rx="1.5" fill={TENANTS[c].color} opacity="0.85" />
                            </g>
                        ))}
                    </motion.g>
                )}
                {model.id === "schema" && (
                    <motion.g key="schema" {...fade}>
                        <line x1="360" x2="360" y1="210" y2="262" stroke="#5189C5" strokeWidth="1.5" />
                        <rect x="130" y="262" width="460" height="124" rx="6" fill="#FFFFFF" stroke="#C9CFD6" />
                        <text x="146" y="284" fontSize="12" fill="#55595E">One database</text>
                        {TENANTS.map((t, i) => (
                            <g key={t.name}>
                                <rect x={146 + i * 148} y="296" width="132" height="76" rx="4" fill="#F8FAFC" stroke={t.color} strokeWidth="1.5" />
                                <text x={158 + i * 148} y="318" fontSize="12" fill="#2E3033">{t.name}</text>
                                {[0, 1, 2].map((r) => (
                                    <rect key={r} x={158 + i * 148} y={328 + r * 12} width="108" height="6" rx="1.5" fill={t.color} opacity="0.8" />
                                ))}
                            </g>
                        ))}
                    </motion.g>
                )}
                {model.id === "database" && (
                    <motion.g key="database" {...fade}>
                        {TENANTS.map((t, i) => (
                            <g key={t.name}>
                                <path d={`M360 210 V236 H${130 + i * 230} V272`} fill="none" stroke="#5189C5" strokeWidth="1.5" />
                                <rect x={40 + i * 230} y="272" width="180" height="112" rx="6" fill="#FFFFFF" stroke={t.color} strokeWidth="1.5" />
                                <text x={56 + i * 230} y="296" fontSize="12" fill="#2E3033">{t.name}</text>
                                <text x={56 + i * 230} y="312" fontSize="11" fill="#55595E">Own database</text>
                                {[0, 1, 2, 3].map((r) => (
                                    <rect key={r} x={56 + i * 230} y={324 + r * 12} width="148" height="6" rx="1.5" fill={t.color} opacity="0.8" />
                                ))}
                            </g>
                        ))}
                    </motion.g>
                )}
            </AnimatePresence>
        </svg>
    );
}

// Phones: the same three layers as blocks.
function TenancyStack({ model }) {
    return (
        <div className="flex flex-col gap-2">
            <div className="grid grid-cols-3 gap-2">
                {TENANTS.map((t) => (
                    <div key={t.name} className="rounded-ui-sm border bg-white p-2 text-center text-xs text-[#2E3033]" style={{ borderColor: t.color }}>
                        {t.name}
                    </div>
                ))}
            </div>
            <div className="rounded-ui-sm bg-[#004174] p-3 text-center text-sm font-medium text-white">One application</div>
            {model.id === "shared" && (
                <div className="rounded-ui-sm border border-[#C9CFD6] bg-white p-3">
                    <p className="text-xs text-[#55595E]">One database, shared tables</p>
                    <div className="mt-2 flex flex-col gap-1">
                        {[0, 1, 2, 0, 2].map((c, r) => (
                            <span key={r} className="h-1.5 rounded-[2px]" style={{ background: TENANTS[c].color }} />
                        ))}
                    </div>
                </div>
            )}
            {model.id === "schema" && (
                <div className="rounded-ui-sm border border-[#C9CFD6] bg-white p-2">
                    <p className="px-1 text-xs text-[#55595E]">One database</p>
                    <div className="mt-2 grid grid-cols-3 gap-2">
                        {TENANTS.map((t) => (
                            <span key={t.name} className="h-10 rounded-[4px] border-2 bg-[#F8FAFC]" style={{ borderColor: t.color }} />
                        ))}
                    </div>
                </div>
            )}
            {model.id === "database" && (
                <div className="grid grid-cols-3 gap-2">
                    {TENANTS.map((t) => (
                        <span key={t.name} className="h-14 rounded-ui-sm border-2 bg-white" style={{ borderColor: t.color }} />
                    ))}
                </div>
            )}
        </div>
    );
}

export function Tenancy() {
    // Steps through the three models on its own; hovering or focusing a model
    // shows it and pauses the cycle until the pointer or focus leaves.
    const { active: sel, setActive: setSel, playing, bind } = useAutoCycle(MODELS.length, 4500);
    const model = MODELS[sel];
    return (
        <section id="foundations" className={`${section} scroll-mt-[68px] bg-white`}>
            <div className="flex flex-col gap-10 sm:gap-14">
                <div className="flex max-w-[780px] flex-col gap-3">
                    <Heading accent="No Data Crossing">One Platform, Many Customers, </Heading>
                    <Lead>
                        Multi-tenant architecture decides how customers share the platform and how their data stays apart.
                        It is cheap to choose early and expensive to change later. Here are the three common models.
                    </Lead>
                </div>

                <div {...bind} className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-16">
                    <div className="flex flex-col gap-6 lg:col-span-5">
                        <div role="tablist" aria-label="Tenancy models" className="flex flex-col border-t border-[#C9CFD6]">
                            {MODELS.map((m, i) => (
                                <button
                                    key={m.id}
                                    type="button"
                                    role="tab"
                                    aria-selected={i === sel}
                                    onClick={() => setSel(i)}
                                    onMouseEnter={() => setSel(i)}
                                    onFocus={() => setSel(i)}
                                    className={`group relative flex min-h-14 cursor-pointer items-center justify-between gap-4 border-b border-[#C9CFD6] px-3 text-left text-lg font-medium transition-colors duration-300 sm:text-xl ${i === sel ? "bg-[#ECF2F9] text-[#0061AF]" : "text-[#2E3033] hover:bg-[#F1F3F5] hover:text-[#0061AF]"}`}
                                >
                                    {i === sel && (
                                        <span aria-hidden className="absolute inset-x-0 bottom-[-1px] h-[2px] overflow-hidden bg-[#AFC9E6]">
                                            <motion.span
                                                key={`${sel}-${playing}`}
                                                className="block h-full origin-left bg-[#0061AF]"
                                                initial={{ scaleX: playing ? 0 : 1 }}
                                                animate={{ scaleX: 1 }}
                                                transition={{ duration: playing ? 4.5 : 0, ease: "linear" }}
                                            />
                                        </span>
                                    )}
                                    {m.name}
                                    <Layers aria-hidden strokeWidth={1.75} className={`size-5 transition-opacity ${i === sel ? "opacity-100" : "opacity-0 group-hover:opacity-50"}`} />
                                </button>
                            ))}
                        </div>
                        <AnimatePresence mode="wait" initial={false}>
                            <motion.div key={model.id} role="tabpanel" initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -4 }} transition={{ duration: 0.3, ease }} className="flex flex-col gap-5">
                                <p className="text-base leading-[1.6] text-[#55595E] sm:text-lg">{model.how}</p>
                                <div className="flex flex-col gap-4">
                                    <Meter label="Isolation between customers" value={model.isolation} low="Lower" high="Highest" />
                                    <Meter label="Cost per customer" value={model.cost} low="Lowest" high="Highest" />
                                    <Meter label="Operations effort" value={model.effort} low="Lowest" high="Highest" />
                                </div>
                                <p className="border-t border-[#E2E7EC] pt-4 text-base text-[#2E3033]">
                                    <span className="text-[#55595E]">Suits: </span>
                                    {model.suits}
                                </p>
                            </motion.div>
                        </AnimatePresence>
                    </div>

                    <div className="rounded-ui-lg bg-[#F3F6F9] p-5 sm:p-8 lg:col-span-7">
                        <div className={`rounded-ui-md border border-[#D3DAE2] bg-white p-5 sm:p-6 ${shadow}`}>
                            <div className="mb-4 flex items-center justify-between text-sm text-[#55595E]">
                                <span>Example: three customers of the platform</span>
                                <span className="hidden sm:inline">{model.name}</span>
                            </div>
                            <div className="hidden sm:block">
                                <TenancyDiagram model={model} />
                            </div>
                            <div className="sm:hidden">
                                <TenancyStack model={model} />
                            </div>
                        </div>
                        <p className="mt-4 text-sm leading-[1.5] text-[#55595E]">
                            Many products mix models: smaller customers share, a large one gets its own database.
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
}

// ---------------------------------------------------------------------------
// 4. SaaS discovery, beside a photograph of a working session.
// ---------------------------------------------------------------------------

const QUESTIONS = [
    { q: "Who pays, and who uses it?", a: "The buyer and the daily user are often different people with different reasons to say yes." },
    { q: "What do customers do today instead?", a: "Spreadsheets, email or another tool: that is what the product has to beat." },
    { q: "Which integration would make them buy?", a: "Often one connection, to SAP or the identity provider, decides the deal." },
    { q: "How will you charge?", a: "Per user, per customer or per transaction. Pricing shapes the architecture more than expected." },
    { q: "What will a security review ask?", a: "Enterprise buyers send questionnaires. Knowing the answers early shapes the foundations." },
];

const OUTPUTS = [
    { Icon: FileSearch, name: "Product scope and MVP cut" },
    { Icon: Layers, name: "Architecture outline and tenancy model" },
    { Icon: GitBranch, name: "Release plan for the first customers" },
];

export function Discovery() {
    return (
        <section className={`${section} bg-[#F3F6F9]`}>
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-16">
                <Photo src={discoveryPhoto} alt="A product team working through plans around a table" className="aspect-[4/3] lg:col-span-5 lg:aspect-auto lg:min-h-[600px]" position="object-[50%_40%]" />
                <div className="flex flex-col gap-8 lg:col-span-7">
                    <div className="flex flex-col gap-3">
                        <Heading accent="Not Just the Build">Discovery That Tests the Business, </Heading>
                        <Lead className="max-w-[620px]">
                            We shape product scope and technical foundations around user needs, security, integration and
                            future evolution. These are the questions we work through first.
                        </Lead>
                    </div>
                    <dl className="flex flex-col border-t border-[#C9CFD6]">
                        {QUESTIONS.map((x) => (
                            <div key={x.q} className="grid grid-cols-1 gap-1 border-b border-[#C9CFD6] py-4 sm:grid-cols-[minmax(0,260px)_1fr] sm:gap-8">
                                <dt className="text-lg font-medium text-[#2E3033]">{x.q}</dt>
                                <dd className="text-base font-light leading-[1.5] text-[#55595E]">{x.a}</dd>
                            </div>
                        ))}
                    </dl>
                    <div className="flex flex-col gap-3">
                        <p className="text-sm text-[#55595E]">You leave discovery with</p>
                        <ul className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                            {OUTPUTS.map(({ Icon, name }) => (
                                <li key={name} className="flex items-center gap-3 rounded-ui-sm border border-[#D3DAE2] bg-white p-3">
                                    <span className="flex size-10 shrink-0 items-center justify-center rounded-[10px] bg-[#ECF2F9]">
                                        <Icon aria-hidden strokeWidth={1.75} className="size-5 text-[#005192]" />
                                    </span>
                                    <span className="text-sm font-medium leading-snug text-[#2E3033]">{name}</span>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            </div>
        </section>
    );
}
