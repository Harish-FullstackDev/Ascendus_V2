"use client";

import Image from "next/image";
import { m as motion } from "framer-motion";
import controlImage from "@/assets/Solutions/S4hanaPrivateCloud/control.webp";

const POINTS = [
    {
        title: "Dedicated Infrastructure",
        desc: "SAP S/4HANA Private Cloud offers a dedicated environment, hosted on-premises or by a third party, exclusively serving one organization's needs.",
    },
    {
        title: "Control and Security",
        desc: "SAP S/4HANA Private Cloud provides enhanced control over data privacy, security, and compliance, tailored to specific organizational needs and regulations.",
    },
];

export default function ControlAndDedication() {
    return (
        <section className="w-full bg-white px-8 py-10 sm:px-[64px] sm:py-[64px] flex flex-col items-center gap-10 sm:gap-16">
            {/* Standard section heading (title + description), as on every other section. */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.6, ease: "easeOut" }}
                className="flex flex-col items-start sm:items-center gap-2 max-w-[767px] text-left sm:text-center self-start sm:self-auto"
            >
                <h2 className="text-[#2E3033] text-2xl sm:text-[28px] font-medium">
                    Dedicated Infrastructure, <span className="text-[#5189C5]">Complete Control</span>
                </h2>
                <p className="text-[#55595E] text-base sm:text-lg font-normal">
                    One environment, one organization: the private edition keeps your ERP isolated from other
                    tenants and governed by your own policies.
                </p>
            </motion.div>

            <div className="w-full flex flex-col-reverse sm:flex-row gap-8 sm:gap-[48px] items-start">
                {/* Image on the left at sm+, after the text when stacked */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ duration: 0.6, ease: "easeOut" }}
                    className="relative w-full sm:w-[38%] sm:max-w-[442px] aspect-[442/417] shrink-0 self-start overflow-hidden rounded-ui-md"
                >
                    <Image src={controlImage} alt="Colleagues reviewing documents together beside their laptops" fill sizes="(min-width: 640px) 38vw, 100vw" className="object-cover" />
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ duration: 0.6, ease: "easeOut", delay: 0.1 }}
                    className="flex flex-col gap-8 sm:gap-20 w-full sm:flex-1 sm:self-center"
                >
                    {POINTS.map((point) => (
                        <div key={point.title} className="flex flex-col gap-3 border-l-[3px] border-[#5189C5] pl-5">
                            <h3 className="font-switzer text-[#2E3033] text-xl sm:text-2xl font-medium">{point.title}</h3>
                            <p className="text-[#55595E] text-base sm:text-lg font-normal leading-[1.5]">{point.desc}</p>
                        </div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
}
