"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowDown, ArrowRight, Bot, Check, CircleAlert, ClipboardCheck, Mail, ScanText, UserSearch } from "lucide-react";
import { ExampleLabel, Heading, Lead, ease, section, shadow } from "@/components/Services/DigitalEngineering/Common";
import { CRITERIA, INVERSE, LAYERS, PHASES, PROBLEMS, READINESS, SOURCES, STATS, USE_CASES } from "./More";

// AI & Intelligent Automation (playbook section 58). One illustrative
// example runs down the page: supplier documents arriving by email, from
// choosing the use case, to the two paths a document takes, to the data
// checks and the phases that take it to production.

// Same props on server and client; reduced motion snaps to the end state.
function useReveal() {
    const reduce = useReducedMotion();
    return (from, to, duration, delay = 0) => ({
        initial: from,
        whileInView: to,
        viewport: { once: true, amount: 0.2 },
        transition: reduce ? { duration: 0 } : { duration, ease, delay },
    });
}

function Header({ title, accent, lead }) {
    return (
        <div className="flex flex-col gap-3">
            <Heading accent={accent} className="max-w-[720px]">{title}</Heading>
            <Lead className="max-w-[767px]">{lead}</Lead>
        </div>
    );
}

const card = `rounded-ui-lg border border-[#E2E6EC] bg-white p-6 sm:p-8 ${shadow}`;
const note = "font-normal text-[#55595E]";

// ---------------------------------------------------------------------------
// 3. Business challenges: the GCC spending gap (sourced), narrowing like a
// funnel, then the five playbook problems. The page's one authored motion:
// each funnel row opens from its centre, widest first.
// ---------------------------------------------------------------------------

const FUNNEL = [
    { width: "w-full", tone: "bg-[#E8F1FA]" },
    { width: "w-[92%] md:w-[84%]", tone: "bg-[#E8F1FA]" },
    { width: "w-[84%] md:w-[68%]", tone: "bg-[#E2E6EC]" },
];

export function Spending() {
    const reduce = useReducedMotion();
    const reveal = useReveal();
    return (
        <section className={`${section} bg-white`}>
            <div className="flex flex-col gap-10 sm:gap-12">
                <Header
                    title="Spending Rises, "
                    accent="Scaling Does Not"
                    lead="Most GCC technology leaders expect to spend more on AI. Far fewer have scaled transformation across the business, and fewer still manage AI costs against business value."
                />
                <div className={card}>
                    <motion.ol initial="hidden" whileInView="shown" viewport={{ once: true, amount: 0.4 }} className="mx-auto flex max-w-[960px] flex-col items-center gap-3">
                        {STATS.rows.map((r, i) => (
                            <motion.li
                                key={r.value}
                                variants={{
                                    hidden: { clipPath: "inset(0 50% 0 50% round 8px)" },
                                    shown: { clipPath: "inset(0 0% 0 0% round 8px)", transition: reduce ? { duration: 0 } : { duration: 0.7, ease, delay: 0.15 + i * 0.3 } },
                                }}
                                className={`flex flex-col gap-1 rounded-ui-sm px-5 py-4 sm:flex-row sm:items-center sm:gap-6 sm:px-6 ${FUNNEL[i].width} ${FUNNEL[i].tone}`}
                            >
                                <span className="w-24 shrink-0 text-[34px] font-medium leading-none text-[#004174] sm:text-[40px]">{r.value}</span>
                                <span className="text-base leading-[1.5] text-[#2E3033]">{r.text}</span>
                            </motion.li>
                        ))}
                    </motion.ol>
                    <p className="mt-6 text-center text-sm text-[#55595E]">
                        Source:{" "}
                        <a href={STATS.source.href} target="_blank" rel="noopener noreferrer" className="underline decoration-[#C5D6E6] underline-offset-4 transition-colors hover:text-[#0061AF] hover:decoration-[#0061AF]">
                            {STATS.source.label}
                        </a>
                    </p>
                </div>
                <motion.ul {...reveal({ opacity: 0 }, { opacity: 1 }, 0.5, 0.2)} aria-label="Where AI programmes stall" className="flex flex-wrap items-center gap-x-6 gap-y-3">
                    {PROBLEMS.map((p, i) => (
                        <li key={p} className="flex items-center gap-6 text-base font-medium text-[#2E3033] sm:text-lg">
                            {i > 0 && <span aria-hidden className="hidden text-[#A4A9B0] lg:inline">/</span>}
                            {p}
                        </li>
                    ))}
                </motion.ul>
            </div>
        </section>
    );
}

// ---------------------------------------------------------------------------
// 4. Solution story: "identify practical use cases" as a scoring matrix.
// ---------------------------------------------------------------------------

// Colour shows how favourable a score is, not its size: for effort and
// risk (INVERSE), Low is the good result.
const LEVEL = {
    Favourable: "bg-[#004174] text-white",
    Mixed: "bg-[#D5E2F2] text-[#004174]",
    Unfavourable: "bg-[#E2E6EC] text-[#55595E]",
};
const FAVOUR = { High: "Favourable", Medium: "Mixed", Low: "Unfavourable" };
const FAVOUR_INVERSE = { High: "Unfavourable", Medium: "Mixed", Low: "Favourable" };

function Level({ value, col }) {
    const tone = LEVEL[(INVERSE[col] ? FAVOUR_INVERSE : FAVOUR)[value]];
    return <span className={`inline-block rounded-[4px] px-2.5 py-1 text-sm font-medium ${tone}`}>{value}</span>;
}

function ChosenTag() {
    return <span className="inline-block whitespace-nowrap rounded-[4px] bg-[#00223D] px-2 py-0.5 text-xs font-medium text-white">Chosen first</span>;
}

export function UseCases() {
    const reveal = useReveal();
    return (
        <section className={`${section} bg-[#F3F6F9]`}>
            <div className="flex flex-col gap-10 sm:gap-12">
                <Header
                    title="Pick the Use Case "
                    accent="the Data Can Support"
                    lead="We identify practical use cases and score each one on value, data readiness, integration effort and risk before anything is built."
                />
                <motion.div {...reveal({ opacity: 0, y: 12 }, { opacity: 1, y: 0 }, 0.6)} className={card}>
                    <ExampleLabel className={`mb-5 ${note}`}>Illustrative example. Real use cases and scores are agreed in discovery.</ExampleLabel>

                    <table className="hidden w-full border-collapse text-left md:table">
                        <thead>
                            <tr className="bg-[#F3F6F9] text-sm text-[#2E3033]">
                                <th scope="col" className="rounded-l-[6px] px-4 py-3 font-medium">Candidate process</th>
                                {CRITERIA.map((c, i) => (
                                    <th key={c} scope="col" className={`px-4 py-3 font-medium ${i === CRITERIA.length - 1 ? "rounded-r-[6px]" : ""}`}>{c}</th>
                                ))}
                            </tr>
                        </thead>
                        <tbody>
                            {USE_CASES.map((u) => (
                                <tr key={u.name} className="border-b border-[#E2E6EC] transition-colors duration-300 last:border-b-0 hover:bg-[#F7F9FB]">
                                    <th scope="row" className="px-4 py-3.5 font-normal">
                                        <span className="flex flex-wrap items-center gap-2">
                                            <span className={u.chosen ? "text-base font-medium text-[#0061AF]" : "text-base text-[#2E3033]"}>{u.name}</span>
                                            {u.chosen && <ChosenTag />}
                                        </span>
                                    </th>
                                    {u.scores.map((s, i) => (
                                        <td key={CRITERIA[i]} className="px-4 py-3.5">
                                            <Level value={s} col={i} />
                                        </td>
                                    ))}
                                </tr>
                            ))}
                        </tbody>
                    </table>

                    {/* Phones: one card per candidate. */}
                    <ul className="flex flex-col gap-3 md:hidden">
                        {USE_CASES.map((u) => (
                            <li key={u.name} className={`rounded-ui-sm border p-4 ${u.chosen ? "border-[#0061AF]" : "border-[#E2E6EC]"}`}>
                                <p className="mb-3 flex flex-wrap items-center gap-2">
                                    <span className={u.chosen ? "font-medium text-[#0061AF]" : "font-medium text-[#2E3033]"}>{u.name}</span>
                                    {u.chosen && <ChosenTag />}
                                </p>
                                <dl className="grid grid-cols-2 gap-x-4 gap-y-2.5">
                                    {u.scores.map((s, i) => (
                                        <div key={CRITERIA[i]} className="flex flex-col items-start gap-1">
                                            <dt className="text-sm text-[#55595E]">{CRITERIA[i]}</dt>
                                            <dd><Level value={s} col={i} /></dd>
                                        </div>
                                    ))}
                                </dl>
                            </li>
                        ))}
                    </ul>

                    <ul aria-label="Key" className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-sm text-[#55595E]">
                        <li>Colour shows how favourable each score is. Low effort and low risk are favourable.</li>
                        {Object.keys(LEVEL).map((k) => (
                            <li key={k} className="flex items-center gap-2">
                                <span aria-hidden className={`size-3 rounded-[3px] ${LEVEL[k].split(" ")[0]}`} />
                                {k}
                            </li>
                        ))}
                    </ul>
                </motion.div>
            </div>
        </section>
    );
}

// ---------------------------------------------------------------------------
// 5. Capabilities (document automation, workflow, governance): one document,
// two paths. Anything the software is unsure about goes to a person first.
// ---------------------------------------------------------------------------

function FlowArrow() {
    return (
        <span aria-hidden className="grid place-items-center py-1 text-[#A4A9B0] md:py-0">
            <ArrowRight strokeWidth={1.75} className="hidden size-5 md:block" />
            <ArrowDown strokeWidth={1.75} className="size-5 md:hidden" />
        </span>
    );
}

function FlowStep({ Icon, title, text }) {
    return (
        <div className="flex items-start gap-3 rounded-ui-md bg-[#F3F6F9] p-4">
            <Icon aria-hidden strokeWidth={1.75} className="mt-0.5 size-5 shrink-0 text-[#1C5F85]" />
            <span className="flex flex-col gap-0.5">
                <span className="text-base font-medium text-[#2E3033]">{title}</span>
                <span className="text-sm text-[#55595E]">{text}</span>
            </span>
        </div>
    );
}

export function TwoPaths() {
    const reveal = useReveal();
    return (
        <section id="two-paths" className={`${section} scroll-mt-[68px] bg-white`}>
            <div className="flex flex-col gap-10 sm:gap-12">
                <Header
                    title="One Document, "
                    accent="Two Paths"
                    lead="Software reads the document. Anything it is unsure about goes to a person before it reaches SAP."
                />
                <motion.div {...reveal({ opacity: 0, y: 12 }, { opacity: 1, y: 0 }, 0.6)} className={card}>
                    <ExampleLabel className={`mb-6 ${note}`}>Illustrative example: a supplier invoice arriving by email.</ExampleLabel>
                    <div className="grid grid-cols-1 md:grid-cols-[minmax(0,1fr)_40px_minmax(0,1fr)_40px_minmax(0,1.3fr)] md:items-center">
                        <FlowStep Icon={Mail} title="Email arrives" text="Inbound PDF invoice" />
                        <FlowArrow />
                        <FlowStep Icon={ScanText} title="Extract fields" text="Vendor, IBAN, line items" />
                        <FlowArrow />
                        <div className="flex flex-col gap-3">
                            <div className="flex flex-col gap-1 rounded-ui-md border border-[#BFDCCB] bg-[#E7F4EC] p-4">
                                <span className="flex items-center justify-between gap-3 text-sm font-medium text-[#1C7A4A]">
                                    High confidence (above 95%)
                                    <Check aria-hidden strokeWidth={2} className="size-4 shrink-0" />
                                </span>
                                <span className="text-base font-medium text-[#2E3033]">Post to SAP automatically</span>
                                <span className="text-sm text-[#55595E]">Journal created directly in S/4HANA</span>
                            </div>
                            <div className="flex flex-col gap-1 rounded-ui-md bg-[#004174] p-4 text-white">
                                <span className="flex items-center justify-between gap-3 text-sm font-medium text-white/80">
                                    Low confidence
                                    <UserSearch aria-hidden strokeWidth={1.75} className="size-4 shrink-0" />
                                </span>
                                <span className="text-base font-medium">Human review queue</span>
                                <span className="text-sm text-white/80">Sent to Accounts Payable with the uncertain fields marked</span>
                                <span className="mt-2 border-t border-white/20 pt-2.5 text-sm">Then posted to SAP after approval</span>
                            </div>
                        </div>
                    </div>
                    <p className="mt-6 flex items-start gap-2.5 rounded-ui-sm bg-[#F3F6F9] px-4 py-3 text-sm text-[#2E3033]">
                        <ClipboardCheck aria-hidden strokeWidth={1.75} className="mt-0.5 size-4 shrink-0 text-[#1C5F85]" />
                        Audit log: every read, change and approval is recorded permanently.
                    </p>
                </motion.div>
            </div>
        </section>
    );
}

// ---------------------------------------------------------------------------
// Data readiness: each source against the same short list. Supplier master
// is the source the chosen use case depends on, so it is marked.
// ---------------------------------------------------------------------------

function SourceCheck({ gap }) {
    if (!gap) {
        return (
            <span className="inline-flex items-center gap-1.5 text-sm font-medium text-[#1C7A4A]">
                <Check aria-hidden strokeWidth={2} className="size-4 shrink-0" />
                Pass
            </span>
        );
    }
    return (
        <span className="inline-flex items-start gap-1.5 rounded-[4px] bg-[#FBF0E1] px-2 py-1 text-sm text-[#7A4A00]">
            <CircleAlert aria-hidden strokeWidth={1.75} className="mt-0.5 size-4 shrink-0 text-[#B26A00]" />
            {gap}
        </span>
    );
}

export function DataReady() {
    const reveal = useReveal();
    return (
        <section className={`${section} bg-[#F3F6F9]`}>
            <div className="flex flex-col gap-10 sm:gap-12">
                <Header title="Is the Data " accent="Ready?" lead="Before any build, each data source is checked against the same short list." />
                <motion.div {...reveal({ opacity: 0, y: 12 }, { opacity: 1, y: 0 }, 0.6)} className={card}>
                    <ExampleLabel className={`mb-5 ${note}`}>Illustrative example. Real criteria are agreed with data owners.</ExampleLabel>

                    <table className="hidden w-full table-fixed border-collapse text-left md:table">
                        <thead>
                            <tr className="text-sm">
                                <th scope="col" className="rounded-l-[6px] bg-[#F3F6F9] px-4 py-3 font-medium text-[#2E3033]">Criterion</th>
                                {SOURCES.map((s, i) => (
                                    <th key={s} scope="col" className={`px-4 py-3 font-medium ${i === 0 ? "bg-[#004174] text-white" : "bg-[#F3F6F9] text-[#2E3033]"} ${i === SOURCES.length - 1 ? "rounded-r-[6px]" : ""}`}>
                                        {s}
                                    </th>
                                ))}
                            </tr>
                        </thead>
                        <tbody>
                            {READINESS.map((r) => (
                                <tr key={r.name} className="border-b border-[#E2E6EC] last:border-b-0">
                                    <th scope="row" className="px-4 py-3.5 text-sm font-normal text-[#2E3033]">{r.name}</th>
                                    {r.checks.map((gap, i) => (
                                        <td key={SOURCES[i]} className={`px-4 py-3.5 ${i === 0 ? "bg-[#F4F8FC]" : ""}`}>
                                            <SourceCheck gap={gap} />
                                        </td>
                                    ))}
                                </tr>
                            ))}
                        </tbody>
                    </table>

                    {/* Phones: one card per source. */}
                    <ul className="flex flex-col gap-3 md:hidden">
                        {SOURCES.map((s, i) => (
                            <li key={s} className={`rounded-ui-sm border p-4 ${i === 0 ? "border-[#004174]" : "border-[#E2E6EC]"}`}>
                                <p className="mb-3 font-medium text-[#2E3033]">{s}</p>
                                <dl className="flex flex-col gap-2.5">
                                    {READINESS.map((r) => (
                                        <div key={r.name} className="flex flex-col items-start gap-1">
                                            <dt className="text-sm text-[#55595E]">{r.name}</dt>
                                            <dd><SourceCheck gap={r.checks[i]} /></dd>
                                        </div>
                                    ))}
                                </dl>
                            </li>
                        ))}
                    </ul>
                    <p className="mt-5 text-sm text-[#55595E]">Supplier master feeds the chosen use case, so its gaps are fixed first.</p>
                </motion.div>
            </div>
        </section>
    );
}

// ---------------------------------------------------------------------------
// 7. Technologies and platforms: three layers of one workflow.
// ---------------------------------------------------------------------------

const ICONS = { bot: Bot, scan: ScanText };

export function Platforms() {
    const reveal = useReveal();
    return (
        <section className={`${section} bg-white`}>
            <div className="flex flex-col gap-10 sm:gap-12">
                <Header title="Platforms " accent="We Work With" lead="Chosen to fit what you already run, not the other way round." />
                <motion.div {...reveal({ opacity: 0, y: 12 }, { opacity: 1, y: 0 }, 0.6)} className={card}>
                    <ul className="grid grid-cols-1 gap-8 md:grid-cols-3 md:gap-6">
                        {LAYERS.map((layer) => (
                            <li key={layer.name} className="group flex flex-col gap-4">
                                <div className="flex flex-col gap-1">
                                    <h3 className="text-lg font-medium text-[#2E3033] transition-colors duration-300 group-hover:text-[#0061AF]">{layer.name}</h3>
                                    <p className="text-sm text-[#55595E]">{layer.text}</p>
                                </div>
                                <ul className="flex flex-col gap-2.5">
                                    {layer.items.map((x) => {
                                        const Icon = x.icon && ICONS[x.icon];
                                        return (
                                            <li
                                                key={x.name}
                                                className="flex min-h-14 items-center justify-center gap-2.5 rounded-ui-sm border border-[#E2E6EC] bg-[#F7F9FB] px-4 py-3 transition-[border-color,background-color] duration-300 group-hover:border-[#C5D6E6] group-hover:bg-white"
                                            >
                                                {x.logo && <Image src={x.logo} alt="" width={x.wide ? 46 : 22} height={22} style={{ width: x.wide ? 46 : 22, height: 22 }} className="shrink-0 object-contain" />}
                                                {Icon && <Icon aria-hidden strokeWidth={1.75} className="size-[22px] shrink-0 text-[#1C5F85]" />}
                                                {x.suffix ? (
                                                    <span className="text-lg font-medium text-[#108ECE]">
                                                        {x.suffix}
                                                        <span className="sr-only"> ({x.name})</span>
                                                    </span>
                                                ) : (
                                                    <span className="text-base font-medium text-[#2E3033]">{x.name}</span>
                                                )}
                                            </li>
                                        );
                                    })}
                                </ul>
                            </li>
                        ))}
                    </ul>
                    <p className="mt-8 text-xs leading-[1.5] text-[#717782]">
                        Names describe platforms we work with. They do not imply a vendor partnership, accreditation or certification. Logos are trademarks of their owners.
                    </p>
                </motion.div>
            </div>
        </section>
    );
}

// ---------------------------------------------------------------------------
// 9. Delivery methodology: four phases rising to production, each closed by
// an exit criterion. The order matters, so each phase carries its number.
// ---------------------------------------------------------------------------

const RISE = ["md:min-h-[200px]", "md:min-h-[236px]", "md:min-h-[272px]", "md:min-h-[308px]"];

export function PilotToProduction() {
    const reveal = useReveal();
    return (
        <section className={`${section} bg-[#F3F6F9]`}>
            <div className="flex flex-col gap-10 sm:gap-12">
                <Header
                    title="Pilot to Production, "
                    accent="With Exit Criteria"
                    lead="A phase is complete only when its exit criterion is met. If it is not, we stop and say so."
                />
                <div className={card}>
                    <ExampleLabel className={`mb-8 ${note}`}>Typical shape. Criteria and thresholds are agreed with you.</ExampleLabel>
                    <ol className="grid grid-cols-1 gap-3 sm:grid-cols-2 md:grid-cols-4 md:items-end">
                        {PHASES.map((p, i) => (
                            <motion.li
                                key={p.name}
                                {...reveal({ opacity: 0, y: 14 }, { opacity: 1, y: 0 }, 0.5, i * 0.08)}
                                className={`flex flex-col gap-6 rounded-ui-md p-5 ${RISE[i]} ${p.target ? "bg-[#004174] text-white" : "bg-[#ECF2F9] text-[#2E3033]"}`}
                            >
                                <div className="flex items-center justify-between gap-3">
                                    <span className="flex items-center gap-3">
                                        <span className={`grid size-7 shrink-0 place-items-center rounded-full text-sm font-medium ${p.target ? "bg-white text-[#004174]" : "bg-white text-[#1C5F85]"}`}>{i + 1}</span>
                                        <span className="text-xl font-medium">{p.name}</span>
                                    </span>
                                    {p.target && <span className="rounded-[4px] bg-white/15 px-2 py-0.5 text-xs font-medium">Production</span>}
                                </div>
                                <div className="mt-auto flex flex-col gap-1">
                                    <span className={`text-sm font-medium ${p.target ? "text-white" : "text-[#00223D]"}`}>Exit criterion</span>
                                    <span className={`text-sm leading-[1.5] ${p.target ? "text-white/85" : "text-[#55595E]"}`}>{p.exit}</span>
                                </div>
                            </motion.li>
                        ))}
                    </ol>
                    <p className="mt-6 text-center text-sm text-[#55595E]">No phase starts until the one before it has met its exit criterion.</p>
                </div>
            </div>
        </section>
    );
}
