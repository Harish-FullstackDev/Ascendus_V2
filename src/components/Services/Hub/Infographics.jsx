"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { m as motion } from "framer-motion";
import { ArrowDown, ArrowRight, CircleCheck, CircleHelp } from "lucide-react";
import { Heading, Lead, pad } from "./Sections";
import useAutoCycle from "./useAutoCycle";
import { ICONS } from "./icons";

// One infographic per service-category page. Each carries content a buyer
// uses to decide (dates, structure, a decision path, a sequence), drawn in
// the page's own palette with HTML and CSS so it reflows on phones and stays
// readable text. Hub data picks one with `infographic.type`.

const sectionClass = (bg) => `w-full ${bg} ${pad} py-16 sm:py-20`;

function Header({ title, lead }) {
    return (
        <div className="flex flex-col gap-4">
            <Heading accent={title.accent} after={title.after}>{title.text}</Heading>
            {lead && <Lead className="max-w-[767px]">{lead}</Lead>}
        </div>
    );
}

function ServiceChip({ service, tone = "light" }) {
    const tones = {
        light: "border-[#2d8ec5]/50 bg-white text-[#1c5f85] hover:border-[#2D8EC5] hover:bg-[#2D8EC5] hover:text-white",
        dark: "border-white/40 bg-white/5 text-white hover:border-white hover:bg-white hover:text-[#00223D]",
    };
    return (
        <Link
            href={service.href}
            className={`inline-flex min-h-11 items-center rounded-ui-sm border px-3 text-sm transition-colors duration-300 ${tones[tone]}`}
        >
            {service.name}
        </Link>
    );
}

/* ------------------------------------------------ regulatory timeline -- */

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const toDate = (iso) => new Date(`${iso}T00:00:00Z`);
const fmt = (iso) => {
    const d = toDate(iso);
    return `${d.getUTCDate()} ${MONTHS[d.getUTCMonth()]} ${d.getUTCFullYear()}`;
};

// Two lanes (one per country) on a shared month axis. Every date carries its
// source, and the "today" marker is placed after mount so the server render
// never disagrees with the visitor's clock.
function RegulatoryTimeline({ title, lead, start, end, lanes, sources, caption, bg }) {
    const from = toDate(start).getTime();
    const to = toDate(end).getTime();
    const at = (iso) => ((toDate(iso).getTime() - from) / (to - from)) * 100;

    const ticks = [];
    for (let d = toDate(start); d.getTime() <= to; d = new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth() + 1, 1))) {
        ticks.push({ key: d.toISOString(), left: ((d.getTime() - from) / (to - from)) * 100, label: MONTHS[d.getUTCMonth()], year: d.getUTCMonth() === 0 || ticks.length === 0 ? d.getUTCFullYear() : null });
    }

    const [today, setToday] = useState(null);
    useEffect(() => {
        const now = Date.now();
        if (now >= from && now <= to) setToday(((now - from) / (to - from)) * 100);
    }, [from, to]);

    const allEvents = lanes
        .flatMap((lane) => lane.events.map((event) => ({ ...event, lane: lane.name })))
        .sort((a, b) => toDate(a.date) - toDate(b.date));

    return (
        <section className={sectionClass(bg)}>
            <div className="flex flex-col gap-10 sm:gap-14">
                <Header title={title} lead={lead} />

                {/* Desktop chart */}
                <figure className="hidden flex-col gap-4 rounded-ui-lg border border-[#C9CFD6] bg-white p-8 lg:flex xl:p-10">
                    <div className="grid grid-cols-[180px_1fr] gap-6">
                        <span />
                        {/* Month axis */}
                        <div className="relative h-10 border-b border-[#C9CFD6]">
                            {ticks.map((tick) => (
                                <span key={tick.key} className="absolute bottom-0 flex -translate-x-1/2 flex-col items-center gap-1" style={{ left: `${tick.left}%` }}>
                                    <span className="text-xs text-[#55595E]">
                                        {tick.label}
                                        {tick.year && <span className="text-[#2E3033]"> {tick.year}</span>}
                                    </span>
                                    <span className="h-2 w-px bg-[#C9CFD6]" />
                                </span>
                            ))}
                        </div>

                        {lanes.map((lane, laneIndex) => (
                            <div key={lane.name} className="contents">
                                <div className="col-start-1 flex flex-col justify-center gap-1 py-6" style={{ gridRowStart: laneIndex + 2 }}>
                                    <span className="text-lg font-medium text-[#2E3033]">{lane.name}</span>
                                    <span className="text-sm text-[#55595E]">{lane.authority}</span>
                                </div>
                                <div className="relative col-start-2 min-h-[150px] border-b border-dashed border-[#D5DBE1]" style={{ gridRowStart: laneIndex + 2 }}>
                                    <span aria-hidden className="absolute inset-x-0 top-1/2 h-[2px] -translate-y-1/2 bg-[#E2E7EC]" />
                                    {lane.events.map((event, index) => {
                                        const left = at(event.date);
                                        const above = index % 2 === 0;
                                        const alignRight = left > 70;
                                        return (
                                            <div key={event.date + event.label} className="absolute top-1/2" style={{ left: `${left}%` }}>
                                                <span
                                                    aria-hidden
                                                    className={`absolute left-0 top-0 size-4 -translate-x-1/2 -translate-y-1/2 rounded-full border-[3px] ${event.kind === "golive" ? "border-[#0061AF] bg-[#0061AF]" : "border-[#0061AF] bg-white"}`}
                                                />
                                                <div
                                                    className={`absolute w-[210px] ${above ? "bottom-4" : "top-4"} ${alignRight ? "right-0 text-right" : "-left-2"}`}
                                                >
                                                    <p className="text-sm font-medium tabular-nums text-[#0061AF]">{fmt(event.date)}</p>
                                                    <p className="text-sm leading-[1.4] text-[#2E3033]">{event.label}</p>
                                                </div>
                                            </div>
                                        );
                                    })}
                                </div>
                            </div>
                        ))}

                        {/* Today marker spans the lanes */}
                        {today !== null && (
                            <div className="pointer-events-none relative col-start-2" style={{ gridRow: `2 / span ${lanes.length}` }}>
                                <span className="absolute inset-y-0 w-px bg-[#C2410C]" style={{ left: `${today}%` }} />
                                <span className="absolute bottom-0 -translate-x-1/2 translate-y-full rounded-[4px] bg-[#C2410C] px-2 py-0.5 text-xs font-medium text-white" style={{ left: `${today}%` }}>
                                    Today
                                </span>
                            </div>
                        )}
                    </div>

                    <figcaption className="flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-[#E2E7EC] pt-4 text-sm text-[#55595E]">
                        <span className="inline-flex items-center gap-2">
                            <span aria-hidden className="size-3 rounded-full border-[3px] border-[#0061AF] bg-white" /> Preparation deadline
                        </span>
                        <span className="inline-flex items-center gap-2">
                            <span aria-hidden className="size-3 rounded-full bg-[#0061AF]" /> Go-live deadline
                        </span>
                        <span className="text-[#55595E]">Sources: {sources}</span>
                    </figcaption>
                </figure>

                {/* Phones and tablets: one dated list */}
                <ol className="flex flex-col border-l-2 border-[#C9CFD6] pl-6 lg:hidden">
                    {allEvents.map((event) => (
                        <li key={event.date + event.label} className="relative pb-8 last:pb-0">
                            <span
                                aria-hidden
                                className={`absolute -left-[33px] top-1 size-4 rounded-full border-[3px] ${event.kind === "golive" ? "border-[#0061AF] bg-[#0061AF]" : "border-[#0061AF] bg-white"}`}
                            />
                            <p className="text-sm font-medium tabular-nums text-[#0061AF]">
                                {fmt(event.date)} <span className="font-normal text-[#55595E]">· {event.lane}</span>
                            </p>
                            <p className="mt-1 text-base leading-[1.5] text-[#2E3033]">{event.label}</p>
                        </li>
                    ))}
                    <li className="pt-6 text-sm text-[#55595E]">Sources: {sources}</li>
                </ol>

                <p className="max-w-[860px] text-sm leading-[1.6] text-[#55595E]">{caption}</p>
            </div>
        </section>
    );
}

/* --------------------------------------------------- environment map -- */

const LAYER_TONES = [
    { bg: "#EAF4FB", text: "#00223D", sub: "#1C5F85", line: "rgba(28,95,133,0.22)", chip: "light" },
    { bg: "#D3E7F4", text: "#00223D", sub: "#1C5F85", line: "rgba(28,95,133,0.25)", chip: "light" },
    { bg: "#1C5F85", text: "#FFFFFF", sub: "rgba(255,255,255,0.85)", line: "rgba(255,255,255,0.22)", chip: "dark" },
    { bg: "#00223D", text: "#FFFFFF", sub: "rgba(255,255,255,0.8)", line: "rgba(255,255,255,0.2)", chip: "dark" },
];
const FRAME_TONE = { text: "#00223D", sub: "#1C5F85" };

// One challenge, written out in full: no click needed to read it.
function Gap({ gap, tone }) {
    const Icon = ICONS[gap.icon];
    return (
        <div className="flex gap-4">
            <Icon aria-hidden strokeWidth={1.5} className="mt-0.5 size-6 shrink-0" style={{ color: tone.icon ?? tone.sub }} />
            <div className="flex flex-col gap-1.5">
                <h3 className="text-lg font-medium leading-snug" style={{ color: tone.text }}>{gap.title}</h3>
                <p className="text-base leading-[1.55]" style={{ color: tone.sub }}>{gap.text}</p>
                <p className="text-sm font-medium leading-[1.5]" style={{ color: tone.text }}>{gap.note}</p>
            </div>
        </div>
    );
}

// The business challenges drawn on a Microsoft environment: three layers,
// from the people who use it down to the platform it runs on (each band a
// shade deeper), inside a security frame that touches every layer. Every
// challenge sits, fully written out, on the layer where it usually starts,
// beside the services that work on that layer. Nothing to click to read it.
function EnvironmentMap({ title, lead, layers, frame, symptoms = [], caption, bg }) {
    const framed = symptoms.filter((g) => g.frame);
    return (
        <section className={sectionClass(bg)}>
            <div className="flex flex-col gap-10 sm:gap-14">
                <Header title={title} lead={lead} />
                <figure className="flex flex-col gap-4">
                    <div className="rounded-ui-lg border-2 border-[#0061AF] bg-white p-3 sm:p-4">
                        {/* The security frame and the challenge that belongs to it. */}
                        <div className="grid grid-cols-1 gap-5 px-2 pb-5 pt-2 sm:px-3 md:grid-cols-12 md:gap-8">
                            <div className="flex flex-col gap-1 md:col-span-4">
                                <span className="text-sm text-[#1C5F85]">{frame.question}</span>
                                <p className="text-xl font-medium text-[#00223D]">{frame.layer}</p>
                                <p className="text-base leading-[1.5] text-[#1C5F85]">{frame.text}</p>
                                <div className="mt-3 flex flex-wrap gap-2">
                                    <ServiceChip service={frame} />
                                </div>
                            </div>
                            <div className="grid grid-cols-1 gap-6 md:col-span-8 md:border-l md:border-[#C9CFD6] md:pl-8 lg:grid-cols-2">
                                {framed.map((gap) => (
                                    <Gap key={gap.title} gap={gap} tone={FRAME_TONE} />
                                ))}
                            </div>
                        </div>

                        <ol className="flex flex-col gap-2">
                            {layers.map((layer, index) => {
                                const tone = LAYER_TONES[index];
                                const gaps = symptoms.filter((g) => !g.frame && g.layers?.includes(index));
                                return (
                                    <li
                                        key={layer.name}
                                        className="grid grid-cols-1 gap-6 rounded-ui-md p-5 sm:p-7 md:grid-cols-12 md:gap-8"
                                        style={{ backgroundColor: tone.bg, color: tone.text }}
                                    >
                                        <div className="flex flex-col gap-1 md:col-span-4">
                                            <span className="text-sm" style={{ color: tone.sub }}>{layer.question}</span>
                                            <p className="text-xl font-medium">{layer.name}</p>
                                            <p className="text-base leading-[1.5]" style={{ color: tone.sub }}>{layer.text}</p>
                                            <div className="mt-3 flex flex-wrap gap-2">
                                                {layer.services.map((service) => (
                                                    <ServiceChip key={service.href} service={service} tone={tone.chip} />
                                                ))}
                                            </div>
                                        </div>
                                        <div
                                            className="grid grid-cols-1 gap-6 border-t pt-6 md:col-span-8 md:border-l md:border-t-0 md:pl-8 md:pt-0 lg:grid-cols-2"
                                            style={{ borderColor: tone.line }}
                                        >
                                            {gaps.map((gap) => (
                                                <Gap key={gap.title} gap={gap} tone={tone} />
                                            ))}
                                        </div>
                                    </li>
                                );
                            })}
                        </ol>
                    </div>
                    <figcaption className="text-sm leading-[1.6] text-[#55595E]">{caption}</figcaption>
                </figure>
            </div>
        </section>
    );
}

/* ---------------------------------------------- build, buy or extend -- */

function Question({ text, value, onAnswer, disabled }) {
    return (
        <div className={`flex flex-col gap-4 rounded-ui-md border bg-white p-5 transition-[border-color,opacity] duration-300 ${disabled ? "border-[#E2E7EC] opacity-40" : "border-[#C9CFD6]"}`}>
            <div className="flex items-start gap-3">
                <CircleHelp aria-hidden strokeWidth={1.5} className="mt-0.5 size-6 shrink-0 text-[#0061AF]" />
                <p className="text-base font-medium leading-[1.4] text-[#2E3033] sm:text-lg">{text}</p>
            </div>
            <div className="flex gap-2">
                {["yes", "no"].map((v) => (
                    <button
                        key={v}
                        type="button"
                        disabled={disabled}
                        aria-pressed={value === v}
                        onClick={() => onAnswer(v)}
                        className={`min-h-10 flex-1 rounded-ui-sm border text-base capitalize transition-colors duration-300 ${value === v ? "border-[#0061AF] bg-[#0061AF] text-white" : "border-[#C9CFD6] bg-white text-[#2E3033] hover:border-[#2D8EC5]"}`}
                    >
                        {v}
                    </button>
                ))}
            </div>
        </div>
    );
}

function Answer({ label }) {
    return (
        <span className="inline-flex items-center gap-1.5 self-start rounded-[4px] bg-[#E8F1FA] px-2 py-0.5 text-sm font-medium text-[#00467F]">
            {label}
            <ArrowDown aria-hidden strokeWidth={2} className="size-3.5" />
        </span>
    );
}

function Outcome({ outcome, emphasis = false, state = "idle" }) {
    return (
        <div className={`flex h-full flex-col gap-4 rounded-ui-md p-5 transition-[opacity,box-shadow,transform] duration-500 sm:p-6 ${state === "off" ? "opacity-35" : ""} ${state === "on" ? "-translate-y-1 shadow-[0_16px_36px_-16px_rgba(0,34,61,0.45)] ring-2 ring-[#2D8EC5] ring-offset-2" : ""} ${emphasis ? "bg-[#00223D] text-white" : "border border-[#C9CFD6] bg-white text-[#2E3033]"}`}>
            <div className="flex items-center gap-3">
                <CircleCheck aria-hidden strokeWidth={1.75} className={`size-6 shrink-0 ${emphasis ? "text-[#68C2F2]" : "text-[#1C7A4A]"}`} />
                <h3 className="text-xl font-medium">{outcome.name}</h3>
            </div>
            <p className={`text-base leading-[1.5] ${emphasis ? "text-white/85" : "text-[#55595E]"}`}>{outcome.text}</p>
            <div className="mt-auto flex flex-wrap gap-2">
                {outcome.services.map((service) => (
                    <ServiceChip key={service.href} service={service} tone={emphasis ? "dark" : "light"} />
                ))}
            </div>
        </div>
    );
}

// Two questions, three outcomes. On desktop the tree reads left to right
// across three columns; on phones it reads top to bottom.
function DecisionFlow({ title, lead, start, questions, outcomes, caption, bg }) {
    const [buy, extend, build] = outcomes;
    const [q1, setQ1] = useState(null);
    const [q2, setQ2] = useState(null);
    const pick = q1 === "yes" ? 0 : q1 === "no" && q2 === "yes" ? 1 : q1 === "no" && q2 === "no" ? 2 : null;
    const stateOf = (i) => (pick === null ? (q1 === "no" && i === 0 ? "off" : "idle") : pick === i ? "on" : "off");
    return (
        <section className={sectionClass(bg)}>
            <div className="flex flex-col gap-10 sm:gap-14">
                <Header title={title} lead={lead} />
                <figure className="flex flex-col gap-6">
                    <div className="rounded-ui-lg border border-[#C9CFD6] bg-[#F7FAFC] p-5 sm:p-8">
                        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
                            <p className="inline-flex items-center gap-2 rounded-ui-sm bg-[#00223D] px-4 py-2 text-base text-white">{start}</p>
                            {q1 !== null && (
                                <button type="button" onClick={() => { setQ1(null); setQ2(null); }} className="inline-flex min-h-10 items-center text-sm font-medium text-[#0061AF] hover:text-[#00223D]">
                                    Start again
                                </button>
                            )}
                        </div>
                        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3 lg:gap-8">
                            {/* Column 1: first question, its "yes" outcome */}
                            <div className="flex flex-col gap-4">
                                <Question text={questions[0]} value={q1} onAnswer={(v) => { setQ1(v); setQ2(null); }} />
                                <Answer label="Yes" />
                                <Outcome outcome={buy} state={stateOf(0)} />
                            </div>
                            {/* Column 2: "no" leads to the second question */}
                            <div className="flex flex-col gap-4">
                                <p className="flex items-center gap-2 text-sm text-[#55595E]">
                                    <ArrowRight aria-hidden strokeWidth={2} className="hidden size-4 text-[#0061AF] lg:block" />
                                    <ArrowDown aria-hidden strokeWidth={2} className="size-4 text-[#0061AF] lg:hidden" />
                                    If not
                                </p>
                                <Question text={questions[1]} value={q2} onAnswer={setQ2} disabled={q1 === "yes"} />
                                <Answer label="Yes" />
                                <Outcome outcome={extend} state={stateOf(1)} />
                            </div>
                            {/* Column 3: "no" again leads to a build */}
                            <div className="flex flex-col gap-4">
                                <p className="flex items-center gap-2 text-sm text-[#55595E]">
                                    <ArrowRight aria-hidden strokeWidth={2} className="hidden size-4 text-[#0061AF] lg:block" />
                                    <ArrowDown aria-hidden strokeWidth={2} className="size-4 text-[#0061AF] lg:hidden" />
                                    If not
                                </p>
                                <div className="flex items-start gap-3 rounded-ui-md border border-dashed border-[#9FB4C7] p-5">
                                    <p className="text-base leading-[1.4] text-[#55595E] sm:text-lg">{questions[2]}</p>
                                </div>
                                <Answer label="Then" />
                                <Outcome outcome={build} emphasis state={stateOf(2)} />
                            </div>
                        </div>
                    </div>
                    <figcaption className="text-sm leading-[1.6] text-[#55595E]">{caption}</figcaption>
                </figure>
            </div>
        </section>
    );
}

/* ------------------------------------------------ transformation steps -- */

const STEP_TONES = [
    { bg: "#EAF4FB", text: "#00223D", sub: "#1c5f85", chip: "light", offset: "lg:min-h-[400px]" },
    { bg: "#A9CDE6", text: "#00223D", sub: "#0F3F5E", chip: "light", offset: "lg:min-h-[470px]" },
    { bg: "#00223D", text: "#FFFFFF", sub: "rgba(255,255,255,0.85)", chip: "dark", offset: "lg:min-h-[540px]" },
];

// Three horizons as a rising staircase: each step stands on the one before
// it. Phones get the steps stacked in order. Hovering a step (or its "Ready
// to" button) marks it as the focus; while on screen the focus also moves up
// the staircase by itself every HORIZON_STEP_MS, pausing while hovered or
// focused (see useAutoCycle).
const HERE_LABELS = ["Foundation in place", "Focus now", "Builds on this"];
const HORIZON_STEP_MS = 4500;

function Horizons({ title, lead, steps, axis, caption, bg }) {
    const { active: here, setActive: setHere, playing, bind } = useAutoCycle(steps.length, HORIZON_STEP_MS);
    const badge = (i) => HERE_LABELS[i < here ? 0 : i === here ? 1 : 2];
    return (
        <section className={sectionClass(bg)}>
            <div {...bind} className="flex flex-col gap-10 sm:gap-14">
                <Header title={title} lead={lead} />
                <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4">
                    <p className="text-base font-medium text-[#2E3033]">Where is your organisation today?</p>
                    <div className="flex flex-wrap gap-2">
                        {steps.map((step, i) => (
                            <button
                                key={step.name}
                                type="button"
                                aria-pressed={here === i}
                                onClick={() => setHere(i)}
                                onMouseEnter={() => setHere(i)}
                                className={`relative inline-flex min-h-11 items-center overflow-hidden rounded-ui-sm border px-4 text-base transition-colors duration-300 ${here === i ? "border-[#0061AF] bg-[#0061AF] text-white" : "border-[#C9CFD6] bg-white text-[#2E3033] hover:border-[#2D8EC5]"}`}
                            >
                                Ready to {step.name.toLowerCase()}
                                {here === i && playing && (
                                    <motion.span
                                        key={here}
                                        aria-hidden
                                        initial={{ scaleX: 0 }}
                                        animate={{ scaleX: 1 }}
                                        transition={{ duration: HORIZON_STEP_MS / 1000, ease: "linear" }}
                                        className="absolute inset-x-0 bottom-0 h-[3px] origin-left bg-white/70"
                                    />
                                )}
                            </button>
                        ))}
                    </div>
                </div>
                <figure className="flex flex-col gap-4">
                    <ol className="grid grid-cols-1 items-stretch gap-3 lg:grid-cols-3 lg:items-end">
                        {steps.map((step, index) => {
                            const tone = STEP_TONES[index];
                            return (
                                <li
                                    key={step.name}
                                    onMouseEnter={() => setHere(index)}
                                    className={`flex flex-col gap-4 rounded-ui-lg p-6 transition-[box-shadow,transform] duration-500 sm:p-8 ${tone.offset} ${here === index ? "-translate-y-1.5 ring-2 ring-[#2D8EC5] ring-offset-4" : ""}`}
                                    style={{ backgroundColor: tone.bg, color: tone.text }}
                                >
                                    <span className={`inline-flex items-center gap-1.5 self-start rounded-[4px] px-2.5 py-1 text-sm font-medium ${index === 2 ? "bg-white/15 text-white" : "bg-white text-[#00223D]"}`}>
                                        {index < here && <CircleCheck aria-hidden strokeWidth={2} className="size-4 text-[#1C7A4A]" />}
                                        {badge(index)}
                                    </span>
                                    <div className="flex items-baseline justify-between gap-4">
                                        <h3 className="text-2xl font-medium">{step.name}</h3>
                                        <span className="text-sm" style={{ color: tone.sub }}>{step.when}</span>
                                    </div>
                                    <p className="text-base leading-[1.5]" style={{ color: tone.sub }}>{step.text}</p>
                                    <ul className="flex flex-col gap-2 border-t pt-4" style={{ borderColor: index === 2 ? "rgba(255,255,255,0.2)" : "rgba(0,34,61,0.15)" }}>
                                        {step.signs.map((sign) => (
                                            <li key={sign} className="flex items-start gap-3 text-sm leading-[1.5]">
                                                <span aria-hidden className="mt-[7px] size-[6px] shrink-0" style={{ backgroundColor: index === 2 ? "#68C2F2" : "#0061AF" }} />
                                                {sign}
                                            </li>
                                        ))}
                                    </ul>
                                    <div className="mt-auto flex flex-wrap gap-2 pt-2">
                                        {step.services.map((service) => (
                                            <ServiceChip key={service.href} service={service} tone={tone.chip} />
                                        ))}
                                    </div>
                                </li>
                            );
                        })}
                    </ol>
                    <div aria-hidden className="hidden items-center gap-3 text-sm text-[#55595E] lg:flex">
                        <span className="h-px flex-1 bg-[#9FB4C7]" />
                        <span>{axis}</span>
                        <ArrowRight strokeWidth={1.75} className="size-4 text-[#0061AF]" />
                    </div>
                    <figcaption className="text-sm leading-[1.6] text-[#55595E]">{caption}</figcaption>
                </figure>
            </div>
        </section>
    );
}

const TYPES = {
    timeline: RegulatoryTimeline,
    environment: EnvironmentMap,
    decision: DecisionFlow,
    horizons: Horizons,
};

export default function Infographic({ type, ...props }) {
    const Component = TYPES[type];
    return Component ? <Component {...props} /> : null;
}
