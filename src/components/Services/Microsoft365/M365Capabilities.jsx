"use client";

import { useState } from "react";
import Image from "next/image";
import { m as motion, AnimatePresence } from "framer-motion";
import assessmentImg from "@/assets/Services/MicrosoftAms/tier-functional.webp";
import useCasesImg from "@/assets/Services/MicrosoftRollout/outcomes.webp";
import accessImg from "@/assets/Services/MicrosoftAms/tier-technical.webp";
import adoptionImg from "@/assets/Services/MicrosoftAms/hero.webp";

const CAPABILITIES = [
    {
        title: "Microsoft 365 Assessment",
        desc: "A clear view of how your environment is set up and used today, and what to change first.",
        points: ["Current usage and configuration", "How teams store and share files", "Gaps in governance and security settings"],
        image: assessmentImg,
        alt: "Colleagues reviewing findings together in a meeting room",
    },
    {
        title: "Teams and SharePoint Use Cases",
        desc: "Practical patterns for where work happens, matched to how each team operates.",
        points: ["Team and project workspaces", "Departmental and intranet sites", "Document libraries and structure"],
        image: useCasesImg,
        alt: "Small team discussing a project around a laptop",
    },
    {
        title: "Access Considerations",
        desc: "Decisions on who can see, edit and share information, made before content spreads.",
        points: ["Permissions and group membership", "Guest and external sharing", "Handling of sensitive information"],
        image: accessImg,
        alt: "Professional reviewing information on a tablet",
    },
    {
        title: "Adoption Planning",
        desc: "A plan that helps people move to new ways of working and keep using them.",
        points: ["Stakeholders and change champions", "Role-based guidance and training", "Tracking usage after launch"],
        image: adoptionImg,
        alt: "Person working on a tablet at a desk with documents",
    },
];

function Points({ points }) {
    return (
        <ul className="flex flex-col gap-2">
            {points.map((point) => (
                <li key={point} className="flex items-start gap-3 text-[#55595E] text-base font-normal leading-[1.5]">
                    <span className="mt-[9px] h-[6px] w-[6px] shrink-0 bg-[#2D8EC5]" />
                    {point}
                </li>
            ))}
        </ul>
    );
}

// Desktop: tab list on the left (hover or click), photo panel on the right with
// a white detail card on its lower edge. Phones: a plain stacked list.
export default function M365Capabilities() {
    const [activeIndex, setActiveIndex] = useState(0);
    const active = CAPABILITIES[activeIndex];

    return (
        <section className="w-full bg-white py-10 sm:py-16 flex flex-col gap-10 sm:gap-14">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.6, ease: "easeOut" }}
                className="flex flex-col items-center gap-2 max-w-[820px] mx-auto text-center px-8 sm:px-[64px]"
            >
                <h2 className="text-[#2E3033] text-2xl sm:text-[28px] font-medium">
                    What We <span className="text-[#2D8EC5]">Deliver</span>
                </h2>
                <p className="text-[#55595E] text-base sm:text-lg font-normal leading-[1.4]">
                    Four capabilities that bring structure and control to your Microsoft 365 environment.
                </p>
            </motion.div>

            {/* Phones */}
            <div className="flex flex-col gap-10 px-8 lg:hidden">
                {CAPABILITIES.map((item) => (
                    <div key={item.title} className="flex flex-col gap-4">
                        <div className="relative w-full aspect-[16/10] overflow-hidden rounded-ui-lg bg-[#565656]">
                            <Image src={item.image} alt={item.alt} fill className="object-cover" />
                        </div>
                        <h3 className="text-[#2E3033] text-xl font-medium">{item.title}</h3>
                        <p className="text-[#55595E] text-base font-normal leading-[1.5]">{item.desc}</p>
                        <Points points={item.points} />
                    </div>
                ))}
            </div>

            {/* Desktop */}
            <div className="hidden lg:flex w-full pl-[64px] items-stretch">
                <div className="flex flex-col justify-between w-[38%] pr-10 shrink-0">
                    {CAPABILITIES.map((item, index) => {
                        const isActive = index === activeIndex;
                        return (
                            <button
                                key={item.title}
                                type="button"
                                onMouseEnter={() => setActiveIndex(index)}
                                onClick={() => setActiveIndex(index)}
                                aria-pressed={isActive}
                                className={`text-left w-full py-4 px-5 border-l-[3px] transition-colors ${isActive ? "border-[#2d8ec5]" : "border-[#6c6c6c]/40"}`}
                            >
                                <span className={`block text-sm mb-1 transition-colors ${isActive ? "text-[#2D8EC5]" : "text-[#6c6c6c]/60"}`}>
                                    0{index + 1}
                                </span>
                                <h3 className={`text-xl xl:text-2xl font-medium leading-[1.3] transition-colors ${isActive ? "text-[#10161d]" : "text-[#6c6c6c]/70"}`}>
                                    {item.title}
                                </h3>
                            </button>
                        );
                    })}
                </div>

                <div className="relative w-[62%] aspect-[825/600] overflow-hidden rounded-l-ui-lg bg-[#1c5f85]">
                    <AnimatePresence initial={false}>
                        <motion.div
                            key={active.title}
                            initial={{ opacity: 0, scale: 1.03 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0 }}
                            transition={{ duration: 0.6, ease: "easeOut" }}
                            className="absolute inset-0"
                        >
                            <Image src={active.image} alt={active.alt} fill sizes="62vw" className="object-cover" />
                        </motion.div>
                    </AnimatePresence>

                    <div className="absolute left-[18%] right-0 bottom-0 bg-white p-8 xl:p-10 min-h-[46%]">
                        <AnimatePresence mode="wait">
                            <motion.div
                                key={active.title}
                                initial={{ opacity: 0, y: 12 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -12 }}
                                transition={{ duration: 0.35, ease: "easeOut" }}
                                className="flex flex-col gap-4"
                            >
                                <p className="text-[#2D8EC5] text-base">{active.title}</p>
                                <p className="text-[#2E3033] text-lg xl:text-2xl font-normal leading-[1.4]">{active.desc}</p>
                                <Points points={active.points} />
                            </motion.div>
                        </AnimatePresence>
                    </div>
                </div>
            </div>
        </section>
    );
}
