"use client";

import Image from "next/image";
import { m as motion } from "framer-motion";
import overviewPhoto from "@/assets/Services/SapRollout/overview.webp";
import { INTRO_TAGS_CLASS, INTRO_TAG_CLASS } from "@/components/CommonComponents/introTags";

const CREDENTIALS = ["SAP Rollout", "Comprehensive Deployment Plan", "Guided Implementation Assistance"];

const BOXES = [
    {
        title: "Deploy and Enhance Efficiency",
        desc: "SAP Rollout ensures unified system deployment across locations, optimizing processes, enhancing decision-making, and fostering customer satisfaction, achieving operational efficiency and competitive advantage.",
    },
    {
        title: "Why SAP Rollout?",
        desc: "SAP Rollout is essential for making systematic improvements and extending the use of SAP software across different branches or divisions. It enables informing clients, consistent implementation, customized settings, and compatibility with existing systems. Through effective standardization that provides a single version of the truth, and by training users, SAP Rollout increases productivity and optimizes business processes, promoting scalability and identical performance across regions to unlock SAP’s potential.",
    },
];

export default function RolloutOverview() {
    return (
        <section className="w-full py-10 sm:py-16 px-8 sm:px-[64px] bg-[#f3f6f9]">
            {/* Two columns fill the padded width via proportional flex-grow (≈654:475)
                instead of fixed px, so they scale together on any desktop width. */}
            <div className="flex flex-col lg:flex-row lg:items-stretch gap-10 lg:gap-8 w-full">
                <div className="flex flex-col gap-10 lg:gap-12 w-full lg:flex-[654_1_0%]">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.3 }}
                        transition={{ duration: 0.6, ease: "easeOut" }}
                        className="flex flex-col gap-4"
                    >
                        <div className="flex flex-col gap-2">
                            <h2 className="text-[#2E3033] text-2xl sm:text-[28px] font-medium">Why Conduct an <span className="text-[#5189C5]">SAP Rollout?</span></h2>
                            <p className="text-[#55595E] text-base sm:text-lg font-normal">
                                Extending one proven SAP system to every branch, division and region.
                            </p>
                        </div>
                        <ul className={`${INTRO_TAGS_CLASS}`}>
                            {CREDENTIALS.map((item) => (
                                <li key={item} className={INTRO_TAG_CLASS}>
                                    {item}
                                </li>
                            ))}
                        </ul>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, x: -24 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, amount: 0.2 }}
                        transition={{ duration: 0.6, ease: "easeOut" }}
                        // From md, both boxes (2:3 widths) share one title row and one
                        // description row (subgrid), so a title that wraps to two lines
                        // pushes both descriptions down together and they stay aligned.
                        className="flex flex-col gap-8 md:grid md:grid-cols-[2fr_3fr] md:grid-rows-[auto_1fr] w-full lg:flex-1"
                    >
                        {BOXES.map((box) => (
                            <div
                                key={box.title}
                                className="bg-white w-full flex flex-col items-start gap-6 lg:gap-10 px-6 py-8 md:grid md:row-span-2 md:grid-rows-subgrid rounded-ui-md"
                            >
                                <h3 className="font-switzer text-[#2E3033] text-xl font-medium">{box.title}</h3>
                                <p className="text-[#55595E] text-base sm:text-lg font-normal">{box.desc}</p>
                            </div>
                        ))}
                    </motion.div>
                </div>

                <motion.div
                    initial={{ opacity: 0, x: 24 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ duration: 0.6, ease: "easeOut", delay: 0.1 }}
                    className="relative w-full h-[300px] sm:h-[420px] lg:h-auto lg:flex-[475_1_0%] overflow-hidden rounded-ui-lg"
                >
                    <Image src={overviewPhoto} alt="Hand pointing to locations pinned across a world map" fill className="object-cover" />
                </motion.div>
            </div>
        </section>
    );
}
