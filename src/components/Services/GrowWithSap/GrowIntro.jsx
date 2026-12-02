"use client";

import Image from "next/image";
import { m as motion } from "framer-motion";
import introImage from "@/assets/Services/GrowWithSap/intro.webp";
import { INTRO_TAGS_CLASS, INTRO_TAG_CLASS } from "@/components/CommonComponents/introTags";

const CREDENTIALS = ["GROW with SAP Methodology", "Best Course of Action", "Supervised Configuration Support"];

export default function GrowIntro() {
    return (
        <section className="w-full py-10 sm:py-16 px-8 sm:px-0">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.6, ease: "easeOut" }}
                className="flex flex-col items-center gap-2 max-w-[767px] mx-auto text-center mb-10 sm:mb-16"
            >
                <h2 className="text-[#2E3033] text-2xl sm:text-[28px] font-medium">Simplify, Automate, <span className="text-[#5189C5]">Grow.</span></h2>
                <ul className={`${INTRO_TAGS_CLASS} justify-center pt-2`}>
                    {CREDENTIALS.map((item) => (
                        <li key={item} className={INTRO_TAG_CLASS}>
                            {item}
                        </li>
                    ))}
                </ul>
            </motion.div>

            {/* Flex row rather than overlapping absolute panels: the image takes whatever
                width the text column leaves, so nothing has to be kept in sync per breakpoint. */}
            <div className="w-full flex flex-col sm:flex-row sm:items-stretch gap-8 sm:gap-16 lg:gap-[100px] sm:px-[64px]">
                <motion.div
                    initial={{ opacity: 0, y: 12 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, ease: "easeInOut" }}
                    className="w-full sm:w-[59.5%] bg-white flex items-center rounded-ui-lg"
                >
                    <div className="flex flex-col gap-5 sm:gap-[34px] text-[#2E3033] w-full">
                        <h3 className="text-xl sm:text-2xl font-medium">Scale on the <span className="text-[#5189C5]">SAP S/4HANA</span> ERP Suite</h3>

                        <p className="text-base sm:text-lg text-[#55595E] font-normal">
                            GROW with SAP enables businesses to scale efficiently by integrating and managing
                            finances, operations, and customer relationships through the powerful SAP S/4HANA ERP
                            suite, driving innovation and operational excellence.
                        </p>
                        <div className="flex flex-col gap-2">
                            <h3 className="text-xl sm:text-2xl text-[#2E3033] font-medium">Why <span className="text-[#5189C5]">GROW with SAP</span></h3>
                            <p className="text-base sm:text-lg text-[#55595E] font-normal">
                                GROW with SAP helps businesses of all sizes accelerate their growth through SAP&apos;s
                                innovative solutions, offering scalable, flexible, and efficient tools to optimize key
                                operations.
                            </p>
                        </div>
                    </div>
                </motion.div>

                {/* sm:self-start opts the image out of the row's stretch so aspect-ratio drives
                    its height from its own width instead of the text column's height. */}
                <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                    className="relative w-full sm:flex-1 sm:self-start aspect-[4/3] sm:aspect-[27/29] rounded-ui-lg overflow-hidden"
                >
                    <Image src={introImage} alt="Business analytics dashboard on a desktop monitor" fill className="object-cover" />
                </motion.div>
            </div>
        </section>
    );
}
