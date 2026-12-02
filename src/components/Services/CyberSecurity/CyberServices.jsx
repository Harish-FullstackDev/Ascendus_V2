"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { m as motion } from "framer-motion";
import useAutoScroll from "@/lib/useAutoScroll";
import threatPhoto from "@/assets/Services/CyberSecurity/service-threat-detection.webp";
import networkPhoto from "@/assets/Services/CyberSecurity/service-network.webp";
import endpointPhoto from "@/assets/Services/CyberSecurity/service-endpoint.webp";
import iamPhoto from "@/assets/Services/CyberSecurity/service-iam.webp";
import dataPhoto from "@/assets/Services/CyberSecurity/service-data-protection.webp";
import incidentPhoto from "@/assets/Services/CyberSecurity/service-incident-response.webp";

const CARDS = [
    {
        title: "Threat Detection and Response",
        desc: "Monitor systems in real-time to identify and neutralize threats before they escalate.",
        image: endpointPhoto,
    },
    {
        title: "Network Security",
        desc: "Implement firewalls, intrusion detection systems, and secure network architectures to protect against unauthorized access.",
        image: networkPhoto,
    },
    {
        title: "Endpoint Protection",
        desc: "Secure devices such as laptops, desktops, and mobile devices with advanced malware protection and encryption.",
        image: threatPhoto,
    },
    {
        title: "Identity and Access Management (IAM)",
        desc: "Control user access with multi-factor authentication (MFA) and role-based access controls to protect sensitive data.",
        image: iamPhoto,
    },
    {
        title: "Data Protection and Encryption",
        desc: "Ensure sensitive data is encrypted both in transit and at rest to prevent unauthorized access.",
        image: dataPhoto,
    },
    {
        title: "Incident Response and Recovery",
        desc: "Develop a robust incident response plan to minimize downtime and recover quickly from cyberattacks.",
        image: incidentPhoto,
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

export default function CyberServices() {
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
        const amount = card ? card.offsetWidth + 20 : 335;
        el.scrollBy({ left: dir * amount, behavior: "smooth" });
    };

    return (
        <section className="w-full py-10 sm:py-16 px-8 sm:px-[64px]">
            <div className="flex flex-col lg:flex-row lg:items-start gap-8 sm:gap-10 lg:gap-[80px] max-w-[1637px] mx-auto">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ duration: 0.6, ease: "easeOut" }}
                    className="flex flex-col gap-2 w-full lg:w-[340px] shrink-0 lg:pt-8"
                >
                    <h2 className="text-[#2E3033] text-2xl sm:text-[28px] font-medium">Top Cybersecurity Services Keeping Ascendus's <span className="text-[#5189C5]">Data Safe</span></h2>
                    <p className="text-[#55595E] text-xl font-normal">
                        Layered protection across threats, networks, devices, identities, data, and recovery.
                    </p>
                </motion.div>

                <div className="flex flex-col gap-6 w-full min-w-0">
                    <motion.div
                        ref={trackRef}
                        onScroll={updateScrollState}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, amount: 0.2 }}
                        variants={{ visible: { transition: { staggerChildren: 0.08 } } }}
                        // overflow-y-hidden is load-bearing, not decoration: setting only
                        // overflow-x makes the other axis compute to `auto` instead of
                        // `visible`, so the track was also a vertical scroll container and a
                        // touch drag could nudge the cards a few px up or down. Pinning y to
                        // hidden leaves the horizontal axis as the only one that moves, and
                        // overscroll-x-contain keeps a swipe past either end from chaining out
                        // to whatever scrolls behind it.
                        className="flex gap-8 overflow-x-auto overflow-y-hidden overscroll-x-contain scroll-smooth snap-x snap-mandatory [scrollbar-width:none] [&::-webkit-scrollbar]:hidden pb-2"
                    >
                        {CARDS.map((card, index) => (
                            <motion.div
                                key={`${card.title}-${index}`}
                                data-card
                                variants={{ hidden: { opacity: 0, y: 24 }, visible: { opacity: 1, y: 0 } }}
                                transition={{ duration: 0.5, ease: "easeOut" }}
                                // Mobile height is a floor, not a fixed size: at 260px wide the
                                // longest description ("Availability Management") runs past a
                                // hard 280px and spilled out of the card. The track is a flex row
                                // with the default stretch alignment, so every card still matches
                                // the tallest one and the row stays even.
                                className="snap-start shrink-0 w-[260px] sm:w-[335px] bg-white border border-black/[0.35] shadow-[0px_2px_4px_0px_rgba(0,0,0,0.25)] flex flex-col rounded-ui-md overflow-hidden"
                            >
                                <div className="relative w-full aspect-[335/200] overflow-hidden rounded-ui-md">
                                    <Image src={card.image} alt="" fill sizes="(min-width: 640px) 335px, 260px" className="object-cover" />
                                </div>
                                <div className="flex flex-col gap-3 px-6 sm:px-7 py-6 sm:py-7">
                                    <h3 className="font-switzer text-[#2E3033] text-xl font-medium">{card.title}</h3>
                                    <p className="text-[#55595E] text-base sm:text-lg font-normal">{card.desc}</p>
                                </div>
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
                            className="flex-1 h-1.5 bg-[#005192]/15 overflow-hidden"
                        >
                            <div
                                className="h-full bg-[#005192]"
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




