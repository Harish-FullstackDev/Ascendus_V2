"use client";

import { m as motion } from "framer-motion";
import { LuMousePointerClick, LuPackageCheck, LuPencilRuler, LuSearch, LuTarget } from "react-icons/lu";

const STEPS = [
    {
        icon: LuSearch,
        title: "Discover",
        desc: "Understand business goals, users, and their pain points through research and stakeholder input.",
    },
    {
        icon: LuTarget,
        title: "Define",
        desc: "Turn findings into personas, user journeys, and clear priorities for the experience.",
    },
    {
        icon: LuPencilRuler,
        title: "Design",
        desc: "Move from wireframes to a visual design that reflects the brand and stays easy to use.",
    },
    {
        icon: LuMousePointerClick,
        title: "Prototype & Test",
        desc: "Build interactive prototypes and validate them with real users before development.",
    },
    {
        icon: LuPackageCheck,
        title: "Deliver & Refine",
        desc: "Hand over specs and assets to developers, then refine the experience based on usage and feedback.",
    },
];

export default function UiUxProcess() {
    return (
        <section className="w-full bg-white px-8 py-10 sm:px-[64px] sm:py-[64px] flex flex-col items-center gap-10 sm:gap-16">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.6, ease: "easeOut" }}
                className="flex flex-col items-start sm:items-center gap-2 max-w-[767px] text-left sm:text-center self-start sm:self-auto"
            >
                <p className="text-[#2d8ec5] text-base sm:text-lg font-normal">Our Design Process</p>
                <h2 className="text-[#2E3033] text-2xl sm:text-[28px] font-medium">From Insight to <span className="text-[#2D8EC5]">Interface</span></h2>
                <p className="text-[#55595E] text-base sm:text-lg font-normal">
                    A user-centred, iterative path that keeps real people at the heart of every decision.
                </p>
            </motion.div>

            {/* Below lg: vertical timeline with the rule running through the icons. */}
            {/* The rule is drawn per step, from each icon's centre to the next icon
                (across the 32px gap), and the last step has none, so it ends at the last icon. */}
            <ol className="relative flex lg:hidden w-full flex-col gap-8">
                {STEPS.map((step, index) => (
                    <motion.li
                        key={step.title}
                        initial={{ opacity: 0, y: 16 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.3 }}
                        transition={{ duration: 0.4, delay: index * 0.06 }}
                        className="relative flex gap-5"
                    >
                        {index < STEPS.length - 1 && (
                            <span className="absolute left-[22px] top-[22px] -bottom-8 w-px bg-[#d3d5d8]" aria-hidden />
                        )}
                        <span className="relative z-10 flex size-11 shrink-0 items-center justify-center bg-[#0A3A52] text-white rounded-ui-sm">
                            <step.icon aria-hidden="true" strokeWidth={1.5} className="size-5" />
                        </span>
                        <div className="flex flex-col gap-1 pt-2">
                            <h3 className="font-switzer text-[#2E3033] text-lg sm:text-xl font-medium">{step.title}</h3>
                            <p className="text-[#55595E] text-base sm:text-lg font-normal text-pretty">{step.desc}</p>
                        </div>
                    </motion.li>
                ))}
            </ol>

            {/* Desktop: five columns joined by a horizontal rule through the icons. */}
            <ol className="relative hidden lg:grid grid-cols-5 gap-8 w-full">
                <span className="absolute left-[10%] right-[10%] top-[32px] h-px bg-[#d3d5d8]" aria-hidden />
                {STEPS.map((step, index) => (
                    <motion.li
                        key={step.title}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.3 }}
                        transition={{ duration: 0.5, delay: index * 0.1 }}
                        className="group relative flex flex-col items-center gap-4 text-center"
                    >
                        {/* Navy square + white icon, as on the AI/ML, Azure, IoT and Cybersecurity pages. */}
                        <span className="relative z-10 flex size-16 items-center justify-center bg-[#0A3A52] text-white transition-transform duration-300 group-hover:-translate-y-1 group-hover:scale-105 rounded-ui-sm">
                            <step.icon aria-hidden="true" strokeWidth={1.5} className="size-8" />
                        </span>
                        <h3 className="font-switzer text-[#2E3033] text-xl font-medium">{step.title}</h3>
                        <p className="text-[#55595E] text-base font-normal text-balance">{step.desc}</p>
                    </motion.li>
                ))}
            </ol>
        </section>
    );
}
