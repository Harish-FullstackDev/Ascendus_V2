"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { m as motion, AnimatePresence } from "framer-motion";
import assessmentImg from "@/assets/Services/MicrosoftAms/tier-functional.webp";
import useCasesImg from "@/assets/Services/MicrosoftRollout/outcomes.webp";
import accessImg from "@/assets/Services/MicrosoftAms/tier-technical.webp";
import adoptionImg from "@/assets/Services/MicrosoftAms/hero.webp";

const CAPABILITIES = [
    {
        title: "Microsoft 365 assessment",
        desc: "A clear view of how your environment is set up and used today, and what to change first.",
        points: ["Current usage and configuration", "How teams store and share files", "Gaps in governance and security settings"],
        image: assessmentImg,
        alt: "Colleagues reviewing findings together in a meeting room",
    },
    {
        title: "Teams and SharePoint use cases",
        desc: "Practical patterns for where work happens, matched to how each team operates.",
        points: ["Team and project workspaces", "Departmental and intranet sites", "Document libraries and structure"],
        image: useCasesImg,
        alt: "Small team discussing a project around a laptop",
    },
    {
        title: "Access considerations",
        desc: "Decisions on who can see, edit and share information, made before content spreads.",
        points: ["Permissions and group membership", "Guest and external sharing", "Handling of sensitive information"],
        image: accessImg,
        alt: "Professional reviewing information on a tablet",
    },
    {
        title: "Adoption planning",
        desc: "A plan that helps people move to new ways of working and keep using them.",
        points: ["Stakeholders and change champions", "Role-based guidance and training", "Tracking usage after launch"],
        image: adoptionImg,
        alt: "Person working on a tablet at a desk with documents",
    },
];

function Points({ points, dark = false }) {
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

// The dealt moment (pinned chapters): on desktop the section holds on screen
// while the page scrolls through it; the four capabilities open one at a time
// on the left and the photo on the right crossfades to each one. Clicking a
// title jumps straight to it. Phones and reduced motion get a plain list.
export default function M365Capabilities() {
    const track = useRef(null);
    const [active, setActive] = useState(0);
    const activeIndex = active;
    const setActiveIndex = setActive;
    const current = CAPABILITIES[active];

    useEffect(() => {
        let frame = 0;
        const update = () => {
            frame = 0;
            const node = track.current;
            if (!node) return;
            const rect = node.getBoundingClientRect();
            const travel = Math.max(1, rect.height - window.innerHeight);
            const progress = Math.min(0.999, Math.max(0, -rect.top / travel));
            setActive(Math.floor(progress * CAPABILITIES.length));
        };
        const onScroll = () => {
            if (!frame) frame = requestAnimationFrame(update);
        };
        update();
        window.addEventListener("scroll", onScroll, { passive: true });
        window.addEventListener("resize", onScroll);
        return () => {
            window.removeEventListener("scroll", onScroll);
            window.removeEventListener("resize", onScroll);
            cancelAnimationFrame(frame);
        };
    }, []);

    // Scroll the page to the point where chapter `index` is open.
    const jumpTo = (index) => {
        const node = track.current;
        if (!node) return;
        const travel = node.offsetHeight - window.innerHeight;
        const top = node.getBoundingClientRect().top + window.scrollY + (travel * (index + 0.5)) / CAPABILITIES.length;
        window.scrollTo({ top, behavior: "smooth" });
    };

    const heading = (
        <div className="flex flex-col gap-2">
            <h2 className="text-2xl font-medium text-[#2E3033] sm:text-[32px] leading-tight">
                What we <span className="text-[#2D8EC5]">deliver</span>
            </h2>
            <p className="text-base font-light leading-[1.5] text-[#55595E] sm:text-lg">
                Four capabilities that bring structure and control to your Microsoft 365 environment.
            </p>
        </div>
    );

    return (
        <section id="m365-capabilities" className="w-full scroll-mt-24 bg-white py-10 sm:py-16 flex flex-col gap-10 sm:gap-14">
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
                        <div className="relative aspect-[16/10] w-full overflow-hidden rounded-ui-lg bg-[#565656]">
                            <Image src={item.image} alt={item.alt} fill sizes="100vw" className="object-cover" />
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
                            key={current.title}
                            initial={{ opacity: 0, scale: 1.03 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0 }}
                            transition={{ duration: 0.6, ease: "easeOut" }}
                            className="absolute inset-0"
                        >
                            <Image src={current.image} alt={current.alt} fill sizes="62vw" className="object-cover" />
                        </motion.div>
                    </AnimatePresence>

                    <div className="absolute left-[18%] right-0 bottom-0 bg-white p-8 xl:p-10 min-h-[46%]">
                        <AnimatePresence mode="wait">
                            <motion.div
                                key={current.title}
                                initial={{ opacity: 0, y: 12 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -12 }}
                                transition={{ duration: 0.35, ease: "easeOut" }}
                                className="flex flex-col gap-4"
                            >
                                <p className="text-[#2D8EC5] text-base">{current.title}</p>
                                <p className="text-[#2E3033] text-lg xl:text-2xl font-normal leading-[1.4]">{current.desc}</p>
                                <Points points={current.points} />
                            </motion.div>
                        </AnimatePresence>
                    </div>
                </div>
            </div>
        </section>
    );
}
