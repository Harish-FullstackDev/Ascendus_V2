"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion, useMotionValueEvent, useScroll, useSpring } from "framer-motion";
import { ArrowRight, Check } from "lucide-react";
import { ICONS } from "./icons";
import { Heading, Lead, pad } from "./Sections";

// New section designs for the service-category overview pages. Each page uses
// a different mix, so no two pages read as the same template. Every section
// takes a `bg` class so the page can alternate the two light grounds.

const ease = [0.16, 1, 0.3, 1];
const sectionClass = (bg) => `w-full ${bg} ${pad} py-16 sm:py-20`;

export function SplitHeader({ title, lead }) {
    return (
        <div className="grid grid-cols-1 items-start gap-4 lg:grid-cols-12 lg:gap-12">
            <Heading accent={title.accent} after={title.after} className="lg:col-span-5">{title.text}</Heading>
            {lead && <Lead className="max-w-[640px] lg:col-span-7">{lead}</Lead>}
        </div>
    );
}

export function ServiceLink({ service, className = "" }) {
    return (
        <Link
            href={service.href}
            className={`inline-flex min-h-9 items-center rounded-ui-sm border border-[#2d8ec5]/50 bg-white px-3 py-1 text-sm text-[#1c5f85] transition-colors duration-300 hover:border-[#2D8EC5] hover:bg-[#2D8EC5] hover:text-white ${className}`}
        >
            {service.name}
        </Link>
    );
}

function ExploreLink({ href, children }) {
    return (
        <Link href={href} className="group inline-flex min-h-11 items-center gap-2 self-start text-base font-medium text-[#0061AF] hover:text-[#00223D]">
            {children}
            <ArrowRight aria-hidden strokeWidth={1.75} className="size-5 transition-transform duration-300 group-hover:translate-x-1" />
        </Link>
    );
}

/* ------------------------------------------------------ symptom check -- */

// Challenges as a self-check: the visitor ticks what sounds familiar and the
// panel ranks the services that address those problems. `items`: { icon,
// title, text, services: [href] }; `services`: [{ name, href }].
export function SymptomCheck({ title, lead, items, services, bg }) {
    const [picked, setPicked] = useState([]);
    const toggle = (t) => setPicked((p) => (p.includes(t) ? p.filter((x) => x !== t) : [...p, t]));
    const ranked = services
        .map((s) => ({ ...s, hits: items.filter((i) => picked.includes(i.title) && i.services.includes(s.href)).length }))
        .filter((s) => s.hits > 0)
        .sort((a, b) => b.hits - a.hits);

    return (
        <section className={sectionClass(bg)}>
            <div className="flex flex-col gap-10 sm:gap-14">
                <SplitHeader title={title} lead={lead} />
                <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-10">
                    <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:col-span-8">
                        {items.map((item) => {
                            const Icon = ICONS[item.icon];
                            const on = picked.includes(item.title);
                            return (
                                <li key={item.title}>
                                    <button
                                        type="button"
                                        aria-pressed={on}
                                        onClick={() => toggle(item.title)}
                                        className={`flex h-full w-full flex-col gap-3 rounded-ui-lg border p-5 text-left transition-[border-color,background-color,box-shadow] duration-300 sm:p-6 ${on ? "border-[#0061AF] bg-[#F7FAFC] shadow-[0px_10px_28px_rgba(10,58,82,0.10)]" : "border-[#D5DBE1] bg-white hover:border-[#2D8EC5]"}`}
                                    >
                                        <span className="flex w-full items-start justify-between gap-4">
                                            <Icon aria-hidden strokeWidth={1.25} className="size-8 text-[#2D8EC5] sm:size-10" />
                                            <span className={`flex size-6 shrink-0 items-center justify-center rounded-[6px] border-2 transition-colors duration-300 ${on ? "border-[#0061AF] bg-[#0061AF]" : "border-[#C9CFD6] bg-white"}`}>
                                                {on && <Check aria-hidden strokeWidth={3} className="size-4 text-white" />}
                                            </span>
                                        </span>
                                        <span className="text-lg font-medium text-[#2E3033] sm:text-xl">{item.title}</span>
                                        <span className="text-base font-light leading-[1.55] text-[#55595E]">{item.text}</span>
                                    </button>
                                </li>
                            );
                        })}
                    </ul>

                    <aside className="flex flex-col gap-5 rounded-ui-lg border border-[#C9CFD6] bg-white p-6 sm:p-8 lg:sticky lg:top-28 lg:col-span-4" aria-live="polite">
                        <div className="flex flex-col gap-3">
                            <p className="text-sm text-[#55595E]">Sounds familiar</p>
                            <p className="text-4xl font-medium tabular-nums text-[#2E3033]">
                                {picked.length}
                                <span className="text-xl text-[#55595E]"> of {items.length}</span>
                            </p>
                            <span className="flex gap-1" aria-hidden>
                                {items.map((item) => (
                                    <span key={item.title} className={`h-1.5 flex-1 rounded-full transition-colors duration-300 ${picked.includes(item.title) ? "bg-[#0061AF]" : "bg-[#E2E7EC]"}`} />
                                ))}
                            </span>
                        </div>
                        {ranked.length === 0 ? (
                            <p className="text-base font-light leading-[1.6] text-[#55595E]">Tick the problems you recognise. The services that address them will appear here, most relevant first.</p>
                        ) : (
                            <div className="flex flex-col gap-3 border-t border-[#E2E7EC] pt-5">
                                <p className="text-sm font-medium text-[#2E3033]">Where to start</p>
                                <ul className="flex flex-col">
                                    <AnimatePresence initial={false}>
                                        {ranked.map((s) => (
                                            <motion.li key={s.href} layout initial={{ opacity: 0, x: -6 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.25, ease }}>
                                                <Link href={s.href} className="group flex items-center justify-between gap-3 border-b border-[#E2E7EC] py-3 text-base text-[#2E3033] hover:text-[#0061AF]">
                                                    <span>{s.name}</span>
                                                    <span className="flex shrink-0 items-center gap-2 text-sm text-[#55595E]">
                                                        {s.hits} {s.hits === 1 ? "match" : "matches"}
                                                        <ArrowRight aria-hidden strokeWidth={1.5} className="size-4 text-[#2D8EC5] transition-transform group-hover:translate-x-1" />
                                                    </span>
                                                </Link>
                                            </motion.li>
                                        ))}
                                    </AnimatePresence>
                                </ul>
                            </div>
                        )}
                    </aside>
                </div>
            </div>
        </section>
    );
}

/* ----------------------------------------------------- service groups -- */

// Every service visible, in columns by starting point. `groups`: { name,
// question, hrefs }; `items`: the hub's offering items.
export function ServiceGroups({ id = "services", title, lead, groups, items, bg }) {
    const byHref = Object.fromEntries(items.map((i) => [i.href, i]));
    return (
        <section id={id} className={`${sectionClass(bg)} scroll-mt-[68px]`}>
            <div className="flex flex-col gap-10 sm:gap-14">
                <SplitHeader title={title} lead={lead} />
                <div className="grid grid-cols-1 gap-8 lg:grid-cols-3 lg:gap-6">
                    {groups.map((group) => (
                        <div key={group.name} className="flex flex-col gap-4">
                            <div className="flex flex-col gap-1 border-t-2 border-[#0061AF] pt-4">
                                <h3 className="text-xl font-medium text-[#2E3033]">{group.name}</h3>
                                <p className="text-base font-light text-[#55595E]">{group.question}</p>
                            </div>
                            <ul className="flex flex-col gap-3">
                                {group.hrefs.map((href) => {
                                    const item = byHref[href];
                                    return (
                                        <li key={href}>
                                            <Link
                                                href={href}
                                                className="group flex flex-col gap-3 rounded-ui-lg border border-[#D5DBE1] bg-white p-5 transition-[border-color,box-shadow,transform] duration-300 hover:-translate-y-0.5 hover:border-[#2D8EC5] hover:shadow-[0px_10px_28px_rgba(10,58,82,0.10)] sm:p-6"
                                            >
                                                <span className="flex items-start justify-between gap-3">
                                                    <span className="text-lg font-medium text-[#2E3033] group-hover:text-[#0061AF]">{item.name}</span>
                                                    <ArrowRight aria-hidden strokeWidth={1.5} className="mt-1 size-5 shrink-0 text-[#2D8EC5] transition-transform duration-300 group-hover:translate-x-1" />
                                                </span>
                                                <span className="text-base font-light leading-[1.55] text-[#55595E]">{item.summary}</span>
                                                <span className="flex flex-wrap gap-1.5">
                                                    {item.capabilities.slice(0, 3).map((c) => (
                                                        <span key={c} className="rounded-[4px] bg-[#ECF2F9] px-2.5 py-1 text-sm text-[#1C5F85]">{c}</span>
                                                    ))}
                                                </span>
                                            </Link>
                                        </li>
                                    );
                                })}
                            </ul>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}

/* ---------------------------------------------------- industry matrix -- */

// Industries against the invoice patterns that shape the work. Hovering a row
// or a column highlights it; phones get one card per industry.
// `columns`: [string]; `rows`: { icon, name, text, marks: [bool] }.
export function IndustryMatrix({ title, lead, columns, rows, caption, bg }) {
    const [row, setRow] = useState(null);
    const [col, setCol] = useState(null);
    return (
        <section className={sectionClass(bg)}>
            <div className="flex flex-col gap-10 sm:gap-14">
                <SplitHeader title={title} lead={lead} />

                <figure className="hidden flex-col gap-4 lg:flex">
                    <div className="overflow-hidden rounded-ui-lg border border-[#C9CFD6] bg-white" onMouseLeave={() => { setRow(null); setCol(null); }}>
                        <table className="w-full table-fixed border-collapse text-left">
                            <thead>
                                <tr className="border-b border-[#C9CFD6]">
                                    <th className="w-[34%] px-6 py-4 text-sm font-normal text-[#55595E]">Industry</th>
                                    {columns.map((c, ci) => (
                                        <th
                                            key={c}
                                            onMouseEnter={() => setCol(ci)}
                                            className={`px-3 py-4 text-center text-sm font-medium leading-[1.3] transition-colors duration-200 ${col === ci ? "bg-[#ECF2F9] text-[#0061AF]" : "text-[#2E3033]"}`}
                                        >
                                            {c}
                                        </th>
                                    ))}
                                </tr>
                            </thead>
                            <tbody>
                                {rows.map((r, ri) => {
                                    const Icon = ICONS[r.icon];
                                    return (
                                        <tr key={r.name} onMouseEnter={() => setRow(ri)} className={`border-b border-[#E2E7EC] last:border-b-0 transition-colors duration-200 ${row === ri ? "bg-[#F7FAFC]" : ""}`}>
                                            <td className="px-6 py-5 align-top">
                                                <div className="flex items-start gap-3">
                                                    <Icon aria-hidden strokeWidth={1.5} className="mt-0.5 size-6 shrink-0 text-[#1C5F85]" />
                                                    <div className="flex flex-col gap-1">
                                                        <span className="text-lg font-medium text-[#2E3033]">{r.name}</span>
                                                        <span className="text-sm font-light leading-[1.5] text-[#55595E]">{r.text}</span>
                                                    </div>
                                                </div>
                                            </td>
                                            {r.marks.map((on, ci) => (
                                                <td key={columns[ci]} onMouseEnter={() => setCol(ci)} className={`px-3 py-5 text-center align-middle transition-colors duration-200 ${col === ci ? "bg-[#ECF2F9]/70" : ""}`}>
                                                    {on ? (
                                                        <span className={`mx-auto flex size-8 items-center justify-center rounded-full transition-transform duration-300 ${row === ri || col === ci ? "scale-110 bg-[#0061AF]" : "bg-[#2D8EC5]"}`}>
                                                            <Check aria-hidden strokeWidth={2.5} className="size-4 text-white" />
                                                            <span className="sr-only">Yes</span>
                                                        </span>
                                                    ) : (
                                                        <span aria-hidden className="mx-auto block h-px w-4 bg-[#C9CFD6]" />
                                                    )}
                                                </td>
                                            ))}
                                        </tr>
                                    );
                                })}
                            </tbody>
                        </table>
                    </div>
                    {caption && <figcaption className="text-sm leading-[1.6] text-[#55595E]">{caption}</figcaption>}
                </figure>

                <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:hidden">
                    {rows.map((r) => {
                        const Icon = ICONS[r.icon];
                        return (
                            <li key={r.name} className="flex flex-col gap-3 rounded-ui-lg border border-[#D5DBE1] bg-white p-5">
                                <div className="flex items-center gap-3">
                                    <Icon aria-hidden strokeWidth={1.5} className="size-6 shrink-0 text-[#1C5F85]" />
                                    <h3 className="text-lg font-medium text-[#2E3033]">{r.name}</h3>
                                </div>
                                <p className="text-base font-light leading-[1.5] text-[#55595E]">{r.text}</p>
                                <ul className="flex flex-wrap gap-1.5">
                                    {columns.map((c, ci) => r.marks[ci] && (
                                        <li key={c} className="rounded-[4px] bg-[#ECF2F9] px-2.5 py-1 text-sm text-[#1C5F85]">{c}</li>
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

/* -------------------------------------------------- before and after -- */

// Outcomes with one switch: every row flips between where teams start and
// what the work aims for. `rows`: { area, before, after }.
export function BeforeAfter({ title, lead, rows, bg }) {
    const [after, setAfter] = useState(true);
    return (
        <section className={sectionClass(bg)}>
            <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-16">
                <div className="flex flex-col gap-6 lg:sticky lg:top-28 lg:col-span-4">
                    <Heading accent={title.accent} after={title.after}>{title.text}</Heading>
                    {lead && <Lead>{lead}</Lead>}
                    <div className="relative grid grid-cols-2 rounded-ui-md border border-[#C9CFD6] bg-white p-1" role="group" aria-label="Show">
                        <span
                            aria-hidden
                            className="absolute inset-y-1 left-1 w-[calc(50%-4px)] rounded-ui-sm bg-[#0061AF] transition-transform duration-500 ease-[cubic-bezier(.16,1,.3,1)]"
                            style={{ transform: after ? "translateX(100%)" : "translateX(0)" }}
                        />
                        {[false, true].map((v) => (
                            <button
                                key={String(v)}
                                type="button"
                                aria-pressed={after === v}
                                onClick={() => setAfter(v)}
                                className={`relative min-h-11 rounded-ui-sm px-3 text-base transition-colors duration-300 ${after === v ? "text-white" : "text-[#2E3033] hover:text-[#0061AF]"}`}
                            >
                                {v ? "After the work" : "Where many start"}
                            </button>
                        ))}
                    </div>
                </div>
                <ul className="flex flex-col gap-3 lg:col-span-8">
                    {rows.map((row, i) => (
                        <li
                            key={row.area}
                            className={`grid grid-cols-1 gap-2 rounded-ui-lg border p-5 transition-[background-color,border-color] duration-500 sm:grid-cols-[160px_1fr] sm:items-center sm:gap-6 sm:p-6 ${after ? "border-[#B9D3E8] bg-white" : "border-[#D5DBE1] bg-[#F3F6F9]"}`}
                        >
                            <p className="text-base font-medium text-[#2E3033]">{row.area}</p>
                            <div className="grid">
                                {[row.before, row.after].map((text, k) => {
                                    const show = after === (k === 1);
                                    return (
                                        <p
                                            key={k}
                                            aria-hidden={!show}
                                            className={`col-start-1 row-start-1 flex items-start gap-3 text-base leading-[1.55] transition-[opacity,transform] duration-500 ${show ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-1 opacity-0"} ${k === 1 ? "text-[#2E3033]" : "font-light text-[#55595E]"}`}
                                            style={{ transitionDelay: show ? `${i * 60}ms` : "0ms" }}
                                        >
                                            {k === 1 && <Check aria-hidden strokeWidth={2} className="mt-1 size-4 shrink-0 text-[#1C7A4A]" />}
                                            {text}
                                        </p>
                                    );
                                })}
                            </div>
                        </li>
                    ))}
                </ul>
            </div>
        </section>
    );
}

/* ---------------------------------------------------- industry mosaic -- */

// Photo tiles: the sector name sits on the photograph, and the line about it
// rises on hover (always shown on touch screens). `items`: { name, text, image }.
export function IndustryMosaic({ title, lead, items, bg }) {
    return (
        <section className={sectionClass(bg)}>
            <div className="flex flex-col gap-10 sm:gap-14">
                <SplitHeader title={title} lead={lead} />
                <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                    {items.map((item, i) => (
                        <li key={item.name} className={`group relative aspect-[4/3] overflow-hidden rounded-ui-lg bg-[#565656] ${[0, 3, 4].includes(i) ? "lg:col-span-2 lg:aspect-auto" : ""}`}>
                            <Image src={item.image} alt="" fill sizes="(min-width: 1024px) 40vw, (min-width: 640px) 50vw, 100vw" className="object-cover transition-transform duration-700 group-hover:scale-[1.04]" />
                            <div className="absolute inset-0 bg-gradient-to-t from-[#00223D]/90 via-[#00223D]/30 to-transparent" />
                            <div className="absolute inset-x-0 bottom-0 flex flex-col gap-2 p-6">
                                <h3 className="text-xl font-medium text-white sm:text-2xl">{item.name}</h3>
                                <p className="text-base leading-[1.5] text-white/90 transition-[opacity,transform,max-height] duration-500 ease-[cubic-bezier(.16,1,.3,1)] [@media(hover:hover)]:max-h-0 [@media(hover:hover)]:translate-y-2 [@media(hover:hover)]:opacity-0 [@media(hover:hover)]:group-hover:max-h-32 [@media(hover:hover)]:group-hover:translate-y-0 [@media(hover:hover)]:group-hover:opacity-100">
                                    {item.text}
                                </p>
                            </div>
                        </li>
                    ))}
                </ul>
            </div>
        </section>
    );
}

/* --------------------------------------------------- roadmap timeline -- */

// The engagement as a vertical route. The line fills as the visitor scrolls
// through it and each stage lights up as the fill reaches it.
// `steps`: { name, text, output }.
export function RoadmapTimeline({ title, lead, steps, bg }) {
    const ref = useRef(null);
    const { scrollYProgress } = useScroll({ target: ref, offset: ["start 70%", "end 60%"] });
    const fill = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.4 });
    const [reached, setReached] = useState(0);
    useMotionValueEvent(scrollYProgress, "change", (v) => setReached(Math.min(steps.length, Math.floor(v * steps.length + 0.35))));

    return (
        <section className={sectionClass(bg)}>
            <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-16">
                <div className="flex flex-col gap-4 lg:sticky lg:top-28 lg:col-span-5">
                    <Heading accent={title.accent} after={title.after}>{title.text}</Heading>
                    {lead && <Lead>{lead}</Lead>}
                </div>
                <ol ref={ref} className="relative flex flex-col lg:col-span-7">
                    <span aria-hidden className="absolute bottom-6 left-[19px] top-6 w-[2px] bg-[#D5DBE1]" />
                    <motion.span aria-hidden className="absolute bottom-6 left-[19px] top-6 w-[2px] origin-top bg-[#0061AF]" style={{ scaleY: fill }} />
                    {steps.map((step, i) => {
                        const lit = i < reached;
                        return (
                            <li key={step.name} className="relative flex gap-6 pb-10 last:pb-0">
                                <span className={`relative z-10 flex size-10 shrink-0 items-center justify-center rounded-full border-2 text-sm font-medium transition-colors duration-500 ${lit ? "border-[#0061AF] bg-[#0061AF] text-white" : "border-[#C9CFD6] bg-white text-[#55595E]"}`}>
                                    {i + 1}
                                </span>
                                <div className={`flex flex-1 flex-col gap-2 rounded-ui-lg border bg-white p-5 transition-[border-color,box-shadow] duration-500 sm:p-6 ${lit ? "border-[#B9D3E8] shadow-[0px_10px_28px_rgba(10,58,82,0.08)]" : "border-[#E2E7EC]"}`}>
                                    <h3 className="text-xl font-medium text-[#2E3033]">{step.name}</h3>
                                    <p className="text-base font-light leading-[1.6] text-[#55595E]">{step.text}</p>
                                    <p className="mt-1 inline-flex items-center gap-2 self-start rounded-[4px] bg-[#ECF2F9] px-2.5 py-1 text-sm text-[#1C5F85]">
                                        You receive: {step.output}
                                    </p>
                                </div>
                            </li>
                        );
                    })}
                </ol>
            </div>
        </section>
    );
}
