"use client";

import { useState } from "react";
import Image from "next/image";
import { m as motion } from "framer-motion";

import ctaBg from "@/assets/cta-bg.webp";
import CalendlyModal from "@/components/CommonComponents/CommonCalendy";

export default function ReadyToTransform({
    title = "Ready to Transform Your Business?",
    description = "Let's Build innovative Solution that drive growth efficiency for your Business",
    buttonLabel = "Book a Consultation",
    bgImage = ctaBg,
}) {
    const [showCalendly, setShowCalendly] = useState(false);

    const handleContactClick = () => {
        setShowCalendly(true);
    };

    return (
        <>
            <section className="relative z-0 w-full overflow-hidden">
                <Image src={bgImage} alt="" fill className="object-cover object-bottom" />
                <div className="absolute inset-0 bg-gradient-to-r from-black/60 to-black/40" />

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ duration: 0.6, ease: "easeOut" }}
                    className="relative z-10 flex flex-col sm:flex-row items-center justify-between gap-8 sm:gap-12 px-8 sm:px-[64px] py-14 sm:py-16 lg:py-0 lg:min-h-[288px]"
                >
                    <div className="flex flex-col gap-3 w-full sm:w-[60%] lg:w-[74%] text-center sm:text-left items-center sm:items-start">
                        <h2 className="text-2xl sm:text-[32px] lg:text-[40px] leading-tight font-medium text-white">
                            {title}
                        </h2>

                        <p className="text-base sm:text-xl font-normal text-white/90">
                            {description}
                        </p>
                    </div>

                    <button
                        type="button"
                        onClick={handleContactClick}
                        className="shrink-0 border border-[#d0d0d0] px-6 sm:px-[24px] py-2 sm:py-[8px] text-lg font-normal text-white transition-colors hover:bg-white hover:text-black rounded-ui-sm"
                    >
                        {buttonLabel}
                    </button>
                </motion.div>
            </section>

            {/* Calendly Modal */}
            <CalendlyModal
                isOpen={showCalendly}
                onClose={() => setShowCalendly(false)}
                calendlyUrl={process.env.NEXT_PUBLIC_CALENDLY_URL}
                pageSettings={{
                    backgroundColor: "ffffff",
                    primaryColor: "#5189C5",
                    textColor: "#003056",
                }}
            />
        </>
    );
}
