"use client";

import Image from "next/image";
import { m as motion } from "framer-motion";
import overviewImage from "@/assets/Services/SapAms/overview.webp";
import { INTRO_TAGS_CLASS, INTRO_TAG_CLASS } from "@/components/CommonComponents/introTags";

const CREDENTIALS = ["SAP AMS", "Cost and Risk Reduction", "Tailored Support Services"];

export default function WhyImplementAms() {
    return (
        <section className="w-full bg-white px-8 py-10 sm:px-[64px] sm:py-[64px] flex flex-col sm:flex-row gap-8 sm:gap-[48px] items-start">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.6, ease: "easeOut" }}
                className="flex flex-col gap-4 w-full sm:flex-1"
            >
                <h2 className="text-[#2E3033] text-2xl sm:text-[28px] font-medium">
                    Why Implement <span className="text-[#5189C5]">Application Management Services?</span>
                </h2>
                <p className="text-[#5189C5] text-lg sm:text-xl font-normal">Reduce, Secure, Enhance.</p>
                <p className="text-[#55595E] text-base sm:text-lg font-normal leading-[1.5]">
                    SAP AMS reduces costs, mitigates risks, and ensures smooth operations with tailored support and
                    maintenance for efficient SAP technology management.
                </p>

                {/* Credentials strip from the old page, set as quiet chips under the intro copy */}
                <ul className={`${INTRO_TAGS_CLASS} pt-2`}>
                    {CREDENTIALS.map((item) => (
                        <li key={item} className={INTRO_TAG_CLASS}>
                            {item}
                        </li>
                    ))}
                </ul>
            </motion.div>

            <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.6, ease: "easeOut", delay: 0.1 }}
                className="relative w-full sm:w-[45%] lg:w-[518px] aspect-[518/325] shrink-0 self-start overflow-hidden rounded-ui-md"
            >
                <Image src={overviewImage} alt="SAP support analyst reviewing service requests" fill sizes="(min-width: 1024px) 518px, (min-width: 640px) 45vw, 100vw" className="object-cover" />
            </motion.div>
        </section>
    );
}
