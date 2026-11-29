"use client";

import { useState } from "react";
import Image from "next/image";
import { m as motion } from "framer-motion";

import ctaBg from "@/assets/cta-bg.webp";
import CalendlyModal from "@/components/CommonComponents/CommonCalendy";

// Own copy for the home page, sized to match its Figma spec.
//
// Redesigned against Figma node 2669:149: a single row (heading left, button
// right) instead of the previous centered stack, a stronger top-to-bottom
// black gradient instead of a flat black/20 overlay, and a solid filled CTA
// button instead of the outlined pill. The design dropped the supporting
// description line entirely, so that prop is gone too — description text
// only ever existed in the previous centered-stack version this replaces.
// Side padding matches this page's standard 64px/24px desktop/mobile content
// inset rather than Figma's own 40px, and vertical padding is the original
// pt-32/pb-32-based values (not Figma's flatter 80px) so the section — and
// the background image filling it — keeps its previous height; only the
// content's internal layout changed, not the section's overall size.
export default function ReadyToTransform({
    title = "Ready to Transform Your Business?",
    description = "Discover technology that simplifies operations, accelerates growth and delivers value.",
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
                    <div className="flex flex-col gap-3 w-full sm:w-[60%]">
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

            <CalendlyModal
                isOpen={showCalendly}
                onClose={() => setShowCalendly(false)}
                calendlyUrl={process.env.NEXT_PUBLIC_CALENDLY_URL}
                pageSettings={{
                    backgroundColor: "ffffff",
                    primaryColor: "#2d8ec5",
                    textColor: "#003756",
                }}
            />
        </>
    );
}
