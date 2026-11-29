"use client";

import Image from "next/image";
import { m as motion } from "framer-motion";
import overviewImg from "@/assets/Services/MicrosoftAms/why-choose-ams.webp";
import { INTRO_TAGS_CLASS, INTRO_TAG_CLASS } from "@/components/CommonComponents/introTags";

const FOCUS = ["Collaboration", "Security", "Information Management"];

const reveal = (delay = 0) => ({
    initial: { opacity: 0, y: 20 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, amount: 0.3 },
    transition: { duration: 0.6, ease: "easeOut", delay },
});

// Editorial opener: heading on the left, intro copy on the right, then a wide
// photo with a caption-style note pinned to its lower edge.
export default function M365Overview() {
    return (
        <section className="w-full bg-white px-8 py-10 sm:px-[64px] sm:py-[64px]">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12">
                <motion.div {...reveal()} className="lg:col-span-5 flex flex-col gap-4">
                    <p className="text-sm uppercase tracking-[0.14em] text-[#2D8EC5]">Overview</p>
                    <h2 className="text-[#2E3033] text-2xl sm:text-[32px] font-medium leading-tight">
                        Productivity Platforms Work When They Reflect{" "}
                        <span className="text-[#2D8EC5]">How People Work.</span>
                    </h2>
                </motion.div>

                <motion.div {...reveal(0.1)} className="lg:col-span-7 flex flex-col gap-5 lg:pt-9">
                    <p className="text-[#2E3033] text-lg sm:text-xl font-normal leading-[1.5]">
                        Productivity platforms create value when collaboration, information management and security
                        reflect how people work.
                    </p>
                    <p className="text-[#55595E] text-base sm:text-lg font-normal leading-[1.6]">
                        Microsoft 365 gives every team the same tools, but not the same habits. Without agreed
                        structure, files multiply, sharing drifts and people return to the ways they worked before.
                        We help you put that structure in place, so the platform supports the work instead of adding
                        to it.
                    </p>
                    <ul className={`${INTRO_TAGS_CLASS} pt-2`}>
                        {FOCUS.map((item) => (
                            <li key={item} className={INTRO_TAG_CLASS}>
                                {item}
                            </li>
                        ))}
                    </ul>
                </motion.div>
            </div>

            <motion.div
                {...reveal(0.1)}
                className="relative mt-10 sm:mt-14 w-full aspect-[4/3] sm:aspect-[1312/480] overflow-hidden rounded-ui-lg bg-[#565656]"
            >
                <Image
                    src={overviewImg}
                    alt="Team reviewing reports and documents together around a meeting table"
                    fill
                    className="object-cover object-[50%_40%]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                <p className="absolute left-6 right-6 bottom-6 sm:left-10 sm:bottom-8 max-w-[560px] text-white text-base sm:text-xl font-normal leading-[1.4]">
                    One environment for documents, conversations and meetings, organised around the way your teams
                    already work.
                </p>
            </motion.div>
        </section>
    );
}
