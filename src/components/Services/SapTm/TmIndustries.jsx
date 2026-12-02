"use client";

import { m as motion } from "framer-motion";

const CARDS = [
    { title: "Professional Services", desc: "Consulting and advisory firms billing clients for recorded hours and expenses." },
    { title: "IT & Technology Services", desc: "Project teams tracking effort across implementations, support, and change requests." },
    { title: "Engineering & Construction", desc: "Projects where labor and material usage both drive cost and client billing." },
    { title: "Field Service & Maintenance", desc: "Technicians recording time and parts used on every service order." },
];

export default function TmIndustries() {
    return (
        <section className="w-full pt-0 pb-6 sm:pb-16 lg:pb-0 px-8 sm:px-0 flex flex-col items-center gap-10 sm:gap-16">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.6, ease: "easeOut" }}
                className="flex flex-col items-start sm:items-center gap-2 max-w-[767px] text-left sm:text-center self-start sm:self-auto sm:px-8"
            >
                <p className="text-[#5189C5] text-base sm:text-lg font-normal">Where T&amp;M fits best</p>
                <h2 className="text-[#2E3033] text-2xl sm:text-[28px] font-medium">Built for <span className="text-[#5189C5]">Project-Driven</span> Businesses</h2>
                <p className="text-[#55595E] text-base sm:text-lg font-normal">
                    Organizations whose revenue depends on accurately recording and billing time and materials.
                </p>
            </motion.div>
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
                        <h3 className="font-switzer text-[#2E3033] text-lg sm:text-xl font-medium">{card.title}</h3>
                        {/* text-pretty keeps the last line from ending on a single word. */}
                        <p className="text-[#55595E] text-base font-normal text-pretty">{card.desc}</p>
                    </motion.div>
                ))}
            </div>
            <div className="hidden lg:block relative w-full lg:min-h-[303px]">
                <div className="absolute inset-x-0 top-[99px] bottom-0 bg-[#f3f6f9]" />

                <div className="relative z-10 max-w-full mx-auto px-6 sm:px-[64px] grid grid-cols-4 gap-x-6 lg:gap-x-8">
                    {CARDS.map((card, index) => (
                        <motion.div
                            key={card.title}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, amount: 0.3 }}
                            transition={{ duration: 0.4, delay: index * 0.06 }}
                            className="flex flex-col"
                        >
                            <div className="bg-white border border-[#a5a5a5] min-h-[121px] flex items-center justify-center text-center px-8 rounded-ui-md">
                                <h3 className="font-switzer text-[#2E3033] text-xl  font-medium leading-tight">{card.title}</h3>
                            </div>
                            {/* Centred, so text-balance evens the lines and no description ends
                                on a lone word (works in all current browsers). */}
                            <p className="text-[#55595E] justify-center text-center text-base sm:text-lg font-normal p-6 text-balance">{card.desc}</p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}

