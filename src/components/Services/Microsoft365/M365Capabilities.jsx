"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import assessmentImg from "@/assets/Services/MicrosoftAms/tier-functional.webp";
import useCasesImg from "@/assets/Services/MicrosoftRollout/outcomes.webp";
import accessImg from "@/assets/Services/MicrosoftAms/tier-technical.webp";
import adoptionImg from "@/assets/Services/MicrosoftAms/hero.webp";

const CAPABILITIES = [
    {
        title: "Microsoft 365 assessment",
        desc: "A clear view of how your environment is set up and used today, and what to change first.",
        points: ["Current usage and configuration", "How teams store and share files", "Gaps in governance and security settings"],
        image: assessmentImg,
        alt: "Colleagues reviewing findings together in a meeting room",
    },
    {
        title: "Teams and SharePoint use cases",
        desc: "Practical patterns for where work happens, matched to how each team operates.",
        points: ["Team and project workspaces", "Departmental and intranet sites", "Document libraries and structure"],
        image: useCasesImg,
        alt: "Small team discussing a project around a laptop",
    },
    {
        title: "Access considerations",
        desc: "Decisions on who can see, edit and share information, made before content spreads.",
        points: ["Permissions and group membership", "Guest and external sharing", "Handling of sensitive information"],
        image: accessImg,
        alt: "Professional reviewing information on a tablet",
    },
    {
        title: "Adoption planning",
        desc: "A plan that helps people move to new ways of working and keep using them.",
        points: ["Stakeholders and change champions", "Role-based guidance and training", "Tracking usage after launch"],
        image: adoptionImg,
        alt: "Person working on a tablet at a desk with documents",
    },
];

function Points({ points, dark = false }) {
    return (
        <ul className="flex flex-col gap-2">
            {points.map((point) => (
                <li key={point} className={`flex items-start gap-3 text-base font-light leading-[1.5] ${dark ? "text-white/80" : "text-[#55595E]"}`}>
                    <span aria-hidden className="mt-[9px] size-[6px] shrink-0 rounded-full bg-[#2D8EC5]" />
                    {point}
                </li>
            ))}
        </ul>
    );
}

// The dealt moment (pinned chapters): on desktop the section holds on screen
// while the page scrolls through it; the four capabilities open one at a time
// on the left and the photo on the right crossfades to each one. Clicking a
// title jumps straight to it. Phones and reduced motion get a plain list.
export default function M365Capabilities() {
    const track = useRef(null);
    const [active, setActive] = useState(0);

    useEffect(() => {
        let frame = 0;
        const update = () => {
            frame = 0;
            const node = track.current;
            if (!node) return;
            const rect = node.getBoundingClientRect();
            const travel = Math.max(1, rect.height - window.innerHeight);
            const progress = Math.min(0.999, Math.max(0, -rect.top / travel));
            setActive(Math.floor(progress * CAPABILITIES.length));
        };
        const onScroll = () => {
            if (!frame) frame = requestAnimationFrame(update);
        };
        update();
        window.addEventListener("scroll", onScroll, { passive: true });
        window.addEventListener("resize", onScroll);
        return () => {
            window.removeEventListener("scroll", onScroll);
            window.removeEventListener("resize", onScroll);
            cancelAnimationFrame(frame);
        };
    }, []);

    // Scroll the page to the point where chapter `index` is open.
    const jumpTo = (index) => {
        const node = track.current;
        if (!node) return;
        const travel = node.offsetHeight - window.innerHeight;
        const top = node.getBoundingClientRect().top + window.scrollY + (travel * (index + 0.5)) / CAPABILITIES.length;
        window.scrollTo({ top, behavior: "smooth" });
    };

    const heading = (
        <div className="flex flex-col gap-2">
            <h2 className="text-2xl font-medium text-[#2E3033] sm:text-[32px] leading-tight">
                What we <span className="text-[#2D8EC5]">deliver</span>
            </h2>
            <p className="text-base font-light leading-[1.5] text-[#55595E] sm:text-lg">
                Four capabilities that bring structure and control to your Microsoft 365 environment.
            </p>
        </div>
    );

    return (
        <section id="m365-capabilities" className="w-full scroll-mt-[68px] bg-white">
            {/* Phones and tablets */}
            <div className="flex flex-col gap-10 px-8 py-16 sm:px-[64px] lg:hidden">
                {heading}
                {CAPABILITIES.map((item) => (
                    <div key={item.title} className="flex flex-col gap-4">
                        <div className="relative aspect-[16/10] w-full overflow-hidden rounded-ui-lg bg-[#565656]">
                            <Image src={item.image} alt={item.alt} fill sizes="100vw" className="object-cover" />
                        </div>
                        <h3 className="text-xl font-medium text-[#2E3033]">{item.title}</h3>
                        <p className="text-base font-light leading-[1.5] text-[#55595E]">{item.desc}</p>
                        <Points points={item.points} />
                    </div>
                ))}
            </div>

            {/* Desktop: two screens of scroll pinned to one */}
            <div ref={track} className="relative hidden h-[200vh] lg:block motion-reduce:h-auto">
                <div className="sticky top-0 flex h-screen items-center px-[64px] py-16 motion-reduce:static motion-reduce:h-auto">
                    <div className="grid w-full grid-cols-12 items-center gap-12">
                        <div className="col-span-5 flex flex-col gap-10">
                            {heading}
                            <ol className="flex flex-col border-t border-[#C9CFD6]">
                                {CAPABILITIES.map((item, index) => {
                                    const isActive = index === active;
                                    return (
                                        <li key={item.title} className="border-b border-[#C9CFD6]">
                                            <button
                                                type="button"
                                                onClick={() => jumpTo(index)}
                                                aria-current={isActive ? "step" : undefined}
                                                className="group flex w-full items-center gap-4 py-4 text-left"
                                            >
                                                <span
                                                    aria-hidden
                                                    className={`h-[2px] transition-all duration-500 ease-[cubic-bezier(.16,1,.3,1)] ${isActive ? "w-8 bg-[#2D8EC5]" : "w-3 bg-[#C9CFD6] group-hover:w-5"}`}
                                                />
                                                <h3 className={`text-xl xl:text-2xl font-medium transition-colors duration-300 ${isActive ? "text-[#2E3033]" : "text-[#8A9099] group-hover:text-[#2E3033]"}`}>
                                                    {item.title}
                                                </h3>
                                            </button>
                                            <div className={`grid transition-[grid-template-rows] duration-500 ease-[cubic-bezier(.16,1,.3,1)] ${isActive ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}>
                                                <div className="overflow-hidden">
                                                    <div className="flex flex-col gap-4 pb-6 pl-12">
                                                        <p className="text-lg font-light leading-[1.5] text-[#2E3033]">{item.desc}</p>
                                                        <Points points={item.points} />
                                                    </div>
                                                </div>
                                            </div>
                                        </li>
                                    );
                                })}
                            </ol>
                        </div>

                        <div className="relative col-span-7 aspect-[4/3] max-h-[calc(100vh-128px)] w-full overflow-hidden rounded-ui-lg bg-[#1c5f85]">
                            {CAPABILITIES.map((item, index) => (
                                <Image
                                    key={item.title}
                                    src={item.image}
                                    alt={index === active ? item.alt : ""}
                                    aria-hidden={index !== active}
                                    fill
                                    sizes="60vw"
                                    className={`object-cover transition-[opacity,transform] duration-700 ease-[cubic-bezier(.16,1,.3,1)] ${index === active ? "scale-100 opacity-100" : "scale-[1.04] opacity-0"
                                        }`}
                                />
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
