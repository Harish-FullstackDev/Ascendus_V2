"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
    ArrowDown, ArrowRight, BellRing, Building2, Cable, Clock3, Database, FileOutput, Hammer, Inbox, Network,
    Percent, ReceiptText, RotateCcw, SearchCheck, ShieldCheck, UserRound, Wrench, Zap,
} from "lucide-react";
import { Heading, Lead, Photo, ease, section, shadow } from "@/components/Services/DigitalEngineering/Common";
import decisionsPhoto from "@/assets/Services/SapMigration/outcomes.webp";
import {
    BREAKS, DECISIONS, ESTABLISH, FRAMEWORKS, LANDSCAPES, LAYERS, ROUTE, SCENARIOS, STAGES, STEP_ROLES,
} from "./More";

// SAP E-Invoicing Integration (playbook section 30). Sections follow the
// reference; leads sit under their headings and numbers become icons.

function Header({ title, accent, lead, width = "max-w-[620px]" }) {
    return (
        <div className="flex flex-col gap-3">
            <Heading accent={accent} className={width}>{title}</Heading>
            {lead && <Lead className="max-w-[640px]">{lead}</Lead>}
        </div>
    );
}

const ICONS = { billing: ReceiptText, tax: Percent, output: FileOutput, interface: Cable, platform: Building2 };

// Segmented control shared by the three interactive sections. Hover, focus
// or click selects, as the reference's captions describe.
function Segmented({ options, value, onChange, label, dark = false }) {
    return (
        <div role="tablist" aria-label={label} className={`flex flex-wrap gap-1 rounded-ui-md p-1 ${dark ? "bg-[#0A3A52]" : "border border-[#D5DBE2] bg-white"}`}>
            {options.map((o) => {
                const on = o.id === value;
                return (
                    <button
                        key={o.id}
                        type="button"
                        role="tab"
                        aria-selected={on}
                        onClick={() => onChange(o.id)}
                        onMouseEnter={() => onChange(o.id)}
                        onFocus={() => onChange(o.id)}
                        className={`rounded-ui-sm px-4 py-2 text-sm font-medium transition-colors duration-200 ${
                            on ? "bg-[#0061AF] text-white" : dark ? "text-white/80 hover:text-white" : "text-[#2E3033] hover:bg-[#F3F6F9]"
                        }`}
                    >
                        {o.label}
                    </button>
                );
            })}
        </div>
    );
}

function Fade({ id, children, className = "" }) {
    const reduce = useReducedMotion();
    return (
        <AnimatePresence mode="wait" initial={false}>
            <motion.div
                key={id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={reduce ? { duration: 0 } : { duration: 0.32, ease }}
                className={className}
            >
                {children}
            </motion.div>
        </AnimatePresence>
    );
}

// ---------------------------------------------------------------------------
// 3. Five places on the SAP invoice path where e-invoicing succeeds or stalls.
// ---------------------------------------------------------------------------

export function Stages() {
    return (
        <section className={`${section} bg-white`}>
            <div className="flex flex-col gap-10 sm:gap-12">
                <Header
                    title="Five Places Where SAP E-Invoicing "
                    accent="Succeeds or Stalls"
                    lead="Readiness depends on billing, tax determination, master data, output management and external integration working together."
                />
                <div className="flex flex-col gap-3">
                    <ol className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5">
                        {STAGES.map((s) => {
                            const Icon = ICONS[s.icon];
                            return (
                                <li key={s.name} className="group flex flex-col gap-2 rounded-ui-lg border border-[#E2E6EC] bg-white p-5 transition-colors duration-300 hover:border-[#0061AF] hover:bg-[#E8F1FA]">
                                    <span className="mb-2 flex size-10 items-center justify-center rounded-ui-sm border border-[#D5DBE2] text-[#0061AF] transition-colors duration-300 group-hover:border-[#0061AF] group-hover:bg-[#0061AF] group-hover:text-white">
                                        <Icon aria-hidden strokeWidth={1.5} className="size-5" />
                                    </span>
                                    <h3 className="text-base font-medium text-[#2E3033] group-hover:text-[#004174]">{s.name}</h3>
                                    <p className="text-sm leading-[1.5] text-[#55595E]">{s.text}</p>
                                </li>
                            );
                        })}
                    </ol>
                    <p className="flex items-center justify-center gap-2.5 rounded-ui-md bg-[#0061AF] px-5 py-4 text-center text-base font-medium text-white">
                        <Database aria-hidden strokeWidth={1.5} className="size-5 shrink-0" />
                        Master data feeds every stage
                    </p>
                </div>
            </div>
        </section>
    );
}

// ---------------------------------------------------------------------------
// 4. Business problems: where it breaks, and what changes.
// ---------------------------------------------------------------------------

export function Breaks() {
    return (
        <section className={`${section} bg-[#F3F6F9]`}>
            <div className="flex flex-col gap-10 sm:gap-12">
                <Header
                    title="Where It Breaks, "
                    accent="and What Changes"
                    width="max-w-[420px]"
                    lead="Four problems we see on most SAP landscapes, the stage they start in, and the outcome we work towards."
                />
                <ul className="flex flex-col gap-4">
                    {BREAKS.map((b) => (
                        <li key={b.problem} className="grid grid-cols-1 items-stretch gap-2 lg:grid-cols-[minmax(0,1fr)_56px_minmax(0,1fr)] lg:gap-0">
                            <div className="flex flex-col gap-1 rounded-ui-lg border border-[#E2E6EC] bg-white px-6 py-5">
                                <h3 className="text-lg font-medium text-[#2E3033]">{b.problem}</h3>
                                <p className="text-sm text-[#55595E]">Starts in: {b.where}</p>
                            </div>
                            <span aria-hidden className="flex items-center justify-center text-[#55595E]">
                                <ArrowRight strokeWidth={1.75} className="hidden size-5 lg:block" />
                                <ArrowDown strokeWidth={1.75} className="size-5 lg:hidden" />
                            </span>
                            <p className="flex items-center rounded-ui-lg border border-[#C5D6E6] bg-[#DCE9F6] px-6 py-5 text-lg font-medium text-[#004174]">{b.fix}</p>
                        </li>
                    ))}
                </ul>
            </div>
        </section>
    );
}

// ---------------------------------------------------------------------------
// 5. Payload lineage: which SAP fields feed the e-invoice. The page's one
// authored motion moment: the mapping panel cross-fades on every change.
// ---------------------------------------------------------------------------

const TONES = {
    ok: "bg-[#2D8EC5]/20 text-[#9FCDF0]",
    check: "bg-[#C2410C] text-white",
    gap: "bg-[#B42318] text-white",
};

export function Payload() {
    const [fw, setFw] = useState("zatca");
    const [active, setActive] = useState(0);
    const layer = LAYERS[active];
    const map = layer[fw];
    const badge = FRAMEWORKS.find((f) => f.id === fw).badge;

    return (
        <section id="payload" className={`${section} scroll-mt-24 bg-white`}>
            <div className="flex flex-col gap-10 sm:gap-12">
                <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
                    <Header
                        title="Inside the SAP-to-Authority "
                        accent="Invoice Payload"
                        width="max-w-[520px]"
                        lead="Select an SAP source layer to see which tables feed the e-invoice, and where standard configuration needs hardening."
                    />
                    <div className="shrink-0">
                        <Segmented label="Framework" options={FRAMEWORKS} value={fw} onChange={setFw} dark />
                    </div>
                </div>
                <div className="grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,5fr)_minmax(0,8fr)] lg:gap-8">
                    <div role="tablist" aria-label="SAP source layer" className="flex flex-col gap-3">
                        {LAYERS.map((l, i) => {
                            const Icon = ICONS[l.icon];
                            const on = i === active;
                            return (
                                <button
                                    key={l.name}
                                    type="button"
                                    role="tab"
                                    aria-selected={on}
                                    onClick={() => setActive(i)}
                                    onMouseEnter={() => setActive(i)}
                                    onFocus={() => setActive(i)}
                                    className={`flex flex-col gap-1.5 rounded-ui-md px-5 py-4 text-left text-white transition-colors duration-300 ${on ? "bg-[#0061AF]" : "bg-[#0A3A52] hover:bg-[#0D4A68]"}`}
                                >
                                    <span className="flex items-center justify-between gap-3">
                                        <span className="flex items-center gap-2.5 text-base font-medium">
                                            <Icon aria-hidden strokeWidth={1.5} className="size-[18px] shrink-0" />
                                            {l.name}
                                        </span>
                                        <span className="shrink-0 font-mono text-xs text-white/70">{l.tables}</span>
                                    </span>
                                    <span className="text-sm leading-[1.5] text-white/80">{l.text}</span>
                                </button>
                            );
                        })}
                    </div>
                    <div className="rounded-ui-lg bg-[#0A3A52] p-5 text-white sm:p-7">
                        <Fade id={`${fw}-${active}`} className="flex flex-col gap-5">
                            <div className="flex flex-wrap items-start justify-between gap-3 border-b border-white/15 pb-5">
                                <div className="flex flex-col items-start gap-2.5">
                                    <span className="rounded-ui-sm bg-[#0061AF] px-2.5 py-1 text-xs font-medium">{badge}</span>
                                    <h3 className="text-xl font-medium">{layer.name} mapping</h3>
                                </div>
                                <span className="rounded-ui-sm border border-white/20 px-2.5 py-1 font-mono text-xs text-white/75">{layer.scope}</span>
                            </div>
                            <ul className="flex flex-col gap-3">
                                {map.rows.map((r) => (
                                    <li key={r.name} className="grid grid-cols-1 gap-3 rounded-ui-md bg-white/[0.06] p-4 sm:grid-cols-[minmax(0,1fr)_minmax(0,1fr)_auto] sm:items-center sm:gap-4">
                                        <span className="flex flex-col gap-1">
                                            <span className="font-mono text-xs text-[#9FCDF0]">{r.field}</span>
                                            <span className="text-sm font-medium">{r.name}</span>
                                        </span>
                                        <span className="flex flex-col gap-1">
                                            <span className="font-mono text-xs text-white/70">{r.el}</span>
                                            <span className="text-sm text-white/90">{r.value}</span>
                                        </span>
                                        <span className={`justify-self-start whitespace-nowrap rounded-ui-sm px-2.5 py-1 text-xs font-medium sm:justify-self-end ${TONES[r.tone]}`}>{r.status}</span>
                                    </li>
                                ))}
                            </ul>
                            <p className="flex items-start gap-3 border-t border-white/15 pt-5 text-sm leading-[1.55] text-white/85">
                                <ShieldCheck aria-hidden strokeWidth={1.5} className="mt-px size-5 shrink-0 text-[#9FCDF0]" />
                                <span><span className="font-medium text-white">Validation rule: </span>{map.rule}</span>
                            </p>
                        </Fade>
                    </div>
                </div>
            </div>
        </section>
    );
}

// ---------------------------------------------------------------------------
// 6. Capabilities: what we establish, build and keep running.
// ---------------------------------------------------------------------------

const PHASE_ICONS = { Assess: SearchCheck, Build: Hammer, Run: Wrench };

export function Establish() {
    return (
        <section className={`${section} bg-[#F3F6F9]`}>
            <div className="flex flex-col gap-10 sm:gap-12">
                <Header
                    title="What We Establish, Build "
                    accent="and Keep Running"
                    width="max-w-[480px]"
                    lead="We review SAP processes and integration dependencies, define data and workflow needs and coordinate design with the relevant platform or accredited provider."
                />
                <ul className="grid grid-cols-1 gap-4 md:grid-cols-3">
                    {ESTABLISH.map((c) => {
                        const Icon = PHASE_ICONS[c.name];
                        return (
                            <li key={c.name} className={`overflow-hidden rounded-ui-lg bg-white ${shadow}`}>
                                <h3 className="flex items-center gap-2.5 bg-[#0061AF] px-6 py-3.5 text-lg font-medium text-white">
                                    <Icon aria-hidden strokeWidth={1.5} className="size-5 shrink-0" />
                                    {c.name}
                                </h3>
                                <ul className="flex flex-col px-6">
                                    {c.items.map((x) => (
                                        <li key={x.name} className="flex flex-col gap-1 border-b border-[#E2E6EC] py-5 last:border-b-0">
                                            <span className="text-base font-medium text-[#2E3033]">{x.name}</span>
                                            <span className="text-sm text-[#55595E]">{x.text}</span>
                                        </li>
                                    ))}
                                </ul>
                            </li>
                        );
                    })}
                </ul>
            </div>
        </section>
    );
}

// ---------------------------------------------------------------------------
// 7. One SAP core, two frameworks, compared per SAP landscape.
// ---------------------------------------------------------------------------

function Country({ icon: Icon, name, sub, chip, rows, note, source }) {
    return (
        <div className={`flex flex-col gap-5 rounded-ui-lg border border-[#E2E6EC] bg-white p-6 sm:p-7 ${shadow}`}>
            <div className="flex flex-wrap items-start justify-between gap-3 border-b border-[#E2E6EC] pb-5">
                <div className="flex items-center gap-3.5">
                    <span className="flex size-11 shrink-0 items-center justify-center rounded-ui-sm bg-[#E8F1FA] text-[#0061AF]">
                        <Icon aria-hidden strokeWidth={1.5} className="size-5" />
                    </span>
                    <span className="flex flex-col">
                        <h3 className="text-lg font-medium text-[#2E3033]">{name}</h3>
                        <span className="text-sm text-[#55595E]">{sub}</span>
                    </span>
                </div>
                <span className="rounded-ui-sm bg-[#E8F1FA] px-2.5 py-1 text-xs font-medium text-[#004174]">{chip}</span>
            </div>
            <dl className="flex flex-col">
                {rows.map((r) => (
                    <div key={r.label} className="grid grid-cols-1 gap-1.5 border-b border-[#E2E6EC] py-4 first:pt-0 last:border-b-0 sm:grid-cols-[140px_minmax(0,1fr)] sm:gap-5">
                        <dt className="text-sm font-medium text-[#55595E]">{r.label}</dt>
                        <dd className="text-base leading-[1.5] text-[#2E3033]">{r.value}</dd>
                    </div>
                ))}
            </dl>
            <p className="mt-auto flex flex-wrap items-center justify-between gap-2 rounded-ui-md bg-[#F3F6F9] px-4 py-3 text-sm text-[#55595E]">
                {note}
                <span className="font-medium text-[#0061AF]">Source: {source}</span>
            </p>
        </div>
    );
}

export function Frameworks() {
    const [land, setLand] = useState("s4");
    const l = LANDSCAPES.find((x) => x.id === land);
    const iface = (text) => <Fade id={land}>{text}</Fade>;

    return (
        <section className={`${section} bg-white`}>
            <div className="flex flex-col gap-10 sm:gap-12">
                <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
                    <Header
                        title="One SAP Core, "
                        accent="Two Regulatory Realities"
                        width="max-w-[480px]"
                        lead="Select your SAP landscape to compare how Saudi ZATCA Phase 2 and the UAE Accredited Service Provider framework connect to your ERP."
                    />
                    <div className="shrink-0">
                        <Segmented label="SAP landscape" options={LANDSCAPES} value={land} onChange={setLand} />
                    </div>
                </div>
                <div className="flex flex-col gap-4">
                    <div className="grid grid-cols-1 gap-4 lg:grid-cols-2 lg:gap-6">
                        <Country
                            icon={ReceiptText}
                            name="Saudi Arabia (ZATCA)"
                            sub="Central clearance and reporting"
                            chip="XML + PDF/A-3"
                            rows={[
                                { label: "Exchange model", value: "Real-time clearance for B2B and B2G invoices before they reach the buyer. B2C invoices reported within 24 hours." },
                                { label: "SAP interface", value: iface(l.zatca) },
                                { label: "Critical control", value: "Cryptographic stamp (CSID), a TLV-encoded QR code in the PDF/A-3 and a sequential invoice counter (ICV)." },
                            ]}
                            note="Waves rolled out by revenue"
                            source="ZATCA"
                        />
                        <Country
                            icon={Network}
                            name="United Arab Emirates"
                            sub="Five-corner Peppol model (PINT-AE)"
                            chip="Accredited provider"
                            rows={[
                                { label: "Exchange model", value: "Structured B2B and B2G exchange through Accredited Service Providers, with invoice data reported to the Federal Tax Authority." },
                                { label: "SAP interface", value: iface(l.uae) },
                                { label: "Ascendus role", value: "Readiness assessment, SAP data mapping and technical coordination with your accredited provider." },
                            ]}
                            note="Ascendus is an SAP integrator, not a provider"
                            source="UAE Ministry of Finance"
                        />
                    </div>
                    <p className="rounded-ui-md border border-[#E2E6EC] bg-white px-5 py-4 text-sm text-[#55595E]">
                        <span className="font-medium text-[#2E3033]">Regulatory note: </span>
                        each business must verify its own notification, wave and deadline against current official ZATCA and UAE Ministry of Finance guidance.
                    </p>
                </div>
            </div>
        </section>
    );
}

// ---------------------------------------------------------------------------
// 8. Three decisions to settle before testing begins.
// ---------------------------------------------------------------------------

export function Decisions() {
    return (
        <section className={`${section} bg-[#F3F6F9]`}>
            {/* Two rows on desktop: the cards sit in the photo's row, their
                top edge level with the photo's top. */}
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-x-16">
                <Header
                    title="Three Decisions That "
                    accent="Shape Everything After"
                    width="max-w-[420px]"
                    lead="Settle them at the start, before testing begins."
                />
                <Photo src={decisionsPhoto} alt="A consultant presenting a plan to a team" className="aspect-[4/3] lg:col-start-1 lg:row-start-2" />
                <ul className="flex flex-col gap-4 lg:col-start-2 lg:row-start-2 lg:self-start">
                    {DECISIONS.map((d) => {
                        const [before, after] = d.link ? d.text.split(d.link.label) : [d.text];
                        return (
                            <li key={d.title} className="flex flex-col gap-1.5 rounded-ui-lg border border-[#E2E6EC] bg-white px-6 py-5 transition-colors duration-300 hover:border-[#9DB7D1]">
                                <h3 className="text-lg font-medium text-[#004174]">{d.title}</h3>
                                <p className="text-base leading-[1.55] text-[#55595E]">
                                    {before}
                                    {d.link && (
                                        <>
                                            <Link href={d.link.href} className="text-[#0061AF] underline underline-offset-2 hover:text-[#004174]">{d.link.label}</Link>
                                            {after}
                                        </>
                                    )}
                                </p>
                            </li>
                        );
                    })}
                </ul>
            </div>
        </section>
    );
}

// ---------------------------------------------------------------------------
// 9. Exception design: how a post-go-live failure reaches a named owner.
// ---------------------------------------------------------------------------

const ROLE_ICONS = [Zap, Inbox, UserRound, RotateCcw];

export function Freezes() {
    const [i, setI] = useState(0);
    const s = SCENARIOS[i];
    const options = SCENARIOS.map((x, n) => ({ id: n, label: x.name }));

    return (
        <section className={`${section} bg-white`}>
            <div className="flex flex-col gap-8 sm:gap-10">
                <Header
                    title="Preventing Day-One "
                    accent="Invoice-to-Cash Freezes"
                    width="max-w-[480px]"
                    lead="Select a common failure after go-live to see how the exception design routes it from the SAP trigger to a named fix."
                />
                <div className="self-start">
                    <Segmented label="Failure scenario" options={options} value={i} onChange={setI} />
                </div>
                <div className={`flex flex-col gap-5 rounded-ui-lg border border-[#E2E6EC] bg-white p-5 sm:p-6 ${shadow}`}>
                    <Fade id={i}>
                        <ol className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
                            {s.steps.map((st, n) => {
                                const Icon = ROLE_ICONS[n];
                                return (
                                    <li key={st.name} className="group flex flex-col gap-2 rounded-ui-md border border-[#E2E6EC] bg-[#F3F6F9] p-5 transition-colors duration-300 hover:border-[#0061AF] hover:bg-[#E8F1FA]">
                                        <span className={`flex items-center gap-2 text-sm font-medium ${n === 0 ? "text-[#C2410C]" : "text-[#0061AF]"}`}>
                                            <Icon aria-hidden strokeWidth={1.75} className="size-4 shrink-0" />
                                            {STEP_ROLES[n]}
                                        </span>
                                        <h3 className="text-base font-medium text-[#2E3033]">{st.name}</h3>
                                        <p className="text-sm leading-[1.55] text-[#55595E]">{st.text}</p>
                                    </li>
                                );
                            })}
                        </ol>
                    </Fade>
                    <div className="flex flex-col gap-2 border-t border-[#E2E6EC] pt-4 text-sm sm:flex-row sm:items-center sm:justify-between">
                        <p className="flex items-center gap-2 font-medium text-[#2E3033]">
                            <Clock3 aria-hidden strokeWidth={1.75} className="size-4 shrink-0 text-[#0061AF]" />
                            Target: {s.target}
                        </p>
                        <p className="flex items-center gap-2 text-[#55595E]">
                            <BellRing aria-hidden strokeWidth={1.75} className="size-4 shrink-0 text-[#0061AF]" />
                            Owner lane: {s.lane}
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
}

// ---------------------------------------------------------------------------
// 10. Delivery route, starting with assessment.
// ---------------------------------------------------------------------------

export function Route() {
    return (
        <section className={`${section} bg-white`}>
            <div className="flex flex-col gap-10 sm:gap-12">
                <Header
                    title="A Structured Route to Go-Live, "
                    accent="Starting with Assessment"
                    width="max-w-[560px]"
                    lead="Six stages, from understanding your SAP scope to support after go-live."
                />
                <ol className="grid grid-cols-2 gap-px overflow-hidden rounded-ui-lg border border-[#E2E6EC] bg-[#E2E6EC] sm:grid-cols-3 lg:grid-cols-6">
                    {ROUTE.map((r) => (
                        <li key={r.name} className="flex flex-col gap-1.5 bg-white px-5 py-5 transition-colors duration-300 hover:bg-[#E8F1FA]">
                            <h3 className="text-base font-medium text-[#2E3033]">{r.name}</h3>
                            <p className="text-sm leading-[1.5] text-[#55595E]">{r.text}</p>
                        </li>
                    ))}
                </ol>
            </div>
        </section>
    );
}
