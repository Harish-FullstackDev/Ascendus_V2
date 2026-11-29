"use client";

import Link from "next/link";
import { m as motion, useReducedMotion } from "framer-motion";

// Same button style as the shared page hero (PageHeroText).
const button = "inline-flex items-center justify-center px-6 py-2 text-lg font-normal transition-colors rounded-ui-sm";

export default function HeroText() {
    const reduce = useReducedMotion();
    return (
        <div className="absolute inset-x-0 top-[16%] px-8 sm:top-[21%] sm:px-[64px]">
            <motion.div
                initial={reduce ? false : { opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                className="w-full max-w-[1057px]"
            >
                <p className="text-white/90 text-sm sm:text-lg lg:text-xl uppercase tracking-wide font-light">
                    Microsoft 365
                </p>
                <div className="mt-3 sm:mt-1 h-px w-full bg-white/40" />
                <h1 className="text-white text-xl sm:text-4xl lg:text-5xl font-medium capitalize mt-6 sm:mt-6 leading-tight">
                    Help Your Teams Work Together with
                    <br className="hidden sm:inline" /> Better Structure and Control.
                </h1>
                <p className="mt-6 max-w-[640px] text-base font-normal leading-relaxed text-white/90 sm:text-xl">
                    Productivity platforms create value when collaboration, information management and security reflect how
                    people work.
                </p>
                <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:gap-4">
                    <Link href="/contact/" className={`${button} bg-[#0061AF] text-white hover:bg-[#004174]`}>
                        Discuss your Microsoft 365 environment
                    </Link>
                    <a href="#m365-capabilities" className={`${button} border border-white/60 text-white hover:bg-white hover:text-[#00223D]`}>
                        See what we deliver
                    </a>
                </div>
            </motion.div>
        </div>
    );
}
