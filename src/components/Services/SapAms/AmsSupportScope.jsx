"use client";

import { m as motion } from "framer-motion";

const CARDS = [
    {
        title: "Functional Support",
        desc: "Day-to-day support for SAP modules such as FI/CO, MM, SD and PP, from user queries to configuration fixes.",
    },
    {
        title: "Technical & Development",
        desc: "ABAP corrections, interfaces, workflows, forms and Fiori apps maintained as your landscape changes.",
    },
    {
        title: "SAP Basis & Administration",
        desc: "System monitoring, transports, user administration, patches and performance tuning across environments.",
    },
    {
        title: "Enhancements & Change Requests",
        desc: "Small improvements and change requests delivered within the same SLA-governed support model.",
    },
];

export default function AmsSupportScope() {
    return (
        <section className="w-full pt-10 sm:pt-16 pb-0 px-8 sm:px-0 flex flex-col items-center gap-10 sm:gap-16">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.6, ease: "easeOut" }}
                className="flex flex-col items-start sm:items-center gap-2 w-full sm:w-auto max-w-[767px] text-left sm:text-center sm:px-[64px] self-start sm:self-auto"
            >
                <h2 className="text-[#2E3033] text-2xl sm:text-[28px] font-medium">What Our <span className="text-[#5189C5]">SAP AMS</span> Covers</h2>
                <p className="text-[#55595E] text-base sm:text-lg font-normal">
                    One support agreement spanning the functional, technical and system layers of your SAP landscape.
                </p>
            </motion.div>

            {/* Mobile / tablet layout */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:hidden gap-8 w-full sm:px-[64px]">
                {CARDS.map((card, index) => (
                    <motion.div
                        key={card.title}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.3 }}
                        transition={{ duration: 0.4, delay: index * 0.06 }}
                        className="border border-[#a5a5a5] bg-[#f5f6f6] flex flex-col gap-4 px-6 py-8 rounded-ui-md"
                    >
                        <h3 className="font-switzer text-[#2E3033] text-lg font-medium">{card.title}</h3>
                        <p className="text-[#55595E] text-base font-normal">{card.desc}</p>
                    </motion.div>
                ))}
            </div>

            {/* Desktop layout: white title boxes floating on a full-bleed grey band that holds
                the descriptions. The band starts at the vertical middle of the title boxes,
                so it is tied to their fixed min-height rather than a magic offset. */}
            <div className="hidden lg:block relative w-full">
                <div className="absolute inset-x-0 top-[60px] bottom-0 bg-[#f3f6f9]" />

                <div className="relative z-10 px-[64px] grid grid-cols-4 gap-x-8">
                    {CARDS.map((card, index) => (
                        <motion.div
                            key={card.title}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, amount: 0.3 }}
                            transition={{ duration: 0.4, delay: index * 0.06 }}
                            className="flex flex-col"
                        >
                            <div className="bg-white border border-[#a5a5a5] h-[120px] flex items-center justify-center text-center px-8 rounded-ui-md">
                                <h3 className="font-switzer text-[#2E3033] text-xl font-medium leading-tight">{card.title}</h3>
                            </div>
                            <p className="text-[#55595E] text-center text-lg font-normal px-4 pt-6 pb-10">{card.desc}</p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
