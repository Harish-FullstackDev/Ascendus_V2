"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { m as motion, AnimatePresence, useReducedMotion } from "framer-motion";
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

const COUNT = CAPABILITIES.length;

// The dealt moment (pinned chapters): on desktop the section holds on screen
// while the page scrolls through it; the four capabilities open one at a time
// on the left (each title's rule fills as its chapter is read) and the photo on
// the right crossfades to each one. Clicking a title scrolls to its chapter.
// Phones get a plain list. Reduced motion keeps the layout without the pin:
// titles switch the chapter on click.
export default function M365Capabilities() {
    const track = useRef(null);
    const reduceMotion = useReducedMotion();
    // Scroll progress through the pinned track, 0 to COUNT (chapter index plus
    // how far through that chapter the reader is).
    const [progress, setProgress] = useState(0);
    const active = Math.min(COUNT - 1, Math.floor(progress));
    const current = CAPABILITIES[active];

    useEffect(() => {
        if (reduceMotion) return undefined;
        let frame = 0;
        const update = () => {
            frame = 0;
            const node = track.current;
            // offsetParent is null while the desktop block is hidden (phones).
            if (!node || !node.offsetParent) return;
            const rect = node.getBoundingClientRect();
            const travel = Math.max(1, rect.height - window.innerHeight);
            const ratio = Math.min(0.9999, Math.max(0, -rect.top / travel));
            // Round to 1/100 of a chapter so small scrolls don't re-render.
            setProgress(Math.round(ratio * COUNT * 100) / 100);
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
    }, [reduceMotion]);

    // Scroll the page to the point where chapter `index` is open, a little past
    // its start so the rule shows it has begun.
    const jumpTo = (index) => {
        if (reduceMotion) {
            setProgress(index);
            return;
        }
        const node = track.current;
        if (!node) return;
        const travel = node.offsetHeight - window.innerHeight;
        const top = node.getBoundingClientRect().top + window.scrollY + (travel * (index + 0.1)) / COUNT;
        window.scrollTo({ top, behavior: "smooth" });
    };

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

            {/* Desktop: the tall track gives the scroll distance; the inner
                block sticks to the viewport while the track passes. */}
            <div
                ref={track}
                className="hidden lg:block relative"
                style={reduceMotion ? undefined : { height: `${100 + COUNT * 70}vh` }}
            >
            <div className={`${reduceMotion ? "" : "sticky top-0 h-screen"} flex items-center`}>
            <div className="flex w-full pl-[64px] items-stretch">
                <div className="flex flex-col justify-between w-[38%] pr-10 shrink-0">
                    {CAPABILITIES.map((item, index) => {
                        const isActive = index === active;
                        // How much of this chapter has been read, 0 to 1.
                        const fill = reduceMotion
                            ? (isActive ? 1 : 0)
                            : Math.min(1, Math.max(0, progress - index));
                        return (
                            <button
                                key={item.title}
                                type="button"
                                onClick={() => jumpTo(index)}
                                aria-current={isActive ? "step" : undefined}
                                className="relative text-left w-full py-4 px-5"
                            >
                                <span aria-hidden className="absolute left-0 top-0 h-full w-[3px] bg-[#6c6c6c]/25" />
                                <span
                                    aria-hidden
                                    className="absolute left-0 top-0 h-full w-[3px] origin-top bg-[#2d8ec5]"
                                    style={{ transform: `scaleY(${fill})` }}
                                />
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

                <div className="relative w-[62%] aspect-[825/600] max-h-[calc(100vh-128px)] overflow-hidden rounded-l-ui-lg bg-[#1c5f85]">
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
            </div>
            </div>
        </section>
    );
}
