"use client";

import { m as motion } from "framer-motion";

export default function AboutUsHeroText() {
    return (
        <div className="absolute inset-x-0 top-[18%] sm:top-[23%] px-8 py-6 sm:py-0 sm:px-10 md:ml-7 lg:px-[57px]">
            <motion.div
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7 }}
                className="w-full max-w-[1057px]"
            >
                <p className="text-white/90 text-sm sm:text-lg lg:text-xl uppercase tracking-wide font-light">
                    About Us</p>

                <div className="mt-3 sm:mt-1 h-px w-full bg-white/40" />

                <h1 className="text-white text-xl sm:text-4xl lg:text-5xl font-medium capitalize mt-6 sm:mt-6 leading-tight">
                    An enterprise technology partner built <br className="hidden sm:inline" />to stay in the room after go live.
                </h1>
            </motion.div>
        </div>
    );
}
