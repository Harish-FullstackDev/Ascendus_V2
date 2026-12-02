"use client";

import { useEffect, useState } from "react";
import { m as motion } from "framer-motion";
import { LuBrainCircuit, LuChartColumn, LuCodeXml, LuPlug } from "react-icons/lu";

const CARDS = [
    {
        icon: LuCodeXml,
        title: "Build",
        desc: "Develop and extend business applications in the cloud with development tools and industry-standard languages and frameworks.",
    },
    {
        icon: LuPlug,
        title: "Integrate",
        desc: "Connect applications, data, and processes across SAP and non-SAP systems, in the cloud and on premises.",
    },
    {
        icon: LuChartColumn,
        title: "Data & Analytics",
        desc: "Turn enterprise data into insight, uncovering patterns and trends that drive informed decisions.",
    },
    {
        icon: LuBrainCircuit,
        title: "Artificial Intelligence",
        desc: "Infuse AI and intelligent technologies into everyday processes to optimize operations and open new opportunities.",
    },
];

// Same card as Google Cloud Platform's services: navy (#00223D to #003056), the
// area's Lucide icon (same set as the rest of the site) centred just below the
// title in a fine line. When a card opens, a soft deep-blue lift rises from the
// foot and the icon redraws itself stroke by stroke and brightens; the
// description row takes room from the icon's row, so they never collide.
// Remounting the icon on open (keyed) restarts the draw every time.
const DRAW_KEYFRAMES = "@keyframes btp-draw { to { stroke-dashoffset: 0; } }";

function CardBackground({ isActive }) {
    return (
        <div aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(to_top_right,#00223D,#003056)]">
            <div
                className={`absolute inset-0 bg-[linear-gradient(to_top,rgba(28,95,133,0.45),rgba(28,95,133,0)_70%)] transition-opacity duration-700 ease-out ${isActive ? "opacity-100" : "opacity-0"
                    }`}
            />
        </div>
    );
}

function CardIcon({ card, isActive, className = "" }) {
    return (
        <card.icon
            aria-hidden="true"
            key={isActive ? "drawing" : "resting"}
            strokeWidth={0.75}
            className={`transition-colors duration-700 ${className} ${isActive
                ? "text-white/55 [&_*]:[stroke-dasharray:100] [&_*]:[stroke-dashoffset:100] [&_*]:animate-[btp-draw_1.8s_cubic-bezier(0.65,0,0.35,1)_forwards]"
                : "text-white/20"
                }`}
        />
    );
}

export default function BtpAreas() {
    // Cycles the revealed card every few seconds, pausing whenever the grid is
    // hovered or focused so manual interaction always takes over.
    const [active, setActive] = useState(0);
    const [isPaused, setIsPaused] = useState(false);

    useEffect(() => {
        if (isPaused) return;
        const id = setInterval(() => {
            setActive((prev) => (prev + 1) % CARDS.length);
        }, 3000);
        return () => clearInterval(id);
    }, [isPaused]);

    return (
        <section className="w-full py-10 px-8 sm:p-16">
            <style>{DRAW_KEYFRAMES}</style>
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.6, ease: "easeOut" }}
                className="flex flex-col items-start sm:items-center gap-2 max-w-[767px] mx-auto text-left sm:text-center self-start sm:self-auto mb-10 sm:mb-[50px]"
            >
                <h2 className="text-[#2E3033] text-2xl sm:text-[28px] font-medium">One Platform, <span className="text-[#5189C5]">Core Capability</span> Areas</h2>
                <p className="text-[#55595E] text-base sm:text-lg font-normal">
                    Development, integration, data, and AI brought together on a single foundation.
                </p>
            </motion.div>

            {/* Mobile: static stacked cards, description always visible */}
            <div className="flex sm:hidden flex-col gap-4">
                {CARDS.map((card, index) => (
                    <motion.div
                        key={card.title}
                        initial={{ opacity: 0, y: 24 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.3 }}
                        transition={{ duration: 0.5, delay: index * 0.08 }}
                        className="relative w-full min-h-[220px] overflow-hidden rounded-ui-md"
                    >
                        <CardBackground isActive />
                        <div className="relative flex flex-col justify-start gap-2 px-4 pt-5 pb-6">
                            <CardIcon card={card} isActive={false} className="self-start size-14 mb-2" />
                            <h3 className="font-switzer text-white text-xl font-medium">{card.title}</h3>
                            <p className="text-white/85 text-sm font-normal max-w-[280px] text-pretty">{card.desc}</p>
                        </div>
                    </motion.div>
                ))}
            </div>

            {/* Desktop: hover-reveal grid, title at the top and description revealed at the
                bottom; auto-cycles and pauses on real hover/focus. */}
            <div
                className="hidden sm:grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-[43px] w-full"
                onMouseLeave={() => setIsPaused(false)}
            >
                {CARDS.map((card, index) => {
                    const isActive = active === index;
                    return (
                        <motion.div
                            key={card.title}
                            initial={{ opacity: 0, y: 24 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, amount: 0.3 }}
                            transition={{ duration: 0.5, ease: "easeOut", delay: index * 0.08 }}
                            onMouseEnter={() => {
                                setIsPaused(true);
                                setActive(index);
                            }}
                            onFocus={() => {
                                setIsPaused(true);
                                setActive(index);
                            }}
                            tabIndex={0}
                            className="relative aspect-[258/335] overflow-hidden outline-none rounded-ui-md"
                        >
                            <CardBackground isActive={isActive} />
                            <div className="absolute inset-0 flex flex-col px-6 pt-8 pb-6 text-left">
                                <h3 className="font-switzer text-white text-xl sm:text-2xl font-medium">{card.title}</h3>
                                <div className="flex-1 min-h-0 flex justify-center items-start pt-5">
                                    <CardIcon card={card} isActive={isActive} className="h-full max-h-[9rem] w-auto" />
                                </div>
                                <div
                                    className={`grid transition-[grid-template-rows] duration-500 ease-out ${isActive ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
                                >
                                    <div className="overflow-hidden">
                                        <p className="text-white/85 text-base lg:text-lg font-normal leading-relaxed pt-4 text-pretty">{card.desc}</p>
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    );
                })}
            </div>
        </section>
    );
}
