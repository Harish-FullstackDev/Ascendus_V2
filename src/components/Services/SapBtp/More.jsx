"use client";

import { useRef } from "react";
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
                            Legacy Integration Is Slowing <span className="text-[#2D8EC5]">Transformation Across the Region</span>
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

// Playbook section 9 (Delivery Approach) applied to a BTP engagement, laid
// out like a project plan: one panel, three phase columns side by side, each
// with its own heading and its numbered stops. The six things agreed before
// any build starts sit along the panel's foot.
const PHASES = [
    {
        name: "Plan",
        line: "Decide what to build, and where it belongs.",
        tone: "bg-white",
        stops: [
            { name: "Discovery", text: "Business objectives, the current landscape and the process problems worth solving." },
            { name: "Roadmap", text: "Which use cases go first, what they depend on and how success will be judged." },
            { name: "Architecture", text: "Where each extension, integration or workflow sits, and what stays in the core." },
        ],
    },
    {
        name: "Build",
        line: "Make it, prove it, and move it into production.",
        tone: "bg-[#F8FAFC]",
        stops: [
            { name: "Implementation", text: "Building against agreed milestones and acceptance criteria." },
            { name: "Testing", text: "Functional, integration and user testing before anything reaches production." },
            { name: "Cutover", text: "A planned move into production, with the fallback agreed in advance." },
        ],
    },
    {
        name: "Run",
        line: "Make it stick, and keep it working.",
        tone: "bg-[#F3F6F9]",
        stops: [
            { name: "Adoption", text: "Users trained on the new way of working, with guidance for each role." },
            { name: "Support", text: "Support after go-live, so the extension keeps working as SAP changes." },
        ],
    },
];
const AGREED = ["Objectives", "Scope", "Roles", "Dependencies", "Acceptance criteria", "Governance"];

export function DeliveryRoute() {
    let number = 0;

    return (
        <section className={`w-full bg-white ${pad} py-16 sm:py-20`}>
            <div className="flex flex-col gap-10 sm:gap-14">
                <div className="flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between lg:gap-16">
                    <h2 className="text-2xl font-semibold leading-tight text-[#2E3033] sm:text-[28px]">
                        How an SAP BTP <span className="text-[#2D8EC5]">Engagement Runs</span>
                    </h2>
                    <p className="max-w-[560px] text-base font-light leading-[1.5] text-[#55595E] sm:text-lg">
                        A structured route from business challenge to business change, in three phases and eight steps.
                    </p>
                </div>

                <div className="overflow-hidden rounded-ui-lg border border-[#D3DAE2]">
                    <ol className="grid grid-cols-1 lg:grid-cols-[3fr_3fr_2fr]">
                        {PHASES.map((phase, phaseIndex) => (
                            <li
                                key={phase.name}
                                className={`flex flex-col ${phase.tone} ${phaseIndex > 0 ? "border-t border-[#D3DAE2] lg:border-l lg:border-t-0" : ""}`}
                            >
                                <div className="flex flex-col gap-1.5 px-6 pb-5 pt-7 sm:px-8 sm:pt-8">
                                    <h3 className="text-2xl font-semibold text-[#2E3033]">{phase.name}</h3>
                                    <p className="text-base font-light text-[#55595E]">{phase.line}</p>
                                </div>

                                <ol className="flex flex-col px-6 pb-4 sm:px-8 sm:pb-6">
                                    {phase.stops.map((stop) => {
                                        number += 1;
                                        return (
                                            <li key={stop.name} className="group grid grid-cols-[36px_1fr] gap-3 border-t border-[#E2E7EC] py-5">
                                                <span className="pt-0.5 text-base tabular-nums text-[#2D8EC5]">
                                                    {String(number).padStart(2, "0")}
                                                </span>
                                                <div className="flex flex-col gap-1">
                                                    <h4 className="text-lg font-medium text-[#2E3033] transition-colors duration-300 group-hover:text-[#0061AF]">
                                                        {stop.name}
                                                    </h4>
                                                    <p className="text-base font-light leading-[1.5] text-[#55595E]">{stop.text}</p>
                                                </div>
                                            </li>
                                        );
                                    })}
                                </ol>
                            </li>
                        ))}
                    </ol>

                    {/* Agreed before any build starts */}
                    <div className="flex flex-col gap-4 border-t border-[#D3DAE2] bg-white px-6 py-6 sm:px-8 lg:flex-row lg:items-center lg:gap-10">
                        <p className="shrink-0 text-lg font-medium text-[#2E3033]">Agreed before any build starts</p>
                        <ul className="grid grid-cols-2 gap-x-6 gap-y-3 sm:grid-cols-3 lg:flex lg:flex-1 lg:flex-wrap lg:justify-between">
                            {AGREED.map((item) => (
                                <li key={item} className="flex items-center gap-2.5 text-base text-[#2E3033]">
                                    <Check aria-hidden strokeWidth={2} className="size-4 shrink-0 text-[#1C5F85]" />
                                    {item}
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            </div>
        </section>
    );
}
