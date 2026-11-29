"use client";

import Image from "next/image";
import { m as motion } from "framer-motion";
import challengesImg from "@/assets/Services/MicrosoftDynamics365/why-business-central.webp";

const CHALLENGES = [
    {
        title: "Scattered Documents",
        desc: "Files live in personal drives, email attachments and chat threads. Nobody is sure which version is current or where the final copy sits.",
    },
    {
        title: "Inconsistent Collaboration",
        desc: "Each department sets up Teams and SharePoint its own way, so working across teams means learning a new structure every time.",
    },
    {
        title: "Unmanaged Sharing",
        desc: "Links are shared without clear rules on who should see what, and sensitive information reaches people it was never meant for.",
    },
    {
        title: "Low Adoption",
        desc: "Licences are paid for, but people keep to old habits and the value of the platform never fully arrives.",
    },
];

// Sticky heading and photo on the left; a numbered, rule-separated list on the right.
export default function M365Challenges() {
    return (
        <section className="w-full bg-[#f3f6f9] px-8 py-10 sm:px-[64px] sm:py-16">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16">
                <div className="lg:col-span-5">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.3 }}
                        transition={{ duration: 0.6, ease: "easeOut" }}
                        className="lg:sticky lg:top-28 flex flex-col gap-6"
                    >
                        <div className="flex flex-col gap-3">
                            <p className="text-sm uppercase tracking-[0.14em] text-[#2D8EC5]">The Challenge</p>
                            <h2 className="text-[#2E3033] text-2xl sm:text-[32px] font-medium leading-tight">
                                Where Microsoft 365 <span className="text-[#2D8EC5]">Falls Short</span>
                            </h2>
                            <p className="text-[#55595E] text-base sm:text-lg font-normal leading-[1.5]">
                                The issues we are most often asked to resolve. Most organisations recognise at least two.
                            </p>
                        </div>
                        <div className="relative hidden sm:block w-full aspect-[16/10] overflow-hidden rounded-ui-lg bg-[#565656]">
                            <Image
                                src={challengesImg}
                                alt="Printed reports, a tablet and a laptop spread across a desk"
                                fill sizes="(min-width: 1024px) 42vw, 100vw"
                                className="object-cover"
                            />
                        </div>
                    </motion.div>
                </div>

                <ol className="lg:col-span-7 flex flex-col">
                    {CHALLENGES.map((item, index) => (
                        <motion.li
                            key={item.title}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, amount: 0.4 }}
                            transition={{ duration: 0.5, ease: "easeOut" }}
                            className="group grid grid-cols-[48px_1fr] sm:grid-cols-[88px_1fr] gap-4 border-t border-[#C9CFD6] py-7 sm:py-9 last:border-b"
                        >
                            <span className="text-[28px] sm:text-[44px] font-light leading-none text-[#B3BAC2] transition-colors duration-300 group-hover:text-[#2D8EC5]">
                                0{index + 1}
                            </span>
                            <div className="flex flex-col gap-2">
                                <h3 className="text-[#2E3033] text-lg sm:text-2xl font-medium">{item.title}</h3>
                                <p className="text-[#55595E] text-base sm:text-lg font-normal leading-[1.5]">{item.desc}</p>
                            </div>
                        </motion.li>
                    ))}
                </ol>
            </div>
        </section>
    );
}
