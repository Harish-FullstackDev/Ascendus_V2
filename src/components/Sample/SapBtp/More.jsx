"use client";

import { useRef, useState } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";
import { Check } from "lucide-react";

const pad = "px-8 sm:px-[64px]";
const ease = [0.16, 1, 0.3, 1];

/* ------------------------------------------------------- market band -- */

// The regional context from playbook section 2, with its source: four in ten
// MENA enterprises cite implementation cost and legacy integration as
// transformation challenges. Ten squares, four of them filling in blue as the
// section comes into view.
const THEMES = [
    { name: "ERP standardisation", text: "Fewer custom versions of the same process across entities and markets." },
    { name: "Cloud modernisation", text: "Workloads and extensions moving onto managed platforms." },
    { name: "Automation", text: "Manual steps taken out of workflows that cross systems." },
];

export function MarketBand() {
    const ref = useRef(null);
    const inView = useInView(ref, { once: true, amount: 0.5 });
    const reduce = useReducedMotion();
    const on = inView || reduce;

    return (
        <section className={`w-full bg-white ${pad} py-16 sm:py-20`}>
            <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
                <figure ref={ref} className="flex flex-col gap-6 lg:col-span-5">
                    <p className="text-[64px] font-semibold leading-none tracking-[-0.02em] text-[#0061AF] sm:text-[88px]">
                        4 <span className="text-[#2E3033]">in</span> 10
                    </p>
                    <div aria-hidden className="grid max-w-[420px] grid-cols-10 gap-1.5">
                        {Array.from({ length: 10 }, (_, i) => (
                            <span key={i} className="relative aspect-[1/2] overflow-hidden rounded-[4px] bg-[#E2E7EC]">
                                {i < 4 && (
                                    <motion.span
                                        className="absolute inset-0 origin-bottom bg-[#2D8EC5]"
                                        initial={false}
                                        animate={{ scaleY: on ? 1 : 0 }}
                                        transition={{ duration: 0.7, ease, delay: on && !reduce ? 0.15 + i * 0.12 : 0 }}
                                    />
                                )}
                            </span>
                        ))}
                    </div>
                    <figcaption className="flex max-w-[460px] flex-col gap-3">
                        <span className="text-lg leading-[1.5] text-[#2E3033]">
                            MENA enterprises that cite implementation cost and integration with legacy systems as
                            transformation challenges.
                        </span>
                        <a
                            href="https://www.alaraby.co.uk/sites/default/files/2026-11/061126-Enterprise-Survey-MENA.pdf"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="w-fit text-sm text-[#55595E] underline decoration-[#C9CFD6] underline-offset-4 transition-colors hover:text-[#0061AF] hover:decoration-[#2D8EC5]"
                        >
                            GSMA Intelligence, Enterprise Survey for GCC and MENA, November 2026
                        </a>
                    </figcaption>
                </figure>

                <div className="flex flex-col gap-8 lg:col-span-7 lg:pt-3">
                    <div className="flex flex-col gap-3">
                        <h2 className="text-2xl font-semibold leading-tight text-[#2E3033] sm:text-[28px]">
                            Legacy integration is slowing <span className="text-[#2D8EC5]">transformation across the region</span>
                        </h2>
                        <p className="max-w-[640px] text-base font-light leading-[1.6] text-[#55595E] sm:text-lg">
                            Technology integration rose in importance in the 2026 findings. It is the work SAP BTP is built
                            for: connecting the core to everything around it without adding to it.
                        </p>
                    </div>

                    <div className="flex flex-col gap-3">
                        <p className="text-sm text-[#55595E]">Themes in Avasant&apos;s 2026 research on GCC digital services</p>
                        <ul className="flex flex-col border-t border-[#E2E7EC]">
                            {THEMES.map((theme) => (
                                <li key={theme.name} className="grid grid-cols-1 gap-1 border-b border-[#E2E7EC] py-4 sm:grid-cols-[220px_1fr] sm:gap-6">
                                    <span className="text-lg font-medium text-[#2E3033]">{theme.name}</span>
                                    <span className="text-base font-light leading-[1.5] text-[#55595E]">{theme.text}</span>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            </div>
        </section>
    );
}

/* ----------------------------------------------------- delivery route -- */

// Playbook section 9 (Delivery Approach) applied to a BTP engagement: eight
// stops on one route in three phases. The route draws in once; selecting a
// stop (hover, focus or tap) shows what happens there.
const PHASES = [
    {
        name: "Plan",
        stops: [
            { name: "Discovery", text: "Business objectives, the current landscape and the process problems worth solving." },
            { name: "Roadmap", text: "Which use cases go first, what they depend on and how success will be judged." },
            { name: "Architecture", text: "Where each extension, integration or workflow sits, and what stays in the core." },
        ],
    },
    {
        name: "Build",
        stops: [
            { name: "Implementation", text: "Building against agreed milestones and acceptance criteria." },
            { name: "Testing", text: "Functional, integration and user testing before anything reaches production." },
            { name: "Cutover", text: "A planned move into production, with the fallback agreed in advance." },
        ],
    },
    {
        name: "Run",
        stops: [
            { name: "Adoption", text: "Users trained on the new way of working, with guidance for each role." },
            { name: "Support", text: "Support after go-live, so the extension keeps working as SAP changes." },
        ],
    },
];
const STOPS = PHASES.flatMap((phase) => phase.stops.map((stop) => ({ ...stop, phase: phase.name })));
const AGREED = ["Objectives", "Scope", "Roles", "Dependencies", "Acceptance criteria", "Governance"];

export function DeliveryRoute() {
    const [active, setActive] = useState(0);
    const ref = useRef(null);
    const inView = useInView(ref, { once: true, amount: 0.4 });
    const reduce = useReducedMotion();
    const drawn = inView || reduce;
    const current = STOPS[active];

    return (
        <section className={`w-full bg-white ${pad} py-16 sm:py-20`}>
            <div className="flex flex-col gap-10 sm:gap-14">
                <div className="flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between lg:gap-16">
                    <h2 className="text-2xl font-semibold leading-tight text-[#2E3033] sm:text-[28px]">
                        How an SAP BTP <span className="text-[#2D8EC5]">engagement runs</span>
                    </h2>
                    <p className="max-w-[560px] text-base font-light leading-[1.5] text-[#55595E] sm:text-lg">
                        A structured route from business challenge to business change: discovery, roadmap, architecture,
                        implementation, testing, cutover, adoption and support.
                    </p>
                </div>

                {/* Desktop route */}
                <div ref={ref} className="hidden flex-col gap-10 lg:flex">
                    <div className="relative">
                        {/* Phase labels over their stretch of the route */}
                        <div className="grid grid-cols-8 pb-5">
                            {PHASES.map((phase) => (
                                <div key={phase.name} style={{ gridColumn: `span ${phase.stops.length}` }} className="flex items-center gap-3 pr-6">
                                    <span className="text-sm font-medium text-[#1C5F85]">{phase.name}</span>
                                    <span aria-hidden className="h-px flex-1 bg-[#D3DAE2]" />
                                </div>
                            ))}
                        </div>

                        {/* The route: grey track, blue line drawing in, blue up to the selected stop */}
                        <div className="relative h-4">
                            <span aria-hidden className="absolute left-[6.25%] right-[6.25%] top-1/2 h-[2px] -translate-y-1/2 bg-[#E2E7EC]" />
                            <motion.span
                                aria-hidden
                                className="absolute left-[6.25%] top-1/2 h-[2px] -translate-y-1/2 origin-left bg-[#C9DFEE]"
                                style={{ width: "87.5%" }}
                                initial={false}
                                animate={{ scaleX: drawn ? 1 : 0 }}
                                transition={{ duration: reduce ? 0 : 1.4, ease }}
                            />
                            <span
                                aria-hidden
                                className="absolute left-[6.25%] top-1/2 h-[2px] -translate-y-1/2 bg-[#2D8EC5] transition-[width] duration-500 ease-out"
                                style={{ width: `${(active / (STOPS.length - 1)) * 87.5}%` }}
                            />
                            <ol className="absolute inset-0 grid grid-cols-8">
                                {STOPS.map((stop, i) => {
                                    const reached = i <= active;
                                    return (
                                        <li key={stop.name} className="flex justify-center">
                                            <motion.button
                                                type="button"
                                                onMouseEnter={() => setActive(i)}
                                                onFocus={() => setActive(i)}
                                                onClick={() => setActive(i)}
                                                aria-pressed={i === active}
                                                aria-label={stop.name}
                                                initial={false}
                                                animate={{ scale: drawn ? 1 : 0 }}
                                                transition={{ duration: 0.4, ease, delay: drawn && !reduce ? 0.2 + i * 0.12 : 0 }}
                                                className={`relative grid size-4 place-items-center rounded-full border-2 bg-white transition-colors duration-300 ${reached ? "border-[#2D8EC5]" : "border-[#C9CFD6]"}`}
                                            >
                                                {i === active && <span className="absolute -inset-2 rounded-full border border-[#2D8EC5]/40" />}
                                                {reached && <span className="size-1.5 rounded-full bg-[#2D8EC5]" />}
                                            </motion.button>
                                        </li>
                                    );
                                })}
                            </ol>
                        </div>

                        {/* Stop names */}
                        <div className="grid grid-cols-8 pt-4">
                            {STOPS.map((stop, i) => (
                                <button
                                    key={stop.name}
                                    type="button"
                                    tabIndex={-1}
                                    onMouseEnter={() => setActive(i)}
                                    onClick={() => setActive(i)}
                                    className={`px-1 text-center text-base transition-colors duration-300 ${i === active ? "font-medium text-[#0061AF]" : i < active ? "text-[#2E3033]" : "text-[#8A9099] hover:text-[#2E3033]"}`}
                                >
                                    {stop.name}
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* What happens at the selected stop */}
                    <div className="grid grid-cols-12 items-start gap-16">
                        <motion.div
                            key={current.name}
                            initial={{ opacity: 0, y: 8 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.4, ease }}
                            className="col-span-7 flex flex-col gap-2"
                        >
                            <p className="text-sm text-[#55595E]">
                                {current.phase}, stop {active + 1} of {STOPS.length}
                            </p>
                            <h3 className="text-2xl font-semibold text-[#2E3033]">{current.name}</h3>
                            <p className="max-w-[560px] text-lg font-light leading-[1.6] text-[#55595E]">{current.text}</p>
                        </motion.div>
                        <AgreedCard className="col-span-5" />
                    </div>
                </div>

                {/* Phones and tablets: the route runs down the page */}
                <div className="flex flex-col gap-10 lg:hidden">
                    <ol className="relative flex flex-col">
                        <span aria-hidden className="absolute bottom-3 left-[7px] top-3 w-[2px] bg-[#C9DFEE]" />
                        {PHASES.map((phase) => (
                            <li key={phase.name} className="flex flex-col">
                                <p className="relative pb-3 pl-9 text-sm font-medium text-[#1C5F85]">{phase.name}</p>
                                <ol className="flex flex-col">
                                    {phase.stops.map((stop) => (
                                        <li key={stop.name} className="relative flex flex-col gap-1 pb-6 pl-9">
                                            <span aria-hidden className="absolute left-0 top-1 grid size-4 place-items-center rounded-full border-2 border-[#2D8EC5] bg-white">
                                                <span className="size-1.5 rounded-full bg-[#2D8EC5]" />
                                            </span>
                                            <h3 className="text-lg font-medium text-[#2E3033]">{stop.name}</h3>
                                            <p className="text-base font-light leading-[1.5] text-[#55595E]">{stop.text}</p>
                                        </li>
                                    ))}
                                </ol>
                            </li>
                        ))}
                    </ol>
                    <AgreedCard />
                </div>
            </div>
        </section>
    );
}

// "Agreed before any build starts": the six things the playbook says are
// established before delivery.
function AgreedCard({ className = "" }) {
    return (
        <div className={`rounded-ui-lg border border-[#D3DAE2] bg-[#F8FAFC] p-6 sm:p-7 ${className}`}>
            <p className="text-lg font-medium text-[#2E3033]">Agreed before any build starts</p>
            <ul className="mt-4 grid grid-cols-1 gap-x-6 gap-y-3 sm:grid-cols-2">
                {AGREED.map((item) => (
                    <li key={item} className="flex items-center gap-3 text-base text-[#2E3033]">
                        <span className="grid size-6 shrink-0 place-items-center rounded-full bg-[#ECF2F9] text-[#1C5F85]">
                            <Check strokeWidth={2.25} className="size-3.5" />
                        </span>
                        {item}
                    </li>
                ))}
            </ul>
        </div>
    );
}
