"use client";

import Image from "next/image";
import { m as motion } from "framer-motion";
import multiCountryIcon from "@/assets/Solutions/HumanCapitalManagement/Section_AIUseCase_Card1_Icon.svg";
import shiftIcon from "@/assets/Solutions/HumanCapitalManagement/Section_AIUseCase_Card2_Icon.svg";
import growthIcon from "@/assets/Solutions/HumanCapitalManagement/Section_AIUseCase_Card3_Icon.svg";
import landscapeIcon from "@/assets/Solutions/HumanCapitalManagement/Section_AIUseCase_Card4_Icon.svg";

const CARDS = [
    {
        title: "Multi-Country Workforces",
        desc: "Organizations paying and managing employees in several countries, where each location brings its own payroll, tax, and labor rules.",
        icon: multiCountryIcon,
    },
    {
        title: "Shift & Hourly Operations",
        desc: "Plants, retail, and field operations where time recording, overtime, and leave drive a large share of payroll accuracy.",
        icon: shiftIcon,
    },
    {
        title: "Growing Organizations",
        desc: "Businesses adding people, entities, or reporting lines faster than spreadsheets and manual HR processes can keep up with.",
        icon: growthIcon,
    },
    {
        title: "SAP ERP Landscapes",
        desc: "Companies already running SAP for finance and logistics that want HR data on the same integrated platform.",
        icon: landscapeIcon,
    },
];

export default function HcmScenarios() {
    return (
        <section className="w-full py-10 px-8 sm:p-16 bg-[#f3f6f9]">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.6, ease: "easeOut" }}
                className="flex flex-col items-center gap-2 max-w-[767px] mx-auto text-center mb-14 sm:mb-16"
            >
                <h2 className="text-[#2E3033] text-2xl sm:text-[28px] font-medium">Who <span className="text-[#5189C5]">SAP HCM</span> Is Built For</h2>
                <p className="text-[#55595E] text-base sm:text-lg font-normal">
                    The situations where an integrated HR and payroll platform pays back fastest.
                </p>
            </motion.div>

            <div className="max-w-[1300px] mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-6 sm:gap-x-8 lg:gap-x-12 gap-y-10 sm:gap-y-20">
                {CARDS.map((card, index) => (
                    <motion.div
                        key={card.title}
                        initial={{ opacity: 0, y: 24 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.3 }}
                        transition={{ duration: 0.5, delay: index * 0.1 }}
                        // From sm, each card spans a title row and a description row
                        // shared with the cards beside it (subgrid), so a title that
                        // wraps to two lines pushes every description in that row down
                        // together and they stay aligned.
                        className="group relative flex flex-col sm:grid sm:row-span-2 sm:grid-rows-subgrid sm:gap-4 sm:content-start mt-[38px] sm:mt-10 sm:px-8 sm:pt-20 sm:pb-10 border border-[#7f7f7f]/40 bg-white text-center transition-shadow duration-300 hover:shadow-xl rounded-ui-md"
                    >
                        <div className="absolute -top-[38px] sm:-top-12 left-1/2 -translate-x-1/2 w-24 h-[76px] sm:w-[120px] sm:h-[94px] bg-[#003056] flex items-center justify-center transition-transform duration-300 group-hover:-translate-y-1 group-hover:scale-105 rounded-ui-sm">
                            <Image src={card.icon} alt="" width={40} height={40} className="size-8 sm:size-10" />
                        </div>
                        <div className="flex flex-col flex-1 gap-4 px-8 pt-14 pb-8 sm:contents">
                            <h3 className="font-switzer text-[#2E3033] text-xl sm:text-2xl font-medium">{card.title}</h3>
                            <p className="text-[#55595E] text-base sm:text-lg font-normal">{card.desc}</p>
                        </div>
                    </motion.div>
                ))}
            </div>
        </section>
    );
}
