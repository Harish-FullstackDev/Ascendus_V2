"use client";

import { m as motion } from "framer-motion";

export default function TrustedByBand() {
    return (
        <section className="w-full bg-[#f3f6f9] px-8 sm:px-[64px] pt-10 pb-10 sm:pt-16 sm:pb-16">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.6, ease: "easeOut" }}
                className="max-w-6xl mx-auto text-center"
            >

                <h2 className="text-xl sm:text-[32px] leading-[1.5] font-semibold text-[#2E3033]">
                    &ldquo;Trusted by <span className="text-[#2D8EC5]">150+</span> Companies for Their Sustainable Growth Partner&rdquo;
                </h2>

                {/* <h2 className="text-xl sm:text-[32px] leading-[1.5] font-semibold text-[#2E3033]">
                    Enterprise technology only works when the people who built it are still there to answer for it.
                </h2>
                <p className="mt-4 text-base sm:text-lg font-light text-[#55595E]">
                    That belief has shaped every team we&apos;ve built and every engagement we&apos;ve taken on.
                </p> */}
            </motion.div>
        </section>
    );
}
