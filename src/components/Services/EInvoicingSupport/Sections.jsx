"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ClipboardList, Eye, Handshake, RefreshCw, ScanSearch, ShieldCheck, Split, Tags, Users } from "lucide-react";
import { ExampleLabel, Heading, Lead, Photo, ease, section, shadow } from "@/components/Services/DigitalEngineering/Common";
import handoverPhoto from "@/assets/Services/EInvoicingSupport/handover.webp";
import {
    BREAKS, CHAIN, EXAMPLES, HANDOVER, LEVELS, PRIORITY_KEY, PRIORITY_ROWS, STATUSES, STEPS, TICKETS, URGENCY,
} from "./More";

// E-Invoicing Support & Maintenance (playbook section 34). Section order
// and designs follow the reference; step numbers are replaced with icons.

function Header({ title, accent, lead, side = false }) {
    if (side) {
        return (
            <div className="flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between lg:gap-16">
                <Heading accent={accent} className="max-w-[460px]">{title}</Heading>
                <Lead className="max-w-[520px] lg:pb-1">{lead}</Lead>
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
    detect: ScanSearch, classify: Tags, route: Split, fix: RefreshCw, prevent: ShieldCheck,
    prepare: ClipboardList, shadow: Eye, corun: Users, takeover: Handshake,
};

// ---------------------------------------------------------------------------
// 3. Business problems: what goes wrong after go-live. On wide screens the
// left column pins in the middle of the screen while the three groups scroll
// past; the photo and its caption follow the group being read. This is the
// page's one authored motion; reduced motion swaps instantly.
// ---------------------------------------------------------------------------

function FocusCard({ active, reduce }) {
    const b = BREAKS[active];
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
            <div aria-live="polite" className="flex flex-col gap-1.5 px-6 pb-4 pt-5">
                <span className="text-sm font-medium text-[#0061AF]">{b.group}</span>
                <span className="text-base text-[#2E3033]">{b.summary}</span>
            </div>
            <div aria-hidden className="flex gap-1 px-6 pb-5">
                {BREAKS.map((x, i) => (
                    <span key={x.group} className={`h-1 flex-1 rounded-full transition-colors duration-500 ${i <= active ? "bg-[#0061AF]" : "bg-[#E2E6EC]"}`} />
                ))}
            </div>
        </div>
    );
}

export function Breaks() {
    const reduce = useReducedMotion();
    const [active, setActive] = useState(0);
    // Wide screens: `top` centres the left column while it is pinned; `pt`
    // lines the first group up with the photo card; `pb` lengthens the pinned
    // stretch so each group gets a fair share of the scroll.
    const [layout, setLayout] = useState({ top: 112, pt: 0, pb: 0 });
    const refs = useRef([]);
    const gridRef = useRef(null);
    const leftRef = useRef(null);
    const headRef = useRef(null);
    const cardRef = useRef(null);

    useEffect(() => {
        const measure = () => {
            const left = leftRef.current, head = headRef.current, card = cardRef.current, last = refs.current[BREAKS.length - 1];
            if (!left || !head || !card || !last) return;
            const gap = card.offsetTop - head.offsetTop - head.offsetHeight;
            setLayout({
                // Centred when it fits; on short screens, pinned so the card keeps 40px below it.
                top: Math.round(Math.min(Math.max(96, (window.innerHeight - left.offsetHeight) / 2), window.innerHeight - left.offsetHeight - 40)),
                pt: head.offsetHeight + gap,
                pb: Math.max(0, Math.round(card.offsetHeight / 2 - last.offsetHeight / 2)) + 80,
            });
        };
        measure();
        const ro = new ResizeObserver(measure);
        [leftRef.current, refs.current[BREAKS.length - 1]].forEach((el) => el && ro.observe(el));
        window.addEventListener("resize", measure);
        return () => {
            ro.disconnect();
            window.removeEventListener("resize", measure);
        };
    }, []);

    // Wide screens: the pinned stretch is split into equal parts, one per
    // group. Phones: the last group whose centre has passed the middle of the
    // viewport is the one in focus.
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
                setActive(Math.min(BREAKS.length - 1, Math.max(0, Math.floor(p * BREAKS.length))));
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
        <section className={`${section} bg-white`}>
            <div
                ref={gridRef}
                className="grid grid-cols-1 gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16"
                style={{ "--pin": `${layout.top}px`, "--pt": `${layout.pt}px`, "--pb": `${layout.pb}px` }}
            >
                <div ref={leftRef} className="flex flex-col gap-8 lg:sticky lg:top-[var(--pin)] lg:self-start">
                    <div ref={headRef}>
                        <div className="flex flex-col gap-3">
                            <Heading accent="After Go-Live" className="max-w-[320px]">What Goes Wrong </Heading>
                            <Lead className="max-w-[460px]">Six everyday situations finance and IT teams recognise once invoices start flowing.</Lead>
                        </div>
                    </div>
                    <div ref={cardRef}>
                        <FocusCard active={active} reduce={reduce} />
                    </div>
                </div>
                <ol className="flex flex-col gap-6 lg:pb-[var(--pb)] lg:pt-[var(--pt)]">
                    {BREAKS.map((b, i) => {
                        const on = active === i;
                        return (
                            <li
                                key={b.group}
                                ref={(el) => (refs.current[i] = el)}
                                className={`flex flex-col gap-5 rounded-ui-lg border p-6 transition-colors duration-500 sm:p-8 ${on ? "border-[#C5D6E6] bg-[#E8F1FA]" : "border-[#E2E6EC] bg-white"}`}
                            >
                                <div className="flex flex-col gap-1.5">
                                    <span className="text-sm font-medium text-[#0061AF]">{b.group}</span>
                                    <h3 className="text-xl font-medium text-[#2E3033] sm:text-2xl">{b.title}</h3>
                                </div>
                                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-8">
                                    {b.items.map((x) => (
                                        <div key={x.name} className="flex flex-col gap-1.5">
                                            <h4 className="text-base font-medium text-[#2E3033]">{x.name}</h4>
                                            <p className="text-base leading-[1.55] text-[#55595E]">{x.text}</p>
                                        </div>
                                    ))}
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
// 4. Solution story: how the tools stay connected, one chain of four.
// ---------------------------------------------------------------------------

export function Chain() {
    return (
        <section id="support" className={`${section} scroll-mt-24 bg-[#F3F6F9]`}>
            <div className="flex flex-col gap-10 sm:gap-12">
                <Header
                    side
                    title="How Your Tools "
                    accent="Stay Connected"
                    lead="Your billing system, Microsoft cloud layer and tax provider work as one chain. When something stalls, we see where it stopped and who fixes it."
                />
                <div className="rounded-ui-lg bg-[#E3EDF7] p-5 sm:p-8 lg:p-10">
                    {/* Wide screens: status labels, then one row of dots with the
                        dashed line running through their centres. */}
                    <div aria-hidden className="mb-8 hidden lg:block">
                        <ol className="grid grid-cols-4 gap-5">
                            {CHAIN.map((c) => (
                                <li key={c.status} className="text-center text-sm font-medium text-[#2E3033]">{c.status}</li>
                            ))}
                        </ol>
                        <ol className="relative mt-3 grid h-6 grid-cols-4 items-center gap-5">
                            <span className="absolute left-[12.5%] right-[12.5%] top-1/2 -translate-y-1/2 border-t-2 border-dashed border-[#5BA3D9]" />
                            {CHAIN.map((c, i) => (
                                <li key={c.status} className="relative flex justify-center">
                                    <span className={`size-3.5 rounded-full bg-[#0061AF] ${i === 0 ? "ring-4 ring-[#0061AF]/25" : ""}`} />
                                </li>
                            ))}
                        </ol>
                    </div>
                    <ol className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
                        {CHAIN.map((c) => (
                            <li key={c.name} className="flex flex-col gap-3 rounded-ui-lg bg-[#004174] p-6 text-white transition-colors duration-300 hover:bg-[#00365F]">
                                <span className="flex items-center gap-2 self-start rounded-ui-sm bg-white px-3 py-1.5 text-sm font-medium text-[#2E3033]">
                                    {c.logos.map((l) => (
                                        <Image key={l.src} src={l.src} alt="" width={l.w} height={14} style={{ width: l.w, height: 14 }} className="shrink-0 object-contain" />
                                    ))}
                                    {c.chip}
                                </span>
                                <h3 className="mt-2 text-lg font-medium">{c.name}</h3>
                                <p className="text-sm leading-[1.55] text-white/80">{c.text}</p>
                                <p className="mt-auto border-t border-white/20 pt-3 text-sm text-[#9FCDF0]">
                                    <span className="lg:hidden">{c.status}. </span>
                                    {c.foot}
                                </p>
                            </li>
                        ))}
                    </ol>
                </div>
            </div>
        </section>
    );
}

// ---------------------------------------------------------------------------
// 5. Monitoring: one board for every invoice in flight.
// ---------------------------------------------------------------------------

const OWNER = {
    client: { label: "Client", cls: "border border-[#2E3033] text-[#2E3033]" },
    ascendus: { label: "Ascendus", cls: "border border-[#004174] bg-[#004174] text-white" },
    provider: { label: "Provider", cls: "border border-dashed border-[#2E3033] text-[#2E3033]" },
};

function Owners({ list }) {
    return (
        <span className="flex flex-wrap gap-1.5">
            {list.map((o) => (
                <span key={o} className={`rounded-[4px] px-2 py-0.5 text-sm font-medium ${OWNER[o].cls}`}>{OWNER[o].label}</span>
            ))}
        </span>
    );
}

export function Board() {
    return (
        <section className={`${section} bg-white`}>
            <div className="flex flex-col gap-10 sm:gap-12">
                <Header side title="One Board for " accent="Every Invoice in Flight" lead="Statuses, rejections and retries in one place, each with a named owner." />
                <div>
                    <div className={`${card} p-5 sm:p-8`}>
                        <ul className="grid grid-cols-2 gap-3 border-b border-[#E2E6EC] pb-6 sm:grid-cols-3 lg:grid-cols-5">
                            {STATUSES.map((s) => (
                                <li key={s.name} className={`flex flex-col gap-3 rounded-ui-md p-4 ${s.alert ? "bg-[#FDF0EA]" : "bg-[#F3F6F9]"}`}>
                                    <span className={`text-sm font-medium ${s.alert ? "text-[#B42318]" : "text-[#2E3033]"}`}>{s.name}</span>
                                    <span aria-hidden className="h-1.5 overflow-hidden rounded-full bg-[#E2E6EC]">
                                        <span className={`block h-full rounded-full ${s.tone}`} style={{ width: `${s.share}%` }} />
                                    </span>
                                </li>
                            ))}
                        </ul>
                        <table className="mt-4 hidden w-full text-left md:table">
                            <thead>
                                <tr className="text-sm text-[#55595E]">
                                    {["Ticket", "Summary", "Cause", "Owner", "Status"].map((h) => (
                                        <th key={h} scope="col" className="px-3 py-3 font-medium">{h}</th>
                                    ))}
                                </tr>
                            </thead>
                            <tbody>
                                {TICKETS.map((t) => (
                                    <tr key={t.id} className="border-t border-[#E2E6EC] transition-colors duration-200 hover:bg-[#F7F9FB]">
                                        <th scope="row" className="whitespace-nowrap px-3 py-3.5 text-sm font-medium tabular-nums text-[#2E3033]">{t.id}</th>
                                        <td className="px-3 py-3.5 text-base text-[#2E3033]">{t.summary}</td>
                                        <td className="px-3 py-3.5">
                                            <span className="rounded-[4px] bg-[#E8F1FA] px-2 py-0.5 text-sm font-medium text-[#004174]">{t.cause}</span>
                                        </td>
                                        <td className="px-3 py-3.5"><Owners list={t.owners} /></td>
                                        <td className={`px-3 py-3.5 text-sm ${t.active ? "font-medium text-[#0061AF]" : "text-[#55595E]"}`}>{t.status}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                        <ul className="mt-4 flex flex-col md:hidden">
                            {TICKETS.map((t) => (
                                <li key={t.id} className="flex flex-col gap-2 border-t border-[#E2E6EC] py-4 first:border-t-0">
                                    <span className="flex items-center justify-between gap-3 text-sm">
                                        <span className="font-medium tabular-nums text-[#2E3033]">{t.id}</span>
                                        <span className={t.active ? "font-medium text-[#0061AF]" : "text-[#55595E]"}>{t.status}</span>
                                    </span>
                                    <span className="text-base text-[#2E3033]">{t.summary}</span>
                                    <span className="flex flex-wrap items-center gap-2">
                                        <span className="rounded-[4px] bg-[#E8F1FA] px-2 py-0.5 text-sm font-medium text-[#004174]">{t.cause}</span>
                                        <Owners list={t.owners} />
                                    </span>
                                </li>
                            ))}
                        </ul>
                    </div>
                    <ExampleLabel className="mt-4 font-normal text-[#55595E]">Illustrative example. Real boards are built on your provider, monitoring and ticketing tools.</ExampleLabel>
                </div>
            </div>
        </section>
    );
}

// ---------------------------------------------------------------------------
// 6. Incident triage: from rejected invoice to closed ticket.
// ---------------------------------------------------------------------------

export function Triage() {
    return (
        <section className={`${section} bg-[#F3F6F9]`}>
            <div className="flex flex-col gap-10 sm:gap-12">
                <Header side title="From Rejected Invoice " accent="to Closed Ticket" lead="Every incident follows the same five steps so nothing gets lost between teams." />
                <div>
                    <ol className="relative grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-5 lg:gap-5">
                        <span aria-hidden className="absolute left-6 right-[10%] top-6 hidden border-t-2 border-[#0061AF] lg:block" />
                        {STEPS.map((s) => {
                            const Icon = ICONS[s.icon];
                            return (
                                <li key={s.name} className="relative flex flex-col gap-3">
                                    <span className={`flex size-12 items-center justify-center rounded-ui-sm text-white ${s.key ? "bg-[#00223D]" : "bg-[#0061AF]"}`}>
                                        <Icon aria-hidden strokeWidth={1.75} className="size-6" />
                                    </span>
                                    <h3 className="mt-2 text-lg font-medium text-[#2E3033]">{s.name}</h3>
                                    <p className="text-sm leading-[1.55] text-[#55595E] lg:min-h-[44px]">{s.text}</p>
                                    <div
                                        className={`mt-1 flex flex-1 flex-col gap-1.5 rounded-ui-md border p-4 transition-colors duration-300 ${
                                            s.key ? "border-[#9DC3E6] bg-[#E8F1FA]" : "border-[#E2E6EC] bg-white hover:border-[#C5D6E6]"
                                        }`}
                                    >
                                        <span className="text-sm font-medium tabular-nums text-[#0061AF]">{s.label}</span>
                                        <span className="text-sm leading-[1.5] text-[#2E3033]">{s.example}</span>
                                    </div>
                                </li>
                            );
                        })}
                    </ol>
                    <ExampleLabel className="mt-6 font-normal text-[#55595E]">Illustrative example. Not client data.</ExampleLabel>
                </div>
            </div>
        </section>
    );
}

// ---------------------------------------------------------------------------
// 7. Prioritisation and escalation: what gets fixed first, and who steps in.
// Letters in the matrix point to the examples under it.
// ---------------------------------------------------------------------------

const TONE = {
    P1: "bg-[#004174] text-white",
    P2: "bg-[#D5E2F2] text-[#004174]",
    P3: "bg-[#E8F1FA] text-[#004174]",
    P4: "bg-[#F3F6F9] text-[#55595E]",
};

function Ref({ letter, dark }) {
    return (
        <span className={`inline-flex size-5 items-center justify-center rounded-full text-xs font-medium ${dark ? "bg-white text-[#004174]" : "bg-[#004174] text-white"}`}>
            {letter}
        </span>
    );
}

export function Escalation() {
    return (
        <section className={`${section} bg-white`}>
            <div className="flex flex-col gap-10 sm:gap-12">
                <Header side title="What Gets Fixed First, " accent="and Who Steps In Next" lead="Priority follows business impact and urgency. Escalation follows the cause." />
                <div className="grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,460px)] lg:gap-8">
                    <div className={`${card} p-5 sm:p-8`}>
                        <div className="grid grid-cols-[92px_repeat(3,minmax(0,1fr))] gap-1.5 sm:grid-cols-[120px_repeat(3,minmax(0,1fr))] sm:gap-2">
                            <span />
                            {URGENCY.map((u) => (
                                <span key={u} className="pb-1 text-center text-sm font-medium text-[#55595E]">{u}</span>
                            ))}
                            {PRIORITY_ROWS.map((r) => (
                                <div key={r.name} className="contents">
                                    <span className="flex items-center text-sm font-medium text-[#2E3033]">{r.name}</span>
                                    {r.cells.map((c, ci) => (
                                        <span key={ci} className={`flex h-11 items-center justify-center gap-1.5 rounded-ui-sm text-sm font-medium sm:h-12 ${TONE[c.p]}`}>
                                            {c.p}
                                            {c.ref && <Ref letter={c.ref} dark={c.p === "P1"} />}
                                        </span>
                                    ))}
                                </div>
                            ))}
                        </div>
                        <div className="mt-6 grid grid-cols-1 gap-6 border-t border-[#E2E6EC] pt-6 sm:grid-cols-2">
                            <ul className="flex flex-col gap-2 text-sm text-[#2E3033]">
                                {PRIORITY_KEY.map((k) => (
                                    <li key={k.p}><span className="font-medium">{k.p}:</span> {k.text}</li>
                                ))}
                            </ul>
                            <ul className="flex flex-col gap-2.5 text-sm text-[#2E3033]">
                                {EXAMPLES.map((e) => (
                                    <li key={e.ref} className="flex items-start gap-2.5">
                                        <Ref letter={e.ref} />
                                        <span>{e.text}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>
                    <ol className="flex flex-col gap-3">
                        {LEVELS.map((l) => (
                            <li
                                key={l.level}
                                className={`flex flex-1 items-start justify-between gap-4 rounded-ui-lg border p-5 transition-colors duration-300 sm:p-6 ${
                                    l.external ? "border-[#00223D] bg-[#00223D]" : "border-[#E2E6EC] bg-white hover:border-[#9DB7D1]"
                                }`}
                            >
                                <div className="flex flex-col gap-1.5">
                                    <h3 className={`text-lg font-medium ${l.external ? "text-white" : "text-[#2E3033]"}`}>
                                        Level {l.level}: {l.name}
                                    </h3>
                                    <p className={`text-sm ${l.external ? "text-white/80" : "text-[#55595E]"}`}>{l.text}</p>
                                </div>
                                <span
                                    className={`shrink-0 rounded-[4px] px-2.5 py-1 text-sm font-medium ${
                                        l.external ? "border border-[#9FCDF0] text-[#9FCDF0]" : l.owner === "Client" ? "border border-[#2E3033] text-[#2E3033]" : "bg-[#004174] text-white"
                                    }`}
                                >
                                    {l.owner}
                                </span>
                            </li>
                        ))}
                    </ol>
                </div>
            </div>
        </section>
    );
}

// ---------------------------------------------------------------------------
// 8. Transition: from project to support without a gap.
// ---------------------------------------------------------------------------

const ROLE = {
    lead: "bg-[#004174] text-white",
    active: "bg-[#D5E2F2] text-[#004174]",
    light: "border border-[#9DB7D1] bg-white text-[#004174]",
};

export function Transition() {
    return (
        <section className={`${section} bg-[#F3F6F9]`}>
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-12">
                <div className="flex flex-col gap-8">
                    <Header
                        title="From Project to Support, "
                        accent="Without a Gap"
                        lead="Support starts during hypercare, not after it. Your implementation and support teams overlap until the handover is signed off."
                    />
                    <Photo src={handoverPhoto} alt="A person working on a laptop among stock boxes" className="aspect-[4/3]" />
                </div>
                <ol className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    {HANDOVER.map((h) => {
                        const Icon = ICONS[h.icon];
                        return (
                            <li key={h.name} className="flex flex-col gap-4 rounded-ui-lg border border-[#E2E6EC] bg-white p-6 transition-colors duration-300 hover:border-[#9DB7D1]">
                                <h3 className="flex items-center gap-3 text-xl font-medium text-[#2E3033]">
                                    <Icon aria-hidden strokeWidth={1.5} className="size-6 shrink-0 text-[#0061AF]" />
                                    {h.name}
                                </h3>
                                <div className="flex flex-col gap-1.5">
                                    {h.roles.map((r) => (
                                        <span key={r.name} className={`rounded-ui-sm px-3 py-1.5 text-sm font-medium ${ROLE[r.tone]}`}>{r.name}</span>
                                    ))}
                                </div>
                                <ul className="flex flex-col">
                                    {h.items.map((x) => (
                                        <li key={x} className="border-t border-[#E2E6EC] py-2 text-sm text-[#2E3033]">{x}</li>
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
