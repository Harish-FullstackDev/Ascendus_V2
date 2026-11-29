"use client";

import Image from "next/image";
import { m as motion } from "framer-motion";
import approachImg from "@/assets/Services/MicrosoftAms/tier-improvement.webp";

// Solution story: one assessment, then three areas planned from it. The order
// matters (assess first), so the steps keep their numbers.
const STEPS = [
    {
        label: "Assess",
        title: "Collaboration needs",
        desc: "How your teams share, store and protect information today, and where that gets in the way.",
    },
    {
        label: "Plan",
        title: "Adoption",
        desc: "How people move to new ways of working, who leads the change and how progress is tracked.",
    },
    {
        label: "Plan",
        title: "Information management",
        desc: "Where content lives, how it is organised and how long it is kept.",
    },
    {
        label: "Plan",
        title: "Administration",
        desc: "The routine practices that keep the environment orderly, governed and secure.",
    },
];

export default function M365Approach() {
    return (
        <section className="relative w-full overflow-hidden bg-[#00223D]">
            <Image src={approachImg} alt="" fill sizes="100vw" className="object-cover object-center opacity-25" />
            <div className="absolute inset-0 bg-gradient-to-r from-[#00223D] via-[#00223D]/90 to-[#00223D]/70" />

            <div className="relative px-8 py-12 sm:px-[64px] sm:py-20 flex flex-col gap-12 sm:gap-16">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ duration: 0.6, ease: "easeOut" }}
                    className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12"
                >
                    <div className="lg:col-span-5 flex flex-col gap-3">
                        <p className="text-sm uppercase tracking-[0.14em] text-[#68C2F2]">Our Approach</p>
                        <h2 className="text-white text-2xl sm:text-[32px] font-medium leading-tight">
                            Understand First. Then Plan for the Long Term.
                        </h2>
                    </div>
                    <p className="lg:col-span-7 lg:pt-9 text-white/80 text-base sm:text-xl font-normal leading-[1.5]">
                        We assess collaboration needs and plan adoption, information management and administration
                        practices, so the environment keeps working well long after go-live.
                    </p>
                </motion.div>

                <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-10">
                    {STEPS.map((step, index) => (
                        <motion.li
                            key={step.title}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, amount: 0.4 }}
                            transition={{ duration: 0.5, ease: "easeOut", delay: index * 0.1 }}
                            className="flex flex-col gap-3 border-t border-white/30 pt-6"
                        >
                            <p className="flex items-baseline gap-3 text-sm text-[#68C2F2]">
                                <span className="text-white/50">0{index + 1}</span>
                                {step.label}
                            </p>
                            <h3 className="text-white text-lg sm:text-xl font-medium">{step.title}</h3>
                            <p className="text-white/70 text-base font-normal leading-[1.5]">{step.desc}</p>
                        </motion.li>
                    ))}
                </ol>
            </div>
        </section>
    );
}
