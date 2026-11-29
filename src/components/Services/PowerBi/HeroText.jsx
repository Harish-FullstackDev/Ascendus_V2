"use client";

import { m as motion } from "framer-motion";

export default function HeroText() {
    return (
        <div className="absolute inset-x-0 top-[18%] sm:top-[23%] px-8 py-6 sm:py-0 sm:p-16">
            <motion.div
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, ease: "easeOut" }}
                className="w-full max-w-[1057px]"
            >
                <p className="text-white/90 text-sm sm:text-lg lg:text-xl uppercase tracking-wide font-light">
                    Power BI
                </p>
                <div className="mt-3 sm:mt-1 h-px w-full bg-white/40" />
                <h1 className="text-white text-xl sm:text-4xl lg:text-5xl font-medium capitalize mt-6 sm:mt-6 leading-tight">
                    {/* Product name kept on one line where it fits (lg+); narrower screens wrap normally. */}
                    Unlock Data Potential with <span className="lg:whitespace-nowrap">Microsoft Power BI Implementation</span>
                </h1>
            </motion.div>
        </div>
    );
}
