"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { m as motion } from "framer-motion";
import useAutoScroll from "@/lib/useAutoScroll";
import carryForwardIcon from "@/assets/Services/SapAms/icons/carry-forward.svg";
import coeTeamIcon from "@/assets/Services/SapAms/icons/coe-team.svg";
import frameworkIcon from "@/assets/Services/SapAms/icons/framework.svg";
import surveyIcon from "@/assets/Services/SapAms/icons/survey.svg";
import knownIssuesIcon from "@/assets/Services/SapAms/icons/known-issues.svg";
import knowledgeTransferIcon from "@/assets/Services/SapAms/icons/knowledge-transfer.svg";
import oneTeamIcon from "@/assets/Services/SapAms/icons/one-team.svg";
import dataIntegrityIcon from "@/assets/Services/SapAms/icons/data-integrity.svg";

// Quality & Assurance is the ninth feature on the old page; it gets its own
// quote band (AmsQualityPrinciple) right after this track instead of a card.
const CARDS = [
    {
        title: "Accumulate & Carry",
        desc: "Carry forward unused support hours month on month.",
        icon: carryForwardIcon,
    },
    {
        title: "Engaged With Our CoE Team",
        desc: "Collaborate with our Center of Excellence on the latest SAP innovations.",
        icon: coeTeamIcon,
    },
    {
        title: "Framework",
        desc: "Frameworks are vital for SAP application design, and we prioritize SLA compliance.",
        icon: frameworkIcon,
    },
    {
        title: "Customer Satisfaction Survey",
        desc: "A survey for every ticket to maintain consistency and improve our services.",
        icon: surveyIcon,
    },
    {
        title: "Known Issue Repository",
        desc: "Quick turnaround delivered using knowledge base articles.",
        icon: knownIssuesIcon,
    },
    {
        title: "Bringing Up to Speed",
        desc: "Knowledge transfer (KT) sessions improve consultant understanding for better customer service.",
        icon: knowledgeTransferIcon,
    },
    {
        title: "Being One Team",
        desc: "Daily updates ensure transparency and support in customer communications.",
        icon: oneTeamIcon,
    },
    {
        title: "Data Integrity",
        desc: "We conduct initial and periodic checks on customer data to uphold high standards of integrity.",
        icon: dataIntegrityIcon,
    },
];

function ArrowIcon({ direction }) {
    return (
        <svg
            viewBox="0 0 46 46"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className={`size-full ${direction === "left" ? "-rotate-90" : "rotate-90"}`}
        >
            <path
                d="M22.7459 37.9097V7.58181M11.373 18.9548L22.7459 7.58181L34.1189 18.9548"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
            />
        </svg>
    );
}

export default function AmsKeyFeatures() {
    const trackRef = useRef(null);
    const pauseAutoScroll = useAutoScroll(trackRef);
    const [canScrollLeft, setCanScrollLeft] = useState(false);
    const [canScrollRight, setCanScrollRight] = useState(true);
    // Share of the card row seen so far (visible width included); drives the
    // progress bar so visitors know how many cards are left.
    const [progress, setProgress] = useState(0);

    const updateScrollState = () => {
        const el = trackRef.current;
        if (!el) return;
        setCanScrollLeft(el.scrollLeft > 4);
        setCanScrollRight(el.scrollLeft < el.scrollWidth - el.clientWidth - 4);
        setProgress(el.scrollWidth ? Math.min(1, (el.scrollLeft + el.clientWidth) / el.scrollWidth) : 0);
    };

    useEffect(() => {
        updateScrollState();
        const onResize = () => updateScrollState();
        window.addEventListener("resize", onResize);
        return () => window.removeEventListener("resize", onResize);
    }, []);

    const scrollByCard = (dir) => {
        const el = trackRef.current;
        if (!el) return;
        const card = el.querySelector("[data-card]");
        const amount = card ? card.offsetWidth + 32 : 335;
        el.scrollBy({ left: dir * amount, behavior: "smooth" });
    };

    return (
        <section className="w-full bg-[#f3f6f9] py-10 sm:py-16 px-8 sm:px-[64px]">
            <div className="flex flex-col lg:flex-row lg:items-start gap-8 sm:gap-10 lg:gap-[80px] max-w-[1637px] mx-auto">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ duration: 0.6, ease: "easeOut" }}
                    className="flex flex-col gap-2 w-full lg:w-[340px] shrink-0 lg:pt-8"
                >
                    <h2 className="text-[#2E3033] text-2xl sm:text-[28px] font-medium">Key <span className="text-[#2D8EC5]">SAP AMS</span> Features at Ascendus</h2>
                    <p className="text-[#55595E] text-base sm:text-xl font-normal">
                        The working practices built into every Ascendus application management engagement.
                    </p>
                </motion.div>

                <div className="flex flex-col gap-6 w-full min-w-0">
                    {/* whileInView lives on the track, not per-card: cards scrolled out of
                        view inside the overflow container still count as laid out, so a
                        per-card trigger would re-animate them mid-scroll. */}
                    <motion.div
                        ref={trackRef}
                        onScroll={updateScrollState}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, amount: 0.2 }}
                        variants={{ visible: { transition: { staggerChildren: 0.08 } } }}
                        // overflow-y-hidden keeps the horizontal axis as the only one that
                        // scrolls, so a touch drag cannot nudge the cards vertically.
                        className="flex gap-8 overflow-x-auto overflow-y-hidden overscroll-x-contain scroll-smooth snap-x snap-mandatory [scrollbar-width:none] [&::-webkit-scrollbar]:hidden pb-2"
                    >
                        {CARDS.map((card) => (
                            <motion.div
                                key={card.title}
                                data-card
                                variants={{ hidden: { opacity: 0, y: 24 }, visible: { opacity: 1, y: 0 } }}
                                transition={{ duration: 0.5, ease: "easeOut" }}
                                // Height is a floor, not a fixed size, so the longer descriptions
                                // never spill; the flex row stretches every card to the tallest.
                                className="snap-start shrink-0 w-[260px] sm:w-[335px] min-h-[280px] sm:min-h-[340px] bg-white border border-black/[0.35] shadow-[0px_2px_4px_0px_rgba(0,0,0,0.25)] flex flex-col items-center text-center px-6 sm:px-7 py-7 sm:py-8 rounded-ui-md"
                            >
                                <Image src={card.icon} alt="" width={40} height={40} className="mb-5 size-8 sm:size-10 object-contain" />
                                <h3 className="font-switzer text-[#2E3033] text-xl sm:text-2xl font-medium">{card.title}</h3>
                                <p className="text-[#55595E] text-base sm:text-lg font-normal mt-5">{card.desc}</p>
                            </motion.div>
                        ))}
                    </motion.div>

                    <div className="flex items-center justify-between gap-6">
                        {/* Progress bar fills the row up to the arrows, at every width. */}
                        <div
                            role="progressbar"
                            aria-label="Cards viewed"
                            aria-valuemin={0}
                            aria-valuemax={100}
                            aria-valuenow={Math.round(progress * 100)}
                            className="flex-1 h-1.5 bg-[#1C5F85]/15 overflow-hidden"
                        >
                            <div
                                className="h-full bg-[#1C5F85]"
                                style={{ width: `${progress * 100}%` }}
                            />
                        </div>
                        <div className="flex items-center gap-6">
                        <button
                            type="button"
                            aria-label="Previous"
                            onClick={() => { pauseAutoScroll(); scrollByCard(-1); }}
                            disabled={!canScrollLeft}
                            className={`flex items-center justify-center size-9 sm:size-[46px] transition-[color,transform] disabled:cursor-not-allowed ${canScrollLeft ? "text-black hover:scale-110" : "text-[#c7c7c7]"
                                }`}
                        >
                            <ArrowIcon direction="left" />
                        </button>
                        <button
                            type="button"
                            aria-label="Next"
                            onClick={() => { pauseAutoScroll(); scrollByCard(1); }}
                            disabled={!canScrollRight}
                            className={`flex items-center justify-center size-9 sm:size-[46px] transition-[color,transform] disabled:cursor-not-allowed ${canScrollRight ? "text-black hover:scale-110" : "text-[#c7c7c7]"
                                }`}
                        >
                            <ArrowIcon direction="right" />
                        </button>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
