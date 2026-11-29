"use client";

import Image from "next/image";
import { FolderTree, UsersRound, ShieldAlert, TrendingDown } from "lucide-react";
import challengesImg from "@/assets/Services/MicrosoftDynamics365/why-business-central.webp";

const CHALLENGES = [
    {
        icon: FolderTree,
        title: "Scattered documents",
        desc: "Files live in personal drives, email attachments and chat threads. Nobody is sure which version is current or where the final copy sits.",
    },
    {
        icon: UsersRound,
        title: "Inconsistent collaboration",
        desc: "Each department sets up Teams and SharePoint its own way, so working across teams means learning a new structure every time.",
    },
    {
        icon: ShieldAlert,
        title: "Unmanaged sharing",
        desc: "Links are shared without clear rules on who should see what, and sensitive information reaches people it was never meant for.",
    },
    {
        icon: TrendingDown,
        title: "Low adoption",
        desc: "Licences are paid for, but people keep to old habits and the value of the platform never fully arrives.",
    },
];

// Sticky heading and photo on the left; the four problems on the right as a
// 2x2 of icon, title and text, divided by hairlines.
export default function M365Challenges() {
    return (
        <section className="w-full bg-[#F3F6F9] px-8 py-16 sm:px-[64px] sm:py-20">
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-16">
                <div className="lg:col-span-5">
                    <div className="flex flex-col gap-6 lg:sticky lg:top-28">
                        <div className="flex flex-col gap-3">
                            <p className="text-sm uppercase tracking-[0.14em] text-[#2D8EC5]">The Challenge</p>
                            <h2 className="text-[#2E3033] text-2xl sm:text-[32px] font-medium leading-tight">
                                Where Microsoft 365 <span className="text-[#2D8EC5]">Falls Short</span>
                            </h2>
                            <p className="text-[#55595E] text-base sm:text-lg font-normal leading-[1.5]">
                                The issues we are most often asked to resolve. Most organisations recognise at least two.
                            </p>
                        </div>
                        <div className="relative hidden aspect-[16/10] w-full overflow-hidden rounded-ui-lg bg-[#565656] sm:block">
                            <Image
                                src={challengesImg}
                                alt="Printed reports, a tablet and a laptop spread across a desk"
                                fill sizes="(min-width: 1024px) 42vw, 100vw"
                                className="object-cover"
                            />
                        </div>
                    </div>
                </div>

                <ul className="grid grid-cols-1 border-t border-[#C9CFD6] sm:grid-cols-2 lg:col-span-7">
                    {CHALLENGES.map(({ icon: Icon, title, desc }, index) => (
                        <li
                            key={title}
                            className={`group flex flex-col gap-4 border-b border-[#C9CFD6] py-8 sm:py-10 ${index % 2 === 0 ? "sm:pr-10" : "sm:border-l sm:pl-10"
                                }`}
                        >
                            <Icon
                                aria-hidden="true"
                                strokeWidth={1.5}
                                className="size-8 text-[#B3BAC2] transition-colors duration-300 group-hover:text-[#2D8EC5]"
                            />
                            <div className="flex flex-col gap-2">
                                <h3 className="text-[#2E3033] text-lg sm:text-2xl font-medium">{title}</h3>
                                <p className="text-[#55595E] text-base sm:text-lg font-normal leading-[1.5]">{desc}</p>
                            </div>
                        </li>
                    ))}
                </ul>
            </div>
        </section>
    );
}
