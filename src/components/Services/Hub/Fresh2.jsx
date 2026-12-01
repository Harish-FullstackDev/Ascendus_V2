"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight, Check, RotateCcw } from "lucide-react";
import { ICONS } from "./icons";
import { Heading, Lead, pad } from "./Sections";
import { SplitHeader } from "./Fresh";
import useAutoCycle from "./useAutoCycle";

// More section designs for the overview pages (see Fresh.jsx).

const ease = [0.16, 1, 0.3, 1];
const sectionClass = (bg) => `w-full ${bg} ${pad} py-16 sm:py-20`;

/* -------------------------------------------------- problem to service -- */

// Problems on the left, the services that answer them on the right. Choosing
// a problem lifts its services and dims the rest. `items`: { icon, title,
// text, services: [href] }; `services`: [{ name, href }].
export function ProblemToService({ title, lead, items, services, bg }) {
    const [active, setActive] = useState(0);
    const hit = items[active].services;
    return (
        <section className={sectionClass(bg)}>
            <div className="flex flex-col gap-10 sm:gap-14">
                <SplitHeader title={title} lead={lead} />
                <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-12">
                    <ul className="flex flex-col border-t border-[#C9CFD6] lg:col-span-7" role="tablist" aria-label="Problems">
                        {items.map((item, i) => {
                            const Icon = ICONS[item.icon];
                            const on = i === active;
                            return (
                                <li key={item.title} className="border-b border-[#C9CFD6]">
                                    <button
                                        type="button"
                                        role="tab"
                                        aria-selected={on}
                                        onClick={() => setActive(i)}
                                        onMouseEnter={() => setActive(i)}
                                        className={`relative flex w-full items-start gap-5 py-5 pl-5 pr-4 text-left transition-colors duration-300 ${on ? "bg-white" : "hover:bg-white/60"}`}
                                    >
                                        <span aria-hidden className={`absolute inset-y-0 left-0 w-[3px] transition-colors duration-300 ${on ? "bg-[#0061AF]" : "bg-transparent"}`} />
                                        <Icon aria-hidden strokeWidth={1.25} className="mt-0.5 size-8 shrink-0 text-[#2D8EC5]" />
                                        <span className="flex flex-col gap-1">
                                            <span className={`text-lg sm:text-xl ${on ? "font-medium text-[#2E3033]" : "text-[#2E3033]"}`}>{item.title}</span>
                                            <span className="text-base font-light leading-[1.55] text-[#55595E]">{item.text}</span>
                                        </span>
                                    </button>
                                </li>
                            );
                        })}
                    </ul>

                    <div className="flex flex-col gap-4 rounded-ui-lg border border-[#C9CFD6] bg-white p-6 sm:p-8 lg:sticky lg:top-28 lg:col-span-5" aria-live="polite">
                        <p className="text-sm text-[#55595E]">
                            Services for <span className="font-medium text-[#2E3033]">{items[active].title.toLowerCase()}</span>
                        </p>
                        <ul className="flex flex-col gap-2">
                            {services.map((s) => {
                                const on = hit.includes(s.href);
                                return (
                                    <li key={s.href}>
                                        <Link
                                            href={s.href}
                                            tabIndex={on ? 0 : -1}
                                            className={`group flex items-center justify-between gap-3 rounded-ui-sm px-4 py-2.5 text-base transition-[background-color,color,opacity,transform] duration-300 ${on ? "translate-x-0 bg-[#ECF2F9] font-medium text-[#00223D] opacity-100" : "translate-x-0 text-[#55595E] opacity-45"}`}
                                        >
                                            {s.name}
                                            {on && <ArrowRight aria-hidden strokeWidth={1.75} className="size-4 shrink-0 text-[#0061AF] transition-transform group-hover:translate-x-1" />}
                                        </Link>
                                    </li>
                                );
                            })}
                        </ul>
                    </div>
                </div>
            </div>
        </section>
    );
}

/* -------------------------------------------------- service lifecycle -- */

// All services visible, grouped by where they sit in a product's life, on
// one connected track. `stages`: { name, text, hrefs }; `items`: offerings.
export function ServiceLifecycle({ id = "services", title, lead, stages, items, bg }) {
    const byHref = Object.fromEntries(items.map((i) => [i.href, i]));
    return (
        <section id={id} className={`${sectionClass(bg)} scroll-mt-[68px]`}>
            <div className="flex flex-col gap-10 sm:gap-14">
                <SplitHeader title={title} lead={lead} />
                {/* Row one: Shape beside the wide Build stage; row two: the
                    single-service stages side by side. */}
                <ol className="grid grid-cols-1 gap-x-6 gap-y-10 md:grid-cols-2 lg:grid-cols-12">
                    {stages.map((stage, i) => (
                        <li
                            key={stage.name}
                            className={`flex flex-col gap-4 ${stage.hrefs.length > 2 ? "md:col-span-2 lg:col-span-9" : stage.hrefs.length === 2 ? "lg:col-span-3" : "lg:col-span-4"}`}
                        >
                            <div className="relative flex items-center gap-3">
                                <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-[#0061AF] text-sm font-medium text-white">{i + 1}</span>
                                <span aria-hidden className={`h-[2px] flex-1 ${i === stages.length - 1 ? "bg-transparent" : "bg-[#9FB4C7]"}`} />
                            </div>
                            <div className="flex flex-col gap-1">
                                <h3 className="text-xl font-medium text-[#2E3033]">{stage.name}</h3>
                                <p className="text-base font-light leading-[1.5] text-[#55595E]">{stage.text}</p>
                            </div>
                            <ul className={`grid grid-cols-1 gap-3 ${stage.hrefs.length > 2 ? "sm:grid-cols-2 xl:grid-cols-3" : ""}`}>
                                {stage.hrefs.map((href) => {
                                    const item = byHref[href];
                                    return (
                                        <li key={href}>
                                            <Link
                                                href={href}
                                                className="group flex h-full flex-col gap-2 rounded-ui-md border border-[#D5DBE1] bg-white p-4 transition-[border-color,box-shadow,transform] duration-300 hover:-translate-y-0.5 hover:border-[#2D8EC5] hover:shadow-[0px_10px_28px_rgba(10,58,82,0.10)]"
                                            >
                                                <span className="flex items-start justify-between gap-2">
                                                    <span className="text-base font-medium text-[#2E3033] group-hover:text-[#0061AF]">{item.name}</span>
                                                    <ArrowRight aria-hidden strokeWidth={1.5} className="mt-0.5 size-4 shrink-0 text-[#2D8EC5] transition-transform group-hover:translate-x-1" />
                                                </span>
                                                <span className="text-sm font-light leading-[1.5] text-[#55595E]">{item.summary}</span>
                                            </Link>
                                        </li>
                                    );
                                })}
                            </ul>
                        </li>
                    ))}
                </ol>
            </div>
        </section>
    );
}

/* --------------------------------------------------- technology tabs -- */

// Technologies by layer, one layer at a time. Hovering a tab opens it; while
// the block is on screen it moves to the next layer every TECH_STEP_MS, with a
// progress bar on the open tab, and pauses while hovered or focused (see
// useAutoCycle). `groups`: { icon, name, text, items[] }.
const TECH_STEP_MS = 4000;

export function TechTabs({ title, lead, groups, footnote, bg }) {
    const { active, setActive, playing, bind } = useAutoCycle(groups.length, TECH_STEP_MS);
    const group = groups[active];
    return (
        <section className={sectionClass(bg)}>
            <div className="flex flex-col gap-10 sm:gap-14">
                <SplitHeader title={title} lead={lead} />
                <div {...bind} className="flex flex-col gap-6">
                    <div className="grid grid-cols-2 gap-2 lg:grid-cols-4" role="tablist" aria-label="Technology layers">
                        {groups.map((g, i) => {
                            const Icon = ICONS[g.icon];
                            const on = i === active;
                            return (
                                <button
                                    key={g.name}
                                    type="button"
                                    role="tab"
                                    aria-selected={on}
                                    onClick={() => setActive(i)}
                                    onMouseEnter={() => setActive(i)}
                                    className={`relative flex min-h-16 items-center gap-3 overflow-hidden rounded-ui-md border px-4 text-left transition-[background-color,border-color,color] duration-300 ${on ? "border-[#0061AF] bg-[#0061AF] text-white" : "border-[#D5DBE1] bg-white text-[#2E3033] hover:border-[#2D8EC5]"}`}
                                >
                                    <Icon aria-hidden strokeWidth={1.5} className={`size-6 shrink-0 ${on ? "text-white" : "text-[#1C5F85]"}`} />
                                    <span className="text-base font-medium leading-tight">{g.name}</span>
                                    {on && playing && (
                                        <motion.span
                                            key={active}
                                            aria-hidden
                                            initial={{ scaleX: 0 }}
                                            animate={{ scaleX: 1 }}
                                            transition={{ duration: TECH_STEP_MS / 1000, ease: "linear" }}
                                            className="absolute inset-x-0 bottom-0 h-[3px] origin-left bg-white/70"
                                        />
                                    )}
                                </button>
                            );
                        })}
                    </div>
                    <div className="rounded-ui-lg border border-[#C9CFD6] bg-white p-6 sm:p-10" role="tabpanel">
                        <AnimatePresence mode="wait" initial={false}>
                            <motion.div key={group.name} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} transition={{ duration: 0.3, ease }} className="grid grid-cols-1 gap-8 lg:grid-cols-12">
                                <div className="flex flex-col gap-2 lg:col-span-4">
                                    <h3 className="text-2xl font-medium text-[#2E3033]">{group.name}</h3>
                                    <p className="text-base font-light leading-[1.6] text-[#55595E] sm:text-lg">{group.text}</p>
                                </div>
                                <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:col-span-8">
                                    {group.items.map((name, i) => (
                                        <motion.li
                                            key={name}
                                            initial={{ opacity: 0, scale: 0.96 }}
                                            animate={{ opacity: 1, scale: 1 }}
                                            transition={{ duration: 0.3, delay: i * 0.04, ease }}
                                            className="flex min-h-16 items-center rounded-ui-md border border-[#D5DBE1] bg-[#F7FAFC] px-4 text-base text-[#2E3033]"
                                        >
                                            {name}
                                        </motion.li>
                                    ))}
                                </ul>
                            </motion.div>
                        </AnimatePresence>
                    </div>
                    {footnote && <p className="text-sm leading-[1.6] text-[#55595E]">{footnote}</p>}
                </div>
            </div>
        </section>
    );
}

/* ------------------------------------------------------ service ledger -- */

// Every service as a full row, visible at rest: name and summary, the
// problems it addresses and what the work covers.
export function ServiceLedger({ id = "services", title, lead, items, more, bg }) {
    return (
        <section id={id} className={`${sectionClass(bg)} scroll-mt-[68px]`}>
            <div className="flex flex-col gap-10 sm:gap-14">
                <SplitHeader title={title} lead={lead} />
                <ul className="grid grid-cols-1 gap-x-12 border-t border-[#C9CFD6] lg:grid-cols-2">
                    {items.map((item) => (
                        <li key={item.href} className="border-b border-[#C9CFD6]">
                            <Link href={item.href} className="group flex h-full flex-col gap-3 py-6 sm:py-7">
                                <span className="flex items-start justify-between gap-4">
                                    <span className="text-xl font-medium text-[#2E3033] transition-colors group-hover:text-[#0061AF]">{item.name}</span>
                                    <span className="flex size-9 shrink-0 items-center justify-center rounded-full border border-[#C9CFD6] transition-[background-color,border-color] duration-300 group-hover:border-[#0061AF] group-hover:bg-[#0061AF]">
                                        <ArrowRight aria-hidden strokeWidth={1.5} className="size-4 text-[#0061AF] transition-colors group-hover:text-white" />
                                    </span>
                                </span>
                                <span className="text-base font-light leading-[1.55] text-[#55595E]">{item.summary}</span>
                                <span className="flex flex-wrap gap-1.5">
                                    {item.capabilities.slice(0, 4).map((c) => (
                                        <span key={c} className="rounded-[4px] bg-[#ECF2F9] px-2.5 py-1 text-sm text-[#1C5F85]">{c}</span>
                                    ))}
                                </span>
                            </Link>
                        </li>
                    ))}
                </ul>
                {more && (
                    <p className="text-base text-[#55595E]">
                        {more.label}{" "}
                        {more.links.map((link, i) => (
                            <span key={link.href}>
                                {i > 0 && ", "}
                                <Link href={link.href} className="text-[#0061AF] underline-offset-4 hover:underline">{link.name}</Link>
                            </span>
                        ))}
                    </p>
                )}
            </div>
        </section>
    );
}

/* -------------------------------------------------------- outcome tabs -- */

// One outcome area at a time, as a large before-and-after pair.
// `rows`: { area, before, after }.
export function OutcomeTabs({ title, lead, rows, bg }) {
    const [active, setActive] = useState(0);
    const row = rows[active];
    return (
        <section className={sectionClass(bg)}>
            <div className="flex flex-col gap-10 sm:gap-14">
                <SplitHeader title={title} lead={lead} />
                <div className="flex flex-col gap-6">
                    <div className="flex flex-wrap gap-2 border-b border-[#C9CFD6]" role="tablist" aria-label="Outcome areas">
                        {rows.map((r, i) => (
                            <button
                                key={r.area}
                                type="button"
                                role="tab"
                                aria-selected={i === active}
                                onClick={() => setActive(i)}
                                className={`relative -mb-px min-h-12 px-4 text-base transition-colors duration-300 ${i === active ? "font-medium text-[#0061AF]" : "text-[#55595E] hover:text-[#2E3033]"}`}
                            >
                                {r.area}
                                <span aria-hidden className={`absolute inset-x-0 bottom-0 h-[2px] transition-colors duration-300 ${i === active ? "bg-[#0061AF]" : "bg-transparent"}`} />
                            </button>
                        ))}
                    </div>
                    <AnimatePresence mode="wait" initial={false}>
                        <motion.div
                            key={row.area}
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            transition={{ duration: 0.25 }}
                            className="grid grid-cols-1 items-stretch gap-3 md:grid-cols-[1fr_auto_1fr] md:gap-6"
                            role="tabpanel"
                        >
                            <motion.div initial={{ x: -12 }} animate={{ x: 0 }} transition={{ duration: 0.4, ease }} className="flex flex-col gap-3 rounded-ui-lg border border-[#E2E7EC] bg-[#F7FAFC] p-6 sm:p-8">
                                <p className="text-sm text-[#55595E]">Where many organisations start</p>
                                <p className="text-xl font-light leading-[1.45] text-[#55595E] sm:text-2xl">{row.before}</p>
                            </motion.div>
                            <span aria-hidden className="flex items-center justify-center">
                                <span className="flex size-12 items-center justify-center rounded-full bg-[#0061AF]">
                                    <ArrowRight strokeWidth={1.75} className="size-5 rotate-90 text-white md:rotate-0" />
                                </span>
                            </span>
                            <motion.div initial={{ x: 12 }} animate={{ x: 0 }} transition={{ duration: 0.4, ease }} className="flex flex-col gap-3 rounded-ui-lg border border-[#B9D3E8] bg-white p-6 shadow-[0px_10px_28px_rgba(10,58,82,0.08)] sm:p-8">
                                <p className="flex items-center gap-2 text-sm text-[#1C7A4A]">
                                    <Check aria-hidden strokeWidth={2.25} className="size-4" /> What the work aims for
                                </p>
                                <p className="text-xl leading-[1.45] text-[#2E3033] sm:text-2xl">{row.after}</p>
                            </motion.div>
                        </motion.div>
                    </AnimatePresence>
                </div>
            </div>
        </section>
    );
}

/* --------------------------------------------------- industry carousel -- */

// A row of photo cards that scrolls sideways, with arrow buttons on wider
// screens. `items`: { name, text, image }.
export function IndustryCarousel({ title, lead, items, bg }) {
    const track = useRef(null);
    const nudge = (dir) => {
        const el = track.current;
        if (el) el.scrollBy({ left: dir * Math.min(el.clientWidth * 0.8, 420), behavior: "smooth" });
    };
    return (
        <section className={`w-full ${bg} py-16 sm:py-20`}>
            <div className="flex flex-col gap-10 sm:gap-14">
                <div className={`flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between ${pad}`}>
                    <div className="flex max-w-[760px] flex-col gap-4">
                        <Heading accent={title.accent} after={title.after}>{title.text}</Heading>
                        {lead && <Lead>{lead}</Lead>}
                    </div>
                    <div className="hidden gap-2 sm:flex">
                        {[-1, 1].map((dir) => (
                            <button
                                key={dir}
                                type="button"
                                onClick={() => nudge(dir)}
                                aria-label={dir < 0 ? "Previous industries" : "Next industries"}
                                className="flex size-12 items-center justify-center rounded-full border border-[#C9CFD6] bg-white text-[#0061AF] transition-colors duration-300 hover:border-[#0061AF] hover:bg-[#0061AF] hover:text-white"
                            >
                                {dir < 0 ? <ArrowLeft strokeWidth={1.75} className="size-5" /> : <ArrowRight strokeWidth={1.75} className="size-5" />}
                            </button>
                        ))}
                    </div>
                </div>
                <ul ref={track} className="flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-smooth px-8 pb-2 [scrollbar-width:none] sm:px-[64px] [&::-webkit-scrollbar]:hidden" style={{ scrollPaddingInline: "64px" }}>
                    {items.map((item) => (
                        <li key={item.name} className="group flex w-[80%] shrink-0 snap-start flex-col overflow-hidden rounded-ui-lg border border-[#D5DBE1] bg-white sm:w-[360px]">
                            <div className="relative aspect-[4/3] overflow-hidden bg-[#565656]">
                                <Image src={item.image} alt="" fill sizes="360px" className="object-cover transition-transform duration-700 group-hover:scale-[1.04]" />
                            </div>
                            <div className="flex flex-col gap-2 p-6">
                                <h3 className="text-xl font-medium text-[#2E3033]">{item.name}</h3>
                                <p className="text-base font-light leading-[1.55] text-[#55595E]">{item.text}</p>
                            </div>
                        </li>
                    ))}
                </ul>
            </div>
        </section>
    );
}

/* ----------------------------------------------------------- cycle loop -- */

// The engagement as a loop: six stages around a ring, the last feeding back
// into the first. The selected stage fills the centre. Phones get a list.
// While the ring is on screen it moves round by itself every LOOP_STEP_MS,
// the ring stroke filling towards the next stage as a timer; hovering or
// focusing it pauses (see useAutoCycle). `steps`: { name, text, output }.
const LOOP_STEP_MS = 5000;

export function CycleLoop({ title, lead, steps, caption, bg }) {
    const { active, setActive, playing, bind } = useAutoCycle(steps.length, LOOP_STEP_MS);
    const step = steps[active];
    // Stage i sits at i / n of the way round from the top, so the stroke ends
    // exactly on the active stage. While playing it runs on to the next stage,
    // arriving as that stage becomes active (and closes the ring after the last).
    const fill = active / steps.length;
    const next = (active + 1) / steps.length;
    const R = 42; // ring radius, % of the box
    const at = (i) => {
        const a = (i / steps.length) * Math.PI * 2 - Math.PI / 2;
        return { left: 50 + R * Math.cos(a), top: 50 + R * Math.sin(a) };
    };

    return (
        <section className={sectionClass(bg)}>
            <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-16">
                <div className="flex flex-col gap-4 lg:col-span-5">
                    <Heading accent={title.accent} after={title.after}>{title.text}</Heading>
                    {lead && <Lead>{lead}</Lead>}
                    {caption && (
                        <p className="flex items-start gap-3 rounded-ui-md border border-[#C9CFD6] bg-white p-4 text-sm leading-[1.6] text-[#55595E]">
                            <RotateCcw aria-hidden strokeWidth={1.75} className="mt-0.5 size-4 shrink-0 text-[#0061AF]" />
                            {caption}
                        </p>
                    )}
                </div>

                {/* Desktop ring */}
                <div {...bind} className="relative mx-auto hidden aspect-square w-full max-w-[600px] md:block lg:col-span-7">
                    <svg viewBox="0 0 100 100" className="absolute inset-0 size-full" aria-hidden>
                        <circle cx="50" cy="50" r={R} fill="none" stroke="#D5DBE1" strokeWidth="0.5" />
                        <motion.circle
                            cx="50"
                            cy="50"
                            r={R}
                            fill="none"
                            stroke="#0061AF"
                            strokeWidth="0.7"
                            strokeLinecap="round"
                            transform="rotate(-90 50 50)"
                            initial={false}
                            animate={{ pathLength: playing ? [fill, next] : fill }}
                            transition={playing ? { duration: LOOP_STEP_MS / 1000, ease: "linear" } : { duration: 0.6, ease }}
                        />
                    </svg>
                    <div className="absolute left-1/2 top-1/2 flex w-[54%] -translate-x-1/2 -translate-y-1/2 flex-col items-center gap-3 text-center">
                        <AnimatePresence mode="wait" initial={false}>
                            <motion.div key={step.name} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -4 }} transition={{ duration: 0.25, ease }} className="flex flex-col items-center gap-3">
                                <span className="text-sm text-[#1C5F85]">Stage {active + 1} of {steps.length}</span>
                                <h3 className="text-2xl font-medium text-[#2E3033]">{step.name}</h3>
                                <p className="text-base font-light leading-[1.55] text-[#55595E]">{step.text}</p>
                                <p className="rounded-[4px] bg-[#ECF2F9] px-2.5 py-1 text-sm text-[#1C5F85]">You receive: {step.output}</p>
                            </motion.div>
                        </AnimatePresence>
                    </div>
                    {steps.map((s, i) => {
                        const pos = at(i);
                        const on = i === active;
                        return (
                            <button
                                key={s.name}
                                type="button"
                                aria-pressed={on}
                                onClick={() => setActive(i)}
                                onMouseEnter={() => setActive(i)}
                                className={`absolute flex -translate-x-1/2 -translate-y-1/2 items-center gap-2 rounded-full border-2 py-2 pl-2 pr-4 text-base whitespace-nowrap transition-[background-color,border-color,color,box-shadow] duration-300 ${on ? "border-[#0061AF] bg-[#0061AF] text-white shadow-[0px_10px_28px_rgba(10,58,82,0.18)]" : "border-[#C9CFD6] bg-white text-[#2E3033] hover:border-[#2D8EC5]"}`}
                                style={{ left: `${pos.left}%`, top: `${pos.top}%` }}
                            >
                                <span className={`flex size-7 items-center justify-center rounded-full text-sm ${on ? "bg-white text-[#0061AF]" : "bg-[#ECF2F9] text-[#1C5F85]"}`}>{i + 1}</span>
                                {s.name}
                            </button>
                        );
                    })}
                </div>

                {/* Phones */}
                <ol className="flex flex-col gap-3 md:hidden">
                    {steps.map((s, i) => (
                        <li key={s.name} className="flex gap-4 rounded-ui-md border border-[#D5DBE1] bg-white p-4">
                            <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-[#0061AF] text-sm text-white">{i + 1}</span>
                            <div className="flex flex-col gap-1">
                                <h3 className="text-lg font-medium text-[#2E3033]">{s.name}</h3>
                                <p className="text-base font-light leading-[1.5] text-[#55595E]">{s.text}</p>
                                <p className="text-sm text-[#1C5F85]">You receive: {s.output}</p>
                            </div>
                        </li>
                    ))}
                </ol>
            </div>
        </section>
    );
}
