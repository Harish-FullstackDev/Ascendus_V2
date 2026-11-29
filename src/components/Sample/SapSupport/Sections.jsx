"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { BookOpenText, BookX, Bug, ClipboardCheck, ListChecks, Repeat, ScanSearch, SlidersHorizontal, UserX, Wrench } from "lucide-react";
import heroBg from "@/assets/Services/MicrosoftMigration/why-migrate-band.webp";
import problemsImg from "@/assets/Services/SapAms/hero.webp";

// SAP Support & Maintenance sample. Copy follows playbook section 18.

const pad = "px-8 sm:px-[64px]";
const ease = [0.16, 1, 0.3, 1];

export function HeroBackground() {
    return (
        <div className="relative h-full w-full overflow-hidden bg-black">
            <Image src={heroBg} alt="" fill priority sizes="100vw" className="object-cover object-[60%_50%]" />
            <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/50 to-black/20" />
        </div>
    );
}

const button =
    "inline-flex min-h-12 items-center justify-center gap-2 rounded-ui-sm px-6 py-2.5 text-center text-lg leading-snug font-normal transition-[background-color,color,transform] duration-300 hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98]";

export function HeroText() {
    const reduce = useReducedMotion();
    return (
        <div className={`absolute inset-x-0 top-[16%] sm:top-[21%] ${pad}`}>
            <motion.div
                initial={reduce ? false : { opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, ease }}
                className="w-full max-w-[1057px]"
            >
                <nav aria-label="Breadcrumb" className="text-sm text-white/80 sm:text-base">
                    <Link href="/services/" className="hover:text-white">Services</Link>
                    <span aria-hidden className="px-2 text-white/40">/</span>
                    <Link href="/sample/services/sap/" className="hover:text-white">SAP</Link>
                    <span aria-hidden className="px-2 text-white/40">/</span>
                    <span aria-current="page" className="text-white">Support &amp; Maintenance</span>
                </nav>
                <div className="mt-3 h-px w-full bg-white/40" />
                <h1 className="mt-6 text-[28px] font-medium capitalize leading-tight text-white sm:text-4xl lg:text-5xl">
                    Support the systems your business <span className="text-[#68C2F2]">depends on.</span>
                </h1>
                <p className="mt-6 max-w-[680px] text-base font-normal leading-relaxed text-white/90 sm:text-xl">
                    Recurring incidents, unresolved defects, limited documentation and support gaps. We put structure
                    around SAP support so issues are classified, escalated and closed.
                </p>
                <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:gap-4">
                    <Link href="/contact/" className={`${button} bg-[#0061AF] text-white hover:bg-[#004174]`}>
                        Talk to an SAP support specialist
                    </Link>
                    <a href="#support-capabilities" className={`${button} border border-white/60 text-white hover:bg-white hover:text-[#00223D]`}>
                        See what support covers
                    </a>
                </div>
            </motion.div>
        </div>
    );
}

const PROBLEMS = [
    {
        icon: Repeat,
        title: "Recurring incidents",
        text: "The same issues return month after month, and each one interrupts the people who depend on SAP.",
    },
    {
        icon: Bug,
        title: "Unresolved defects",
        text: "Known defects stay open because nobody owns the fix or has time to find the cause.",
    },
    {
        icon: BookX,
        title: "Limited documentation",
        text: "How the system was configured lives in a few people's heads, so every issue starts from scratch.",
    },
    {
        icon: UserX,
        title: "Support gaps",
        text: "No clear cover for some modules, hours or escalations, so issues wait for the right person.",
    },
];

// Sticky heading and photo on the left; the four problems as a 2x2 of icon,
// title and text, divided by hairlines.
export function Problems() {
    return (
        <section className={`w-full bg-[#F3F6F9] ${pad} py-16 sm:py-20`}>
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-16">
                <div className="lg:col-span-5">
                    <div className="flex flex-col gap-6 lg:sticky lg:top-28">
                        <div className="flex flex-col gap-3">
                            <h2 className="text-2xl font-medium leading-tight text-[#2E3033] sm:text-[32px]">
                                Where SAP support <span className="text-[#2D8EC5]">starts to slip</span>
                            </h2>
                            <p className="text-base font-light leading-[1.5] text-[#55595E] sm:text-lg">
                                Four signs that support is reacting to SAP rather than running it.
                            </p>
                        </div>
                        <div className="relative hidden aspect-[16/10] w-full overflow-hidden rounded-ui-lg bg-[#565656] sm:block">
                            <Image
                                src={problemsImg}
                                alt="A person checking figures on a tablet beside printed reports"
                                fill
                                sizes="(min-width: 1024px) 40vw, 100vw"
                                className="object-cover transition-transform duration-700 ease-out hover:scale-[1.02]"
                            />
                        </div>
                    </div>
                </div>

                <ul className="grid grid-cols-1 border-t border-[#C9CFD6] sm:grid-cols-2 lg:col-span-7">
                    {PROBLEMS.map(({ icon: Icon, title, text }, index) => (
                        <li
                            key={title}
                            className={`group flex flex-col gap-4 border-b border-[#C9CFD6] py-8 sm:py-10 ${index % 2 === 0 ? "sm:pr-10" : "sm:border-l sm:pl-10"
                                }`}
                        >
                            <Icon aria-hidden strokeWidth={1.25} className="size-8 text-[#2D8EC5] transition-transform duration-300 group-hover:-translate-y-0.5 sm:size-10" />
                            <h3 className="text-xl font-medium text-[#2E3033] sm:text-2xl">{title}</h3>
                            <p className="text-base font-light leading-[1.6] text-[#55595E] sm:text-lg">{text}</p>
                        </li>
                    ))}
                </ul>
            </div>
        </section>
    );
}

// What support covers: the six capabilities in three rhythms of work, one
// light card per rhythm in the site's own card language (the Contact page's
// "Already an Ascendus customer" cards): white face, #D3DAE2 border, #1C5F85
// line icons on a pale #ECF2F9 tile, #0061AF item titles.
const COVERAGE = [
    {
        title: "When SAP stops",
        text: "Incidents are diagnosed and closed, and the cause behind them is found.",
        items: [
            { icon: Wrench, name: "Troubleshooting", text: "Diagnosing what has stopped working in SAP and restoring the business process it supports." },
            { icon: ScanSearch, name: "Defect analysis", text: "Finding the cause behind a defect so the fix holds, and recording it for next time." },
        ],
    },
    {
        title: "As the business changes",
        text: "Processes, rules and teams change. The system follows, in a controlled way.",
        items: [
            { icon: SlidersHorizontal, name: "Configuration support", text: "Adjusting SAP configuration as processes, rules and the organisation change." },
            { icon: ListChecks, name: "Enhancement coordination", text: "Small improvements the business asks for, prioritised, coordinated and tested before release." },
        ],
    },
    {
        title: "Over time",
        text: "What the team learns is written down, and the service is reviewed in the open.",
        items: [
            { icon: BookOpenText, name: "Documentation", text: "A written record of the landscape, known issues and fixes, so knowledge stays with the business." },
            { icon: ClipboardCheck, name: "Service review", text: "Regular reviews of what was raised, resolved and still open, and what to improve next." },
        ],
    },
];

const AUTOPLAY_MS = 4000;

// One card is highlighted at a time and the highlight moves on every four
// seconds, like the site's Migration Scenarios cards. Hovering or focusing a
// card takes over and pauses the cycle; it resumes from that card. The cycle
// waits while the section is off screen and never runs under reduced motion.
// A thin bar along the active card's foot shows the time to the next card.
export function Coverage() {
    const [active, setActive] = useState(0);
    const [paused, setPaused] = useState(false);
    const [visible, setVisible] = useState(false);
    const [reduced, setReduced] = useState(false);
    const listRef = useRef(null);

    useEffect(() => {
        setReduced(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
        const node = listRef.current;
        if (!node) return undefined;
        const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { threshold: 0.3 });
        observer.observe(node);
        return () => observer.disconnect();
    }, []);

    const playing = visible && !paused && !reduced;

    useEffect(() => {
        if (!playing) return undefined;
        const timer = setTimeout(() => setActive((current) => (current + 1) % COVERAGE.length), AUTOPLAY_MS);
        return () => clearTimeout(timer);
    }, [playing, active]);

    return (
        <section id="support-capabilities" className={`w-full scroll-mt-[68px] bg-[#F3F6F9] ${pad} py-16 sm:py-20`}>
            <div className="flex flex-col gap-10 sm:gap-14">
                <div className="mx-auto flex max-w-[767px] flex-col gap-2 text-left sm:text-center">
                    <h2 className="text-2xl font-semibold text-[#2E3033] sm:text-[28px]">
                        What SAP Support <span className="text-[#2D8EC5]">and Maintenance Covers</span>
                    </h2>
                    <p className="text-base font-light text-[#55595E] sm:text-lg">
                        Six capabilities in three rhythms: some respond when SAP stops, some follow the business as it
                        changes, and some keep the environment under control over time.
                    </p>
                </div>

                <ul
                    ref={listRef}
                    onMouseLeave={() => setPaused(false)}
                    onBlur={(e) => !e.currentTarget.contains(e.relatedTarget) && setPaused(false)}
                    className="grid grid-cols-1 gap-6 lg:grid-cols-3 lg:gap-8"
                >
                    {COVERAGE.map((card, index) => {
                        const isActive = active === index;
                        const take = () => {
                            setActive(index);
                            setPaused(true);
                        };
                        return (
                            <li
                                key={card.title}
                                tabIndex={0}
                                aria-current={isActive ? "true" : undefined}
                                onMouseEnter={take}
                                onFocus={take}
                                className={`relative flex flex-col overflow-hidden rounded-ui-lg border bg-white outline-offset-4 transition-[transform,box-shadow,border-color] duration-500 ease-[cubic-bezier(.16,1,.3,1)] ${isActive
                                    ? "-translate-y-[3px] border-[#2D8EC5] shadow-[0px_10px_28px_rgba(10,58,82,0.14)]"
                                    : "border-[#D3DAE2] shadow-[0px_1px_1px_rgba(0,0,0,0.05)]"
                                    }`}
                            >
                                <div className="flex flex-col gap-2 p-6 pb-5 sm:p-8 sm:pb-6">
                                    <h3 className={`text-xl font-semibold leading-[1.4] transition-colors duration-500 sm:text-2xl ${isActive ? "text-[#0061AF]" : "text-[#2E3033]"}`}>
                                        {card.title}
                                    </h3>
                                    <p className="text-base font-light leading-[1.5] text-[#55595E]">{card.text}</p>
                                </div>

                                <div className="flex flex-1 flex-col px-6 pb-6 sm:px-8 sm:pb-8">
                                    {card.items.map(({ icon: Icon, name, text }) => (
                                        <div key={name} className="flex gap-4 border-t border-[#E2E7EC] py-5 last:pb-0">
                                            <span className="flex size-12 shrink-0 items-center justify-center rounded-[10px] bg-[#ECF2F9]">
                                                <Icon aria-hidden strokeWidth={1.75} className="size-7 text-[#1C5F85]" />
                                            </span>
                                            <div className="flex flex-col gap-1">
                                                <h4 className="text-lg font-medium leading-[1.3] text-[#0061AF]">{name}</h4>
                                                <p className="text-base font-normal leading-[1.5] text-[#55595E]">{text}</p>
                                            </div>
                                        </div>
                                    ))}
                                </div>

                                {/* Time to the next card */}
                                {isActive && playing && (
                                    <motion.span
                                        key={`bar-${active}`}
                                        aria-hidden
                                        initial={{ scaleX: 0 }}
                                        animate={{ scaleX: 1 }}
                                        transition={{ duration: AUTOPLAY_MS / 1000, ease: "linear" }}
                                        className="absolute inset-x-0 bottom-0 h-[3px] origin-left bg-[#2D8EC5]"
                                    />
                                )}
                            </li>
                        );
                    })}
                </ul>
            </div>
        </section>
    );
}
