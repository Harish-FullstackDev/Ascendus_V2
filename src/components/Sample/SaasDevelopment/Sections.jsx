"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { AlertTriangle, ArrowDown, ArrowUp, Check, FileSearch, GitBranch, Layers } from "lucide-react";
import { ExampleLabel, Heading, Lead, Photo, Tag, ease, section, shadow } from "@/components/Services/DigitalEngineering/Common";
import discoveryPhoto from "@/assets/Services/MicrosoftAms/why-choose-ams.webp";

// SaaS Development sample (playbook section 47). One example product runs down
// the page: a supplier onboarding platform sold to procurement teams, where
// every customer company is a tenant.

// ---------------------------------------------------------------------------
// 1. The MVP cut. Twelve candidate features in priority order; the visitor
// moves the line, and the readout says what that version one would prove.
// ---------------------------------------------------------------------------

const FEATURES = [
    "Supplier invitation and sign-up",
    "Document upload with expiry tracking",
    "Approval workflow",
    "Customer admin and roles",
    "Email notifications",
    "Basic reports",
    "Single sign-on with the customer's identity provider",
    "Export to SAP and other ERPs",
    "Supplier risk scoring",
    "Mobile app for suppliers",
    "Custom branding per customer",
    "Marketplace integrations",
];

function verdict(n) {
    if (n <= 3) return { tone: "amber", head: "Too thin to sell", text: "Customers could try it, but nothing here proves they would pay for it." };
    if (n <= 7) return { tone: "green", head: "Enough to prove the idea", text: "Real customers can run their supplier onboarding end to end, and you learn what they use." };
    return { tone: "amber", head: "A big first release", text: "More to build and test before anyone uses it, and slower to learn what matters." };
}

export function MvpCut() {
    const [cut, setCut] = useState(6);
    const v = verdict(cut);
    const move = (d) => setCut((c) => Math.min(FEATURES.length - 1, Math.max(1, c + d)));

    return (
        <section className={`${section} bg-white`}>
            <div className="flex flex-col gap-10 sm:gap-14">
                <div className="flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between lg:gap-16">
                    <Heading accent="proves the idea" className="max-w-[560px]">
                        Start with the smallest product that{" "}
                    </Heading>
                    <Lead className="max-w-[540px]">
                        An unclear MVP is where many SaaS products lose their first year. We shape the scope around the
                        users who must adopt it and the customers who must pay for it. Move the line to see the trade.
                    </Lead>
                </div>

                <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-16">
                    <div className="lg:col-span-7">
                        <ExampleLabel className="mb-3">Example product: a supplier onboarding platform</ExampleLabel>
                        <ol className="flex flex-col">
                            {FEATURES.map((f, i) => {
                                const inMvp = i < cut;
                                return (
                                    <li key={f}>
                                        {i === cut && (
                                            <motion.div layoutId="mvp-line" transition={{ duration: 0.45, ease }} className="relative my-2 flex items-center gap-3" aria-hidden>
                                                <span className="h-0 flex-1 border-t-2 border-dashed border-[#0061AF]" />
                                                <span className="rounded-[4px] bg-[#0061AF] px-2.5 py-1 text-xs font-medium text-white">Version one ends here</span>
                                            </motion.div>
                                        )}
                                        <button
                                            type="button"
                                            onClick={() => setCut(Math.min(FEATURES.length - 1, i + 1))}
                                            className={`group flex w-full items-center gap-4 border-b border-[#E2E7EC] py-3 text-left transition-colors duration-300 hover:bg-[#F8FAFC] ${inMvp ? "" : "opacity-60 hover:opacity-100"}`}
                                        >
                                            <span className="w-6 text-sm tabular-nums text-[#8A9099]">{i + 1}</span>
                                            <span className={`flex-1 text-base sm:text-lg ${inMvp ? "text-[#2E3033]" : "text-[#55595E]"}`}>{f}</span>
                                            <Tag tone={inMvp ? "blue" : "grey"}>{inMvp ? "Version one" : "Later"}</Tag>
                                        </button>
                                    </li>
                                );
                            })}
                        </ol>
                    </div>

                    <div className="lg:col-span-5">
                        <div className={`flex flex-col gap-6 rounded-ui-lg border border-[#D3DAE2] bg-white p-6 lg:sticky lg:top-[calc(var(--nav-offset,0px)+32px)] ${shadow}`}>
                            <div className="flex items-baseline justify-between">
                                <p className="text-sm text-[#55595E]">Version one</p>
                                <p className="text-sm tabular-nums text-[#55595E]">{cut} of {FEATURES.length} features</p>
                            </div>
                            <div aria-hidden className="flex gap-1">
                                {FEATURES.map((f, i) => (
                                    <span key={f} className={`h-2 flex-1 rounded-[2px] transition-colors duration-300 ${i < cut ? "bg-[#0061AF]" : "bg-[#E2E7EC]"}`} />
                                ))}
                            </div>
                            <AnimatePresence mode="wait" initial={false}>
                                <motion.div key={v.head} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -4 }} transition={{ duration: 0.25, ease }} className="flex flex-col gap-2">
                                    <p className={`text-xl font-medium ${v.tone === "green" ? "text-[#1C7A4A]" : "text-[#8A5300]"}`}>{v.head}</p>
                                    <p className="text-base leading-[1.5] text-[#55595E]">{v.text}</p>
                                </motion.div>
                            </AnimatePresence>
                            <div className="flex gap-3">
                                <button type="button" onClick={() => move(-1)} disabled={cut <= 1} className="inline-flex min-h-11 flex-1 items-center justify-center gap-2 rounded-ui-sm border border-[#C9CFD6] text-[#2E3033] transition-colors hover:border-[#0061AF] hover:text-[#0061AF] disabled:opacity-40">
                                    <ArrowUp aria-hidden className="size-4" /> Fewer
                                </button>
                                <button type="button" onClick={() => move(1)} disabled={cut >= FEATURES.length - 1} className="inline-flex min-h-11 flex-1 items-center justify-center gap-2 rounded-ui-sm border border-[#C9CFD6] text-[#2E3033] transition-colors hover:border-[#0061AF] hover:text-[#0061AF] disabled:opacity-40">
                                    <ArrowDown aria-hidden className="size-4" /> More
                                </button>
                            </div>
                            <p className="border-t border-[#E2E7EC] pt-4 text-sm leading-[1.5] text-[#55595E]">
                                Click any feature to end version one after it.
                            </p>
                        </div>
                    </div>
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
    const [built, setBuilt] = useState(false);
    return (
        <section className={`${section} bg-[#F3F6F9]`}>
            <div className="flex flex-col gap-10 sm:gap-12">
                <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between lg:gap-16">
                    <div className="flex max-w-[680px] flex-col gap-3">
                        <Heading accent="after launch">Problems that surface </Heading>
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
                                onClick={() => setBuilt(val)}
                                className={`min-h-10 rounded-[6px] px-4 text-sm font-medium transition-colors duration-300 sm:text-base ${built === val ? "bg-[#00223D] text-white" : "text-[#55595E] hover:text-[#2E3033]"}`}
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
                                <div className={`relative min-h-[176px] rounded-ui-md border bg-white p-5 transition-colors duration-500 ${built ? "border-[#BFDCCB]" : "border-[#E8D3B5]"}`}>
                                    <div className="flex items-center gap-2">
                                        {built ? (
                                            <Check aria-hidden strokeWidth={2.25} className="size-4 text-[#1C7A4A]" />
                                        ) : (
                                            <AlertTriangle aria-hidden strokeWidth={2} className="size-4 text-[#B26A00]" />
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
                                <span aria-hidden className={`mx-auto hidden h-6 w-px md:block ${built ? "bg-[#1C7A4A]" : "border-l border-dashed border-[#B26A00]"}`} />
                                <div className="flex items-center gap-3 md:justify-center">
                                    <span aria-hidden className={`absolute left-[5px] grid size-[13px] place-items-center rounded-[3px] border-2 bg-white md:static ${built ? "border-[#1C7A4A]" : "border-[#B26A00]"}`} />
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
    { name: "Hospital network", color: "#1C5F85" },
    { name: "Contractor", color: "#2D8EC5" },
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
            <text x="360" y="197" textAnchor="middle" fontSize="12" fill="#BFD6EA">Every request knows which customer it belongs to</text>

            <AnimatePresence mode="wait" initial={false}>
                {model.id === "shared" && (
                    <motion.g key="shared" {...fade}>
                        <line x1="360" x2="360" y1="210" y2="272" stroke="#2D8EC5" strokeWidth="1.5" />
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
                        <line x1="360" x2="360" y1="210" y2="262" stroke="#2D8EC5" strokeWidth="1.5" />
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
                                <path d={`M360 210 V236 H${130 + i * 230} V272`} fill="none" stroke="#2D8EC5" strokeWidth="1.5" />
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
    const [sel, setSel] = useState(0);
    const model = MODELS[sel];
    return (
        <section id="foundations" className={`${section} scroll-mt-[68px] bg-white`}>
            <div className="flex flex-col gap-10 sm:gap-14">
                <div className="flex max-w-[780px] flex-col gap-3">
                    <Heading accent="no data crossing">One platform, many customers, </Heading>
                    <Lead>
                        Multi-tenant architecture decides how customers share the platform and how their data stays apart.
                        It is cheap to choose early and expensive to change later. Here are the three common models.
                    </Lead>
                </div>

                <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-16">
                    <div className="flex flex-col gap-6 lg:col-span-5">
                        <div role="tablist" aria-label="Tenancy models" className="flex flex-col border-t border-[#C9CFD6]">
                            {MODELS.map((m, i) => (
                                <button
                                    key={m.id}
                                    type="button"
                                    role="tab"
                                    aria-selected={i === sel}
                                    onClick={() => setSel(i)}
                                    className={`group flex min-h-14 items-center justify-between gap-4 border-b border-[#C9CFD6] text-left text-lg font-medium transition-colors sm:text-xl ${i === sel ? "text-[#0061AF]" : "text-[#2E3033] hover:text-[#0061AF]"}`}
                                >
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
                        <Heading accent="not just the build">Discovery that tests the business, </Heading>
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
                                        <Icon aria-hidden strokeWidth={1.75} className="size-5 text-[#1C5F85]" />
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
