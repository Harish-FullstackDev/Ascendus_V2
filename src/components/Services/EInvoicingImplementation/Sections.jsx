"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
    ArrowDown, ArrowRight, BookOpen, CircleCheck, ClipboardCheck, Database, Factory, FileCheck2, GraduationCap, HardHat,
    Info, Landmark, LifeBuoy, MonitorCheck, ScanSearch, ShieldCheck, Store, TestTubeDiagonal, Users, Workflow,
} from "lucide-react";
import { ExampleLabel, Heading, Lead, Photo, ease, section, shadow } from "@/components/Services/DigitalEngineering/Common";
import flowPhoto from "@/assets/Services/EInvoicingImplementation/flow.webp";
import { BLOCKERS, CHECKS, DATES, FLOW, HANDOVER, KPIS, SECTORS, STAGES } from "./More";

// E-Invoicing Implementation (playbook section 33). Section order and
// designs follow the reference; step numbers are replaced with icons.

function Header({ title, accent, lead, side = false }) {
    if (side) {
        return (
            <div className="flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between lg:gap-16">
                <Heading accent={accent} className="max-w-[440px]">{title}</Heading>
                <Lead className="max-w-[500px] lg:pb-1">{lead}</Lead>
            </div>
        );
    }
    return (
        <div className="flex flex-col gap-3">
            <Heading accent={accent} className="max-w-[720px]">{title}</Heading>
            <Lead className="max-w-[767px]">{lead}</Lead>
        </div>
    );
}

const card = `rounded-ui-lg border border-[#E2E6EC] bg-white ${shadow}`;
const ICONS = {
    factory: Factory, store: Store, hardhat: HardHat, landmark: Landmark,
    users: Users, scope: ClipboardCheck, data: Database, training: GraduationCap,
    file: FileCheck2, book: BookOpen, lifebuoy: LifeBuoy,
    define: ScanSearch, build: Workflow, prove: TestTubeDiagonal, golive: MonitorCheck,
    shield: ShieldCheck, check: CircleCheck,
};

// ---------------------------------------------------------------------------
// 3. Business problems: five blockers, five outcomes. The photo card stays
// beside the list and follows the item being read: the page's one authored
// motion (cross-fade with a slight settle; reduced motion swaps instantly).
// ---------------------------------------------------------------------------

function FocusCard({ active, reduce }) {
    const b = BLOCKERS[active];
    const Icon = ICONS[b.icon];
    return (
        <div className={`overflow-hidden rounded-ui-lg bg-white ${shadow}`}>
            <div className="relative aspect-[16/10] bg-[#565656] lg:max-h-[36vh] lg:w-full">
                <AnimatePresence initial={false}>
                    <motion.div
                        key={active}
                        initial={{ opacity: 0, scale: 1.05 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0 }}
                        transition={reduce ? { duration: 0 } : { duration: 0.8, ease }}
                        className="absolute inset-0"
                    >
                        <Image src={b.photo} alt={b.alt} fill sizes="(min-width: 1024px) 40vw, 100vw" className="object-cover" />
                    </motion.div>
                </AnimatePresence>
            </div>
            <div className="flex items-center justify-between gap-4 px-6 py-5">
                <div aria-live="polite" className="flex flex-col gap-1">
                    <span className="text-sm font-medium text-[#00794C]">In focus</span>
                    <span className="text-lg font-medium text-[#2E3033]">{b.title}</span>
                </div>
                <span className="flex size-12 shrink-0 items-center justify-center rounded-ui-sm bg-[#E8F1FA]">
                    <Icon aria-hidden strokeWidth={1.5} className="size-6 text-[#0061AF]" />
                </span>
            </div>
            <div aria-hidden className="flex gap-1 px-6 pb-5">
                {BLOCKERS.map((x, i) => (
                    <span key={x.title} className={`h-1 flex-1 rounded-full transition-colors duration-500 ${i <= active ? "bg-[#0061AF]" : "bg-[#E2E6EC]"}`} />
                ))}
            </div>
        </div>
    );
}

export function Blockers() {
    const reduce = useReducedMotion();
    const [active, setActive] = useState(0);
    // Wide screens: `top` centres the left column while it is pinned; `pt`
    // lines the first item up with the photo card; `pb` lengthens the pinned
    // stretch so each item gets a fair share of the scroll.
    const [layout, setLayout] = useState({ top: 112, pt: 0, pb: 0 });
    const refs = useRef([]);
    const leftRef = useRef(null);
    const headRef = useRef(null);
    const cardRef = useRef(null);
    const gridRef = useRef(null);

    useEffect(() => {
        const measure = () => {
            const left = leftRef.current, head = headRef.current, card = cardRef.current, last = refs.current[BLOCKERS.length - 1];
            if (!left || !head || !card || !last) return;
            const gap = card.offsetTop - head.offsetTop - head.offsetHeight;
            setLayout({
                // Centred when it fits; on short screens, pinned so the card keeps 40px below it.
                top: Math.round(Math.min(Math.max(96, (window.innerHeight - left.offsetHeight) / 2), window.innerHeight - left.offsetHeight - 40)),
                pt: head.offsetHeight + gap,
                pb: Math.max(0, Math.round(card.offsetHeight / 2 - last.offsetHeight / 2)) + 240,
            });
        };
        measure();
        const ro = new ResizeObserver(measure);
        [leftRef.current, refs.current[BLOCKERS.length - 1]].forEach((el) => el && ro.observe(el));
        window.addEventListener("resize", measure);
        return () => {
            ro.disconnect();
            window.removeEventListener("resize", measure);
        };
    }, []);

    // Wide screens: the pinned stretch is split into five equal parts, one
    // per item. Phones: the last item whose centre has passed the middle of
    // the viewport is the one in focus.
    useEffect(() => {
        let frame = 0;
        const pick = () => {
            frame = 0;
            const grid = gridRef.current, left = leftRef.current;
            if (!grid || !left) return;
            if (window.matchMedia("(min-width: 1024px)").matches) {
                const pin = parseFloat(getComputedStyle(left).top) || 0;
                const travel = grid.offsetHeight - left.offsetHeight;
                const p = travel > 0 ? (pin - grid.getBoundingClientRect().top) / travel : 0;
                setActive(Math.min(BLOCKERS.length - 1, Math.max(0, Math.floor(p * BLOCKERS.length))));
                return;
            }
            let best = 0;
            refs.current.forEach((el, i) => {
                if (el && el.getBoundingClientRect().top + el.offsetHeight / 2 <= window.innerHeight / 2) best = i;
            });
            setActive(best);
        };
        const onScroll = () => frame || (frame = requestAnimationFrame(pick));
        pick();
        window.addEventListener("scroll", onScroll, { passive: true });
        return () => {
            window.removeEventListener("scroll", onScroll);
            cancelAnimationFrame(frame);
        };
    }, []);

    return (
        <section className={`${section} bg-[#F3F6F9]`}>
            <div
                ref={gridRef}
                className="grid grid-cols-1 gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16"
                style={{ "--pin": `${layout.top}px`, "--pt": `${layout.pt}px`, "--pb": `${layout.pb}px` }}
            >
                <div ref={leftRef} className="flex flex-col gap-8 lg:sticky lg:top-[var(--pin)] lg:self-start">
                    <div ref={headRef}>
                        <Header
                            title="Five Common Blockers, "
                            accent="Five Clear Outcomes"
                            lead="Most delays happen between teams, not inside software. As you scroll, see how structured delivery turns each risk into a verified outcome."
                        />
                    </div>
                    <div ref={cardRef}>
                        <FocusCard active={active} reduce={reduce} />
                    </div>
                </div>
                <ol className="flex flex-col lg:pb-[var(--pb)] lg:pt-[var(--pt)]">
                    {BLOCKERS.map((x, i) => {
                        const Icon = ICONS[x.icon];
                        const on = active === i;
                        return (
                            <li
                                key={x.title}
                                ref={(el) => (refs.current[i] = el)}
                                className="grid grid-cols-[48px_minmax(0,1fr)] gap-5 border-b border-[#D5DBE2] py-8 first:pt-0 last:border-b-0 sm:gap-6 lg:py-12"
                            >
                                <span
                                    className={`flex size-12 items-center justify-center rounded-ui-sm border transition-colors duration-500 ${
                                        on ? "border-[#004174] bg-[#004174] text-white" : "border-[#D5DBE2] bg-white text-[#0061AF]"
                                    }`}
                                >
                                    <Icon aria-hidden strokeWidth={1.5} className="size-6" />
                                </span>
                                <div className="flex flex-col gap-2">
                                    <p className="flex flex-wrap items-center gap-x-2 gap-y-1 text-sm">
                                        <span className="text-[#B42318]">Blocker: {x.blocker}</span>
                                        <ArrowRight aria-label="becomes" strokeWidth={1.75} className="size-4 shrink-0 text-[#2E3033]" />
                                        <span className="text-[#00794C]">Outcome: {x.outcome}</span>
                                    </p>
                                    <h3 className="text-xl font-medium text-[#2E3033] sm:text-2xl">{x.title}</h3>
                                    <p className="max-w-[600px] text-base leading-[1.6] text-[#55595E]">{x.text}</p>
                                </div>
                            </li>
                        );
                    })}
                </ol>
            </div>
        </section>
    );
}

// ---------------------------------------------------------------------------
// 4. Solution story: one flow from invoice to clearance. The layer Ascendus
// builds is the marked card; the track underneath names the invoice's status.
// ---------------------------------------------------------------------------

function FlowFoot({ f }) {
    if (f.logos) {
        return (
            <ul className="flex flex-col gap-2.5">
                {f.logos.map((l) => (
                    <li key={l.name} className="flex items-center gap-2.5 text-sm font-medium text-[#2E3033]">
                        <Image src={l.logo} alt="" width={l.wide ? 34 : 18} height={18} style={{ width: l.wide ? 34 : 18, height: 18 }} className="shrink-0 object-contain" />
                        {l.name}
                    </li>
                ))}
            </ul>
        );
    }
    const Icon = f.foot.icon && ICONS[f.foot.icon];
    return (
        <p className={`flex items-center gap-2.5 text-sm font-medium ${f.key ? "text-white" : "text-[#2E3033]"}`}>
            {f.foot.logo && <Image src={f.foot.logo} alt="" width={18} height={18} className="size-[18px] shrink-0 object-contain" />}
            {Icon && <Icon aria-hidden strokeWidth={1.75} className="size-[18px] shrink-0 text-[#0061AF]" />}
            {f.foot.label}
        </p>
    );
}

export function Flow() {
    return (
        <section className={`${section} bg-white`}>
            <div className="flex flex-col gap-12 sm:gap-14">
                <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,460px)] lg:gap-16">
                    <Header
                        title="One Connected Flow, "
                        accent="from Invoice Creation to Tax Clearance"
                        lead="You keep your existing Microsoft or SAP finance tools. Ascendus builds the layer between your daily invoicing, your accredited service provider and the tax authority."
                    />
                    <Photo src={flowPhoto} alt="Two people reviewing invoice figures on a tablet" className="aspect-[16/7.5]" />
                </div>
                <div className="lg:px-6">
                    <ol className="grid grid-cols-1 gap-2 sm:grid-cols-2 sm:gap-4 lg:grid-cols-4 lg:gap-5">
                        {FLOW.map((f, i) => (
                            <li key={f.name} className="flex flex-col">
                                <div
                                    className={`flex flex-1 flex-col gap-2 rounded-ui-lg p-6 transition-colors duration-300 ${
                                        f.key ? "bg-[#004174]" : "bg-[#E8F1FA] hover:bg-[#DCEAF7]"
                                    }`}
                                >
                                    <span className={`text-sm font-medium ${f.key ? "text-white/75" : "text-[#0061AF]"}`}>{f.stage}</span>
                                    <h3 className={`text-xl font-medium ${f.key ? "text-white" : "text-[#2E3033]"}`}>{f.name}</h3>
                                    <p className={`text-base leading-[1.5] ${f.key ? "text-white/85" : "text-[#55595E]"}`}>{f.text}</p>
                                    <div className={`mt-auto border-t pt-4 ${f.key ? "border-white/25" : "border-[#C5D6E6]"}`}>
                                        <FlowFoot f={f} />
                                    </div>
                                </div>
                                <p className="mt-3 text-center text-sm text-[#55595E] lg:hidden">{f.status}</p>
                                {i < FLOW.length - 1 && <ArrowDown aria-hidden strokeWidth={1.75} className="mx-auto my-1 size-5 text-[#8A939E] sm:hidden" />}
                            </li>
                        ))}
                    </ol>
                    {/* Wide screens: the invoice's status along one track. */}
                    <ol aria-hidden className="relative mt-8 hidden grid-cols-4 gap-5 lg:grid">
                        <span className="absolute left-[12.5%] right-[12.5%] top-[5px] border-t-2 border-dashed border-[#9DB7D1]" />
                        {FLOW.map((f) => (
                            <li key={f.status} className="relative flex flex-col items-center gap-3">
                                <span className={`size-3 rounded-full ${f.key ? "bg-[#004174]" : "border-2 border-[#0061AF] bg-white"}`} />
                                <span className="text-sm font-medium text-[#2E3033]">{f.status}</span>
                            </li>
                        ))}
                    </ol>
                </div>
            </div>
        </section>
    );
}

// ---------------------------------------------------------------------------
// 5. Reporting: what finance sees once live.
// ---------------------------------------------------------------------------

export function Reporting() {
    return (
        <section className={`${section} bg-[#F3F6F9]`}>
            <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,620px)] lg:gap-16">
                <div className="flex flex-col gap-6">
                    <Header
                        title="Clear Numbers for Finance, "
                        accent="Not Server Logs"
                        lead="Once live, your finance team tracks every cleared invoice, open exception and VAT reconciliation in Microsoft Power BI and Dynamics 365."
                    />
                    <ul className="flex flex-col gap-3">
                        {CHECKS.map((c) => (
                            <li key={c} className="flex items-start gap-3 text-base text-[#2E3033]">
                                <CircleCheck aria-hidden strokeWidth={1.75} className="mt-0.5 size-5 shrink-0 text-[#00794C]" />
                                {c}
                            </li>
                        ))}
                    </ul>
                </div>
                <div className={`${card} p-6 sm:p-8`}>
                    <div className="mb-5 flex flex-wrap items-center justify-between gap-3 border-b border-[#E2E6EC] pb-4">
                        <p className="flex items-center gap-2.5 text-base font-medium text-[#2E3033]">
                            <Image src="/logos/tech/power-bi.svg" alt="" width={20} height={20} className="size-5 shrink-0" />
                            Power BI, daily clearance monitor
                        </p>
                        <ExampleLabel className="font-normal text-[#55595E]">Illustrative example</ExampleLabel>
                    </div>
                    <ul className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                        {KPIS.map((k, i) => (
                            <li key={k.name} className="flex flex-col gap-2 rounded-ui-md bg-[#F3F6F9] p-5">
                                <span className="text-sm text-[#55595E]">{k.name}</span>
                                <span className={`text-[34px] font-medium leading-none tabular-nums ${i === 0 ? "text-[#00794C]" : "text-[#004174]"}`}>{k.value}</span>
                                <span className="text-sm text-[#55595E]">{k.text}</span>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
        </section>
    );
}

// ---------------------------------------------------------------------------
// 6. Industries: where each sector's invoicing differs.
// ---------------------------------------------------------------------------

export function Sectors() {
    return (
        <section className={`${section} bg-white`}>
            <div className="flex flex-col gap-10 sm:gap-12">
                <Header side title="Tailored to How " accent="Your Industry Bills" lead="Every sector has its own invoicing moments, from high-volume retail receipts to staged project milestones." />
                <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                    {SECTORS.map((s) => {
                        const Icon = ICONS[s.icon];
                        return (
                            <li key={s.name} className={`${card} flex flex-col gap-2 p-6 transition-colors duration-300 hover:border-[#9DB7D1]`}>
                                <Icon aria-hidden strokeWidth={1.5} className="mb-3 size-7 text-[#0061AF]" />
                                <h3 className="text-xl font-medium text-[#2E3033]">{s.name}</h3>
                                <p className="text-base leading-[1.5] text-[#55595E]">{s.text}</p>
                                <p className="mt-auto pt-3 text-sm font-medium text-[#00794C]">{s.tag}</p>
                            </li>
                        );
                    })}
                </ul>
            </div>
        </section>
    );
}

// ---------------------------------------------------------------------------
// 7. Handover: what the client keeps, inside one panel.
// ---------------------------------------------------------------------------

export function Handover() {
    return (
        <section className={`${section} bg-white`}>
            <div className="grid grid-cols-1 gap-10 rounded-ui-lg bg-[#F3F6F9] p-6 sm:p-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16 lg:p-14">
                <Header
                    title="Everything Your Team Needs "
                    accent="After Handover"
                    lead="We leave your finance and IT teams self-sufficient, with clear documentation, test evidence and escalation paths."
                />
                <ul className="grid grid-cols-1 gap-x-8 gap-y-8 sm:grid-cols-2">
                    {HANDOVER.map((h) => {
                        const Icon = ICONS[h.icon];
                        return (
                            <li key={h.name} className="flex flex-col gap-2 border-t-2 border-[#004174] pt-5">
                                <Icon aria-hidden strokeWidth={1.5} className="mb-1 size-6 text-[#0061AF]" />
                                <h3 className="text-lg font-medium text-[#2E3033]">{h.name}</h3>
                                <p className="text-base leading-[1.5] text-[#55595E]">{h.text}</p>
                            </li>
                        );
                    })}
                </ul>
            </div>
        </section>
    );
}

// ---------------------------------------------------------------------------
// 8. Delivery: four stages from discovery to stabilisation. A card fills
// navy on hover, as the reference's marked card does.
// ---------------------------------------------------------------------------

export function Stages() {
    return (
        <section id="stages" className={`${section} scroll-mt-24 bg-[#F3F6F9]`}>
            <div className="flex flex-col gap-10 sm:gap-12">
                <Header side title="From Discovery " accent="to Stabilisation" lead="Four stages take an approved design to a stable go-live, each with its own deliverables." />
                <ol className="grid grid-cols-1 items-start gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
                    {STAGES.map((s) => {
                        const Icon = ICONS[s.icon];
                        return (
                            <li key={s.name} className="group flex h-full flex-col gap-3 rounded-ui-lg border border-[#E2E6EC] bg-white p-6 transition-colors duration-300 hover:border-[#004174] hover:bg-[#004174] sm:p-7">
                                <Icon aria-hidden strokeWidth={1.5} className="mb-3 size-10 text-[#0061AF] transition-colors duration-300 group-hover:text-white" />
                                <h3 className="text-xl font-medium text-[#2E3033] transition-colors duration-300 group-hover:text-white">{s.name}</h3>
                                <p className="text-base leading-[1.5] text-[#55595E] transition-colors duration-300 group-hover:text-white/85">{s.text}</p>
                                <ul className="mt-auto pt-4">
                                    {s.items.map((x) => (
                                        <li key={x} className="border-t border-[#E2E6EC] py-2.5 text-sm text-[#2E3033] transition-colors duration-300 group-hover:border-white/20 group-hover:text-white">
                                            {x}
                                        </li>
                                    ))}
                                </ul>
                            </li>
                        );
                    })}
                </ol>
            </div>
        </section>
    );
}

// ---------------------------------------------------------------------------
// 9. Deadlines: one timeline of the dates that shape the plan.
// ---------------------------------------------------------------------------

export function Dates() {
    return (
        <section className={`${section} bg-white`}>
            <div className="flex flex-col gap-10 sm:gap-12">
                <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
                    <Header title="Know the Dates " accent="That Shape Your Plan" lead="The current mandate dates in the UAE and Saudi Arabia." />
                    <p className="flex shrink-0 items-start gap-2.5 rounded-ui-md bg-[#F3F6F9] px-4 py-3 text-sm text-[#2E3033] lg:max-w-[340px]">
                        <Info aria-hidden strokeWidth={1.75} className="mt-px size-4 shrink-0 text-[#0061AF]" />
                        Verify your own official notification and deadline.
                    </p>
                </div>
                <div>
                    <ol className="relative grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-5 lg:gap-4">
                        <span aria-hidden className="absolute inset-x-0 top-[7px] hidden border-t border-[#D5DBE2] lg:block" />
                        {DATES.map((d) => (
                            <li key={d.date} className="relative flex flex-col gap-4">
                                <p className={`flex items-center gap-2.5 text-sm font-medium tabular-nums ${d.passed ? "text-[#55595E]" : "text-[#2E3033]"}`}>
                                    <span aria-hidden className={`size-3.5 shrink-0 rounded-full border-2 border-white ${d.passed ? "bg-[#C5CDD6]" : d.ksa ? "bg-[#00794C]" : "bg-[#0061AF]"}`} />
                                    <span className="bg-white pr-2">
                                        {d.date}
                                        {d.passed && <span className="font-normal"> (passed)</span>}
                                    </span>
                                </p>
                                <div
                                    className={`flex flex-1 flex-col gap-2 rounded-ui-md p-5 transition-colors duration-300 ${
                                        d.ksa ? "bg-[#EEF6F1]" : d.passed ? "bg-[#F7F9FB]" : "bg-[#F3F6F9] hover:bg-[#E8F1FA]"
                                    }`}
                                >
                                    <span className={`text-sm font-medium ${d.ksa ? "text-[#00794C]" : "text-[#0061AF]"}`}>{d.scope}</span>
                                    <h3 className="text-lg font-medium text-[#2E3033]">{d.name}</h3>
                                    <p className="text-sm leading-[1.5] text-[#55595E]">{d.text}</p>
                                </div>
                            </li>
                        ))}
                    </ol>
                    <p className="mt-6 text-sm text-[#55595E]">Sources: UAE Ministry of Finance and ZATCA announcements, checked December 2026.</p>
                </div>
            </div>
        </section>
    );
}
