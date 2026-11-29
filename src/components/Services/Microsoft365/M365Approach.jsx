"use client";

import Image from "next/image";
import approachImg from "@/assets/Services/MicrosoftAms/tier-improvement.webp";

// Solution story: one assessment, then three areas planned from it. The order
// matters (assess first), so the steps keep their numbers.
const STEPS = [
    {
        label: "Assess",
        title: "Collaboration needs",
        desc: "How your teams share, store and protect information today, and where that gets in the way.",
    },
    {
        label: "Plan",
        title: "Adoption",
        desc: "How people move to new ways of working, who leads the change and how progress is tracked.",
    },
    {
        label: "Plan",
        title: "Information management",
        desc: "Where content lives, how it is organised and how long it is kept.",
    },
    {
        label: "Plan",
        title: "Administration",
        desc: "The routine practices that keep the environment orderly, governed and secure.",
    },
];

export default function M365Approach() {
    return (
        <section className="relative w-full overflow-hidden bg-[#00223D]">
            <Image src={approachImg} alt="" fill sizes="100vw" className="object-cover object-center opacity-25" />
            <div className="absolute inset-0 bg-gradient-to-r from-[#00223D] via-[#00223D]/90 to-[#00223D]/70" />

            <div className="relative flex flex-col gap-12 px-8 py-16 sm:gap-16 sm:px-[64px] sm:py-20">
                <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-12">
                    <h2 className="text-2xl font-medium leading-tight text-white sm:text-[32px] lg:col-span-5">
                        Understand first. <span className="text-[#68C2F2]">Then plan for the long term.</span>
                    </h2>
                    <p className="text-base font-light leading-[1.5] text-white/80 sm:text-xl lg:col-span-7 lg:pt-1">
                        We assess collaboration needs and plan adoption, information management and administration practices,
                        so the environment keeps working well long after go-live.
                    </p>
                </div>

                {/* One rule runs under all four steps; the assessed step lights it first. */}
                <ol className="relative grid grid-cols-1 gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
                    <span aria-hidden className="absolute inset-x-0 top-0 hidden h-px bg-white/25 lg:block" />
                    <span aria-hidden className="absolute left-0 top-0 hidden h-px w-[calc(25%-24px)] bg-[#68C2F2] lg:block" />
                    {STEPS.map((step, index) => (
                        <li key={step.title} className="flex flex-col gap-3 border-t border-white/25 pt-6 lg:border-t-0">
                            <p className="flex items-baseline gap-3 text-sm">
                                <span className="text-white/50">0{index + 1}</span>
                                <span className={index === 0 ? "text-[#68C2F2]" : "text-white/70"}>{step.label}</span>
                            </p>
                            <h3 className="text-xl font-medium text-white">{step.title}</h3>
                            <p className="text-base font-light leading-[1.6] text-white/75">{step.desc}</p>
                        </li>
                    ))}
                </ol>
            </div>
        </section>
    );
}
