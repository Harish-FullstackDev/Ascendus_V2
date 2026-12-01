"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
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
        <div className="flex flex-col gap-4">
            <Heading accent={title.accent} after={title.after}>{title.text}</Heading>
            {lead && <Lead className="max-w-[767px]">{lead}</Lead>}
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

// The engagement as a vertical route inside a short window: about two stages
// show at once. The section keeps its size and the page around it stays in
// view. When the section's centre reaches the centre of the screen, the page
// holds still and the wheel or swipe moves the route through the window
// instead (eased, no scrollbar). When the route reaches its end the page
// scroll carries on; scrolling back up works the same way in reverse. Soft
// fades mark more above or below. The line fills to 60% down the window (all
// the way at the end) and each stage lights up as the fill reaches it.
// `steps`: { name, text, output }.
export function RoadmapTimeline({ title, lead, steps, bg }) {
    const section = useRef(null);
    const box = useRef(null);
    const list = useRef(null);
    const [fill, setFill] = useState(0);
    const [track, setTrack] = useState({ top: 28, bottom: 28 });
    const [reached, setReached] = useState(0);
    const [edges, setEdges] = useState({ top: true, end: false });

    useEffect(() => {
        const el = box.current;
        const sec = section.current;
        if (!el || !sec) return undefined;

        const update = () => {
            const items = [...(list.current?.children ?? [])].filter((c) => c.tagName === "LI");
            if (!items.length) return;
            // Dot centres: the track runs from the first to the last.
            const top = items[0].offsetTop + 20;
            const bottom = items[items.length - 1].offsetTop + 20;
            const range = Math.max(1, el.scrollHeight - el.clientHeight);
            const progress = Math.min(1, el.scrollTop / range);
            const end = progress >= 0.997;
            // Starts 60% down the window and reaches the last dot exactly
            // when the route reaches its end.
            const start = el.clientHeight * 0.6;
            const line = end ? bottom : start + (bottom - start) * progress;
            setTrack({ top, bottom });
            setReached(items.filter((li) => li.offsetTop + 20 <= line).length);
            setFill(Math.min(Math.max(line, top), bottom) - top);
            setEdges({ top: el.scrollTop < 2, end });
        };

        // Eased inner scroll: input moves a target, a frame loop glides to it.
        // Position is tracked as a float, because scrollTop rounds.
        let target = el.scrollTop;
        let pos = el.scrollTop;
        let frame = 0;
        let settledAt = 0; // when the glide last came to rest at an end
        const HOLD = 300; // ms the finished state stays before the page moves on
        const max = () => Math.max(0, el.scrollHeight - el.clientHeight);
        const glide = () => {
            const diff = target - pos;
            if (Math.abs(diff) <= 1) {
                if (pos !== target) settledAt = performance.now();
                pos = target;
                el.scrollTop = pos;
                frame = 0;
                update();
                return;
            }
            pos += Math.sign(diff) * Math.max(1, Math.abs(diff) * 0.16);
            el.scrollTop = pos;
            update();
            frame = requestAnimationFrame(glide);
        };

        // Page lock while the timeline owns the scroll. In a fast flick the
        // browser makes the later wheel/touch events of the gesture
        // non-cancelable, so preventDefault alone cannot stop the page and it
        // would fight the snap every event. So: any drift is put straight back
        // (scroll listener), and a non-cancelable event also turns page
        // scrolling off until release (the gutter stays, so nothing shifts).
        // The lock lets go on release, or after a short pause with no input
        // so the scrollbar and other scrolling are never held.
        const root = document.documentElement;
        let lockY = null;
        let hard = null; // saved inline styles while page scrolling is off
        let idle = 0;
        const unlock = () => {
            lockY = null;
            clearTimeout(idle);
            if (hard) {
                root.style.overflow = hard.overflow;
                root.style.scrollbarGutter = hard.gutter;
                hard = null;
            }
        };
        const lock = () => {
            if (lockY === null) lockY = window.scrollY;
            clearTimeout(idle);
            idle = setTimeout(() => (frame ? (idle = setTimeout(unlock, 200)) : unlock()), 250);
        };
        const hardLock = () => {
            if (hard || lockY === null) return;
            hard = { overflow: root.style.overflow, gutter: root.style.scrollbarGutter };
            // Keep the scrollbar's width only where it takes space (not
            // overlay scrollbars), so the layout never shifts.
            if (window.innerWidth - root.clientWidth > 0) root.style.scrollbarGutter = "stable";
            root.style.overflow = "hidden";
        };
        const onScroll = () => {
            if (lockY !== null && Math.abs(window.scrollY - lockY) > 0.5) window.scrollTo({ top: lockY, behavior: "instant" });
        };

        // Returns true when this scroll step belongs to the timeline.
        const capture = (delta) => {
            const r = sec.getBoundingClientRect();
            const offset = r.top + r.height / 2 - window.innerHeight / 2; // > 0: section below centre
            const down = delta > 0;
            // Keep holding the page until the glide has really arrived at the
            // end and the finished state has had a moment on screen.
            const arrived = down ? pos >= max() - 1 : pos <= 1;
            const more = !arrived || frame !== 0 || performance.now() - settledAt < HOLD;
            if (!more) {
                unlock();
                return false;
            }
            // While locked the section is already centred: stay engaged even
            // if a stray native step nudged it before the lock caught it.
            const crossing = lockY !== null || (down ? offset - delta <= 0 && offset > -r.height / 2 : offset - delta >= 0 && offset < r.height / 2);
            if (!crossing) return false;
            if (lockY === null && Math.abs(offset) > 0.5) window.scrollTo({ top: window.scrollY + offset, behavior: "instant" });
            lock(); // holds the position on first capture, re-arms the idle timer after
            const next = Math.min(max(), Math.max(0, target + delta));
            if (next !== target) {
                target = next;
                if (!frame) frame = requestAnimationFrame(glide);
            }
            return true;
        };

        const onWheel = (e) => {
            if (e.ctrlKey) return;
            const delta = e.deltaMode === 1 ? e.deltaY * 32 : e.deltaY;
            if (capture(delta)) {
                if (e.cancelable) e.preventDefault();
                else hardLock();
            }
        };
        let touchY = null;
        const onTouchStart = (e) => {
            touchY = e.touches[0].clientY;
        };
        const onTouchMove = (e) => {
            if (touchY === null) return;
            const y = e.touches[0].clientY;
            const delta = touchY - y;
            touchY = y;
            if (capture(delta)) {
                if (e.cancelable) e.preventDefault();
                else hardLock();
            }
        };
        const onKey = (e) => {
            const keys = { ArrowDown: 60, ArrowUp: -60, PageDown: el.clientHeight * 0.8, PageUp: -el.clientHeight * 0.8, " ": e.shiftKey ? -el.clientHeight * 0.8 : el.clientHeight * 0.8 };
            if (!(e.key in keys)) return;
            const tag = document.activeElement?.tagName;
            if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;
            if (capture(keys[e.key])) e.preventDefault();
        };

        update();
        window.addEventListener("wheel", onWheel, { passive: false });
        window.addEventListener("touchstart", onTouchStart, { passive: true });
        window.addEventListener("touchmove", onTouchMove, { passive: false });
        window.addEventListener("keydown", onKey);
        window.addEventListener("scroll", onScroll, { passive: true });
        const ro = new ResizeObserver(update);
        ro.observe(el);
        return () => {
            cancelAnimationFrame(frame);
            unlock();
            window.removeEventListener("scroll", onScroll);
            window.removeEventListener("wheel", onWheel);
            window.removeEventListener("touchstart", onTouchStart);
            window.removeEventListener("touchmove", onTouchMove);
            window.removeEventListener("keydown", onKey);
            ro.disconnect();
        };
    }, []);

    const fade = 56;
    const mask = `linear-gradient(to bottom, ${edges.top ? "#000" : "transparent"} 0, #000 ${fade}px, #000 calc(100% - ${fade}px), ${edges.end ? "#000" : "transparent"} 100%)`;

    return (
        <section ref={section} className={sectionClass(bg)}>
            <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-16">
                <div className="flex flex-col gap-4 lg:col-span-5">
                    <Heading accent={title.accent} after={title.after}>{title.text}</Heading>
                    {lead && <Lead>{lead}</Lead>}
                    <p className="text-sm text-[#55595E]" aria-live="polite">
                        Stage {Math.max(1, Math.min(reached, steps.length))} of {steps.length}
                    </p>
                </div>
                <div
                    ref={box}
                    aria-label={`${title.text}${title.accent}: ${steps.length} stages`}
                    className="h-[460px] overflow-hidden pr-3 lg:col-span-7 lg:h-[440px]"
                    style={{ WebkitMaskImage: mask, maskImage: mask }}
                >
                    <ol ref={list} className="relative flex flex-col pb-4 pt-2">
                        <span aria-hidden className="absolute left-[19px] w-[2px] bg-[#D5DBE1]" style={{ top: track.top, height: track.bottom - track.top }} />
                        <span aria-hidden className="absolute left-[19px] w-[2px] bg-[#0061AF] transition-[height] duration-300 ease-out" style={{ top: track.top, height: fill }} />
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
            </div>
        </section>
    );
}
