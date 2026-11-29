"use client";

import Image from "next/image";
import overviewImg from "@/assets/Services/MicrosoftAms/why-choose-ams.webp";
import { INTRO_TAGS_CLASS, INTRO_TAG_CLASS } from "@/components/CommonComponents/introTags";

const FOCUS = ["Collaboration", "Security", "Information Management"];

// Opener: heading on the left, intro copy on the right, then one wide photo.
export default function M365Overview() {
    return (
        <section className="w-full bg-white px-8 py-16 sm:px-[64px] sm:py-20">
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-12">
                <h2 className="text-2xl font-medium leading-tight text-[#2E3033] sm:text-[32px] lg:col-span-5">
                    Productivity platforms work when they reflect{" "}
                    <span className="text-[#2D8EC5]">how people work.</span>
                </h2>

                <div className="flex flex-col gap-5 lg:col-span-7 lg:pt-1">
                    <p className="text-lg font-normal leading-[1.5] text-[#2E3033] sm:text-xl">
                        Microsoft 365 gives every team the same tools, but not the same habits.
                    </p>
                    <p className="max-w-[68ch] text-base font-light leading-[1.6] text-[#55595E] sm:text-lg">
                        Without agreed structure, files multiply, sharing drifts and people return to the ways they worked
                        before. We help you put that structure in place, so the platform supports the work instead of adding
                        to it.
                    </p>
                    <ul className={`${INTRO_TAGS_CLASS} pt-2`}>
                        {FOCUS.map((item) => (
                            <li key={item} className={INTRO_TAG_CLASS}>
                                {item}
                            </li>
                        ))}
                    </ul>
                </div>
            </div>

            <div className="relative mt-12 aspect-[4/3] w-full overflow-hidden rounded-ui-lg bg-[#565656] sm:mt-16 sm:aspect-[1312/520]">
                <Image
                    src={overviewImg}
                    alt="Team reviewing reports and documents together around a meeting table"
                    fill
                    sizes="100vw"
                    className="object-cover object-[50%_40%] transition-transform duration-700 ease-out hover:scale-[1.02]"
                />
            </div>
        </section>
    );
}
