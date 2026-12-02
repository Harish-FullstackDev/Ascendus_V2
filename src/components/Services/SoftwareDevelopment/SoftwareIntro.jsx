"use client";

import Image from "next/image";
import { m as motion } from "framer-motion";
import introPhoto from "@/assets/Services/SoftwareDevelopment/intro.webp";
import { INTRO_TAGS_CLASS, INTRO_TAG_CLASS } from "@/components/CommonComponents/introTags";

const CREDENTIALS = ["Software Development Expert", "DevOps Specialist", "Certified Agile Practitioner"];

export default function SoftwareIntro() {
    return (
        <section className="w-full px-8 py-10 sm:px-[64px] sm:py-[64px] bg-[#f3f6f9]">
            {/* Image leads on desktop; on mobile the copy comes first. */}
            <div className="flex flex-col-reverse lg:flex-row items-center gap-10 lg:gap-12 xl:gap-[100px]">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ duration: 0.6, ease: "easeOut" }}
                    className="relative w-full lg:w-[520px] lg:max-w-[45%] shrink-0 aspect-[4/3] overflow-hidden rounded-ui-md"
                >
                    <Image src={introPhoto} alt="Developer writing code on a laptop at a desk" fill sizes="(min-width: 1024px) 520px, 100vw" className="object-cover" />
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ duration: 0.6, ease: "easeOut", delay: 0.1 }}
                    className="w-full lg:flex-1 lg:min-w-0 flex flex-col gap-2"
                >
                    <p className="text-[#5189C5] text-base sm:text-lg font-normal">Develop, Innovate, Excel.</p>
                    <h2 className="text-2xl sm:text-[28px] text-[#2E3033] font-medium leading-normal">
                        Cutting-Edge <span className="text-[#5189C5]">Software Solutions</span> for Your Business
                    </h2>
                    <p className="pt-2 text-base sm:text-lg text-[#55595E] font-normal leading-relaxed">
                        Software Development delivers cutting-edge solutions, surpassing traditional methods with
                        real-time capabilities, enhanced performance, and streamlined processes.
                    </p>

                    <ul className={`${INTRO_TAGS_CLASS} pt-5`}>
                        {CREDENTIALS.map((label) => (
                            <li key={label} className={INTRO_TAG_CLASS}>
                                {label}
                            </li>
                        ))}
                    </ul>
                </motion.div>
            </div>
        </section>
    );
}
