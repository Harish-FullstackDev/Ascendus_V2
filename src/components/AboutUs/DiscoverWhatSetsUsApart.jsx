"use client";

import Image from "next/image";
import { m as motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import discoverImage from "@/assets/AboutUs/our_expertise.webp";

const CARDS = [
    {
        title: "Our Expertise",
        heading: "Strategic Expertise",
        description:
            "We combine deep industry knowledge with proven consulting experience to solve complex business challenges. Our team works closely with clients to understand their goals and design tailored strategies. By aligning technology with business objectives, we deliver practical solutions that drive efficiency, innovation, and sustainable growth.",
    },
    {
        title: "Our Innovation",
        heading: "Innovation That Delivers",
        description:
            "We leverage SAP, cloud, AI, cybersecurity, and modern digital technologies to build future ready enterprises. Our focus is on creating scalable, secure, and high performing solutions that accelerate digital transformation. Every engagement is driven by innovation, measurable outcomes, and long term business value.",
    },
];

export default function DiscoverWhatSetsUsApart() {
    return (
        <section className="w-full px-8 sm:px-[64px] pt-8 pb-10 sm:pt-8 sm:pb-16">
            {/* Hairline separating this section from Mission / Vision; 32px sits on either side. */}
            <div aria-hidden="true" className="h-px w-full bg-[#2E3033]/15 -mt-8 mb-8" />
            {/* <div className="w-full h-px bg-[#c7cbcd] max-w-[1300px] mx-auto mb-16 sm:mb-20" /> */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.6, ease: "easeOut" }}
                className="text-center max-w-3xl mx-auto mb-16"
            >
                <h2 className="text-2xl sm:text-[28px] font-semibold text-[#2E3033]">Discover What Sets us <span className="text-[#2D8EC5]">Apart</span></h2>
                <p className="mt-2 text-base sm:text-lg font-light text-[#55595E]">
                    We are passionate about empowering individuals and businesses to take control of their finances
                    and achieve their financial goals.
                </p>
            </motion.div>

            {/* No max-width cap: the block spans the section's content box, so the
                image's left edge sits on the 64px inset at any width and the whole
                composition (which is percentage-based against this box, including the
                cards' own height) scales up with it instead of stopping at 1300px. */}
            <div className="flex flex-col lg:relative lg:w-full lg:aspect-[1220/592]">
                <motion.div
                    initial={{ opacity: 0, x: -24 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ duration: 0.6, ease: "easeOut" }}
                    className="relative w-full h-[280px] sm:h-[380px] lg:absolute lg:inset-y-0 lg:left-0 lg:h-full lg:w-[49.75%] bg-[#5c5c5c]"
                >
                    <Image src={discoverImage} alt="Team collaborating on strategy and innovation" fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
                </motion.div>

                <div className="flex flex-col lg:contents gap-5">
                    {CARDS.map((card, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, x: 24 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true, amount: 0.3 }}
                            transition={{ duration: 0.6, ease: "easeOut", delay: 0.1 + index * 0.1 }}
                            className={`w-full lg:absolute lg:top-[18.24%] lg:h-[63.68%] lg:w-[36.74%] bg-[#F5F6F6] flex flex-col justify-center gap-4 px-6 sm:px-8 py-10 ${index === 0 ? "lg:left-[24.79%]" : "lg:left-[63.26%]"
                                }`}
                        >
                            <div>
                                <p className="text-base sm:text-lg font-light text-[#2E3033]">{card.title}</p>
                                <h3 className="font-switzer text-xl font-semibold text-[#2E3033] mt-1">{card.heading}</h3>
                            </div>
                            <div className="text-sm sm:text-base text-[#55595E] leading-relaxed space-y-1">
                                <p className="text-sm sm:text-lg text-[#55595E] font-light leading-relaxed">{card.description}</p>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
