"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";

const button =
    "inline-flex min-h-12 items-center justify-center rounded-ui-sm px-6 py-2.5 text-center text-lg leading-snug font-normal transition-[background-color,color,transform] duration-300 hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98]";

// Breadcrumb and rule, the playbook headline, its introduction and the two
// actions. Enters once on load.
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
                <nav aria-label="Breadcrumb" className="text-sm text-white/80 sm:text-base">
                    <Link href="/services/" className="hover:text-white">Services</Link>
                    <span aria-hidden className="px-2 text-white/40">/</span>
                    <span>Microsoft &amp; Cloud</span>
                    <span aria-hidden className="px-2 text-white/40">/</span>
                    <span aria-current="page" className="text-white">Microsoft 365</span>
                </nav>
                <div className="mt-3 h-px w-full bg-white/40" />
                <h1 className="mt-6 text-[28px] font-medium capitalize leading-tight text-white sm:text-4xl lg:text-5xl">
                    Help your teams work together with
                    <br className="hidden sm:inline" /> better <span className="text-[#68C2F2]">structure and control.</span>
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
