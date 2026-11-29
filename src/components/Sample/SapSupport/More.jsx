"use client";

import Image from "next/image";
import { CircleCheck, Compass, Layers, MapPin, Puzzle, Route, ShieldCheck } from "lucide-react";
import amsIcon from "@/assets/Contact-us/icons/customer-support-32.svg";
import tmIcon from "@/assets/Contact-us/icons/schedule-meeting-32.svg";
import teamIcon from "@/assets/Contact-us/icons/experienced-teams-48.svg";
import governanceImg from "@/assets/Services/SapAnalyticsCloud/success-factors.webp";
import riyadhImg from "@/assets/Services/MicrosoftRollout/hero.webp";

const pad = "px-8 sm:px-[64px]";

/* -------------------------------------------------- engagement models -- */

// Playbook section 10: "ongoing support differs from project delivery". The
// three models that apply to support, in the site's scenario-card style
// (Azure, AI/ML): white card, #0A3A52 icon tile riding the top edge. Icons are
// the site's own (Contact page set), turned white for the dark tile.
const MODELS = [
    {
        icon: amsIcon,
        title: "Application management",
        text: "Ongoing support under an agreed service structure: incidents, problems, enhancements and reporting.",
        when: "SAP needs steady, predictable support every month.",
    },
    {
        icon: tmIcon,
        title: "Time and materials",
        text: "SAP specialists engaged as and when the work needs them, for the time it takes.",
        when: "The amount of support needed changes from month to month.",
    },
    {
        icon: teamIcon,
        title: "Dedicated specialist teams",
        text: "Named SAP specialists working alongside your own team for a defined period.",
        when: "Your team needs extra capacity, or a skill it does not have in house.",
    },
];

export function EngagementModels() {
    return (
        <section className={`w-full bg-white ${pad} py-16 sm:py-20`}>
            <div className="mx-auto mb-14 flex max-w-[767px] flex-col gap-2 text-left sm:mb-20 sm:text-center">
                <h2 className="text-2xl font-semibold text-[#2E3033] sm:text-[28px]">
                    Choose how <span className="text-[#2D8EC5]">support is delivered</span>
                </h2>
                <p className="text-base font-light text-[#55595E] sm:text-lg">
                    Different needs call for different engagement structures. We discuss scope, skills, governance and
                    commercial needs before recommending one.
                </p>
            </div>

            <ul className="grid grid-cols-1 gap-x-8 gap-y-16 md:grid-cols-3 xl:gap-x-12">
                {MODELS.map((model) => (
                    <li
                        key={model.title}
                        className="group relative flex flex-col rounded-ui-md border border-[#7f7f7f]/40 bg-white px-6 pb-8 pt-16 text-center transition-shadow duration-300 hover:shadow-xl sm:px-8 sm:pt-20"
                    >
                        <span className="absolute -top-[38px] left-1/2 flex h-[76px] w-24 -translate-x-1/2 items-center justify-center rounded-ui-sm bg-[#0A3A52] transition-transform duration-300 group-hover:-translate-y-1 group-hover:scale-105 sm:-top-12 sm:h-[94px] sm:w-[120px]">
                            <Image src={model.icon} alt="" className="size-8 brightness-0 invert sm:size-10" />
                        </span>
                        <h3 className="text-xl font-semibold text-[#2E3033] sm:text-2xl">{model.title}</h3>
                        <p className="mt-4 text-base font-light text-[#55595E] text-balance sm:text-lg">{model.text}</p>
                        <div className="mt-auto pt-6">
                            <div className="border-t border-[#E2E7EC] pt-5">
                                <p className="text-sm text-[#55595E]">A good fit when</p>
                                <p className="mt-1 text-base font-medium text-[#0061AF] text-balance">{model.when}</p>
                            </div>
                        </div>
                    </li>
                ))}
            </ul>

            <p className="mt-10 text-left text-sm text-[#55595E] sm:text-center">
                Subject to capability and availability. Final models are agreed contractually.
            </p>
        </section>
    );
}

/* --------------------------------------------------------- governance -- */

// Playbook section 11 (Quality & Governance) applied to support: a photo on
// one side, six points of accountability on the other.
const GOVERNANCE = [
    { name: "Clear ownership", text: "Who decides, who acts and who signs off, written down from the start." },
    { name: "Agreed escalation", text: "When an issue moves up, and to whom, agreed before the first ticket." },
    { name: "Change control", text: "Every change requested, assessed, approved and recorded." },
    { name: "Testing before release", text: "Fixes and enhancements tested before they reach users." },
    { name: "Risk management", text: "Open risks tracked and reviewed with the business." },
    { name: "Transparent reporting", text: "Regular reporting on what was raised, resolved and still open." },
];

export function Governance() {
    return (
        <section className={`w-full bg-[#F3F6F9] ${pad} py-16 sm:py-20`}>
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-16">
                <div className="relative min-h-[280px] overflow-hidden rounded-ui-lg bg-[#565656] lg:col-span-5 lg:min-h-0">
                    <Image
                        src={governanceImg}
                        alt="A consultant presenting performance dashboards to colleagues"
                        fill
                        sizes="(min-width: 1024px) 40vw, 100vw"
                        className="object-cover transition-transform duration-700 ease-out hover:scale-[1.03]"
                    />
                </div>

                <div className="flex flex-col gap-8 lg:col-span-7">
                    <div className="flex flex-col gap-3">
                        <h2 className="text-2xl font-semibold leading-tight text-[#2E3033] sm:text-[28px]">
                            How support <span className="text-[#2D8EC5]">stays accountable</span>
                        </h2>
                        <p className="max-w-[640px] text-base font-light leading-[1.6] text-[#55595E] sm:text-lg">
                            Support needs decision rights, controls, testing discipline and transparent reporting. We set
                            up governance in proportion to the engagement, with agreed responsibilities, escalation and
                            acceptance criteria.
                        </p>
                    </div>

                    <ul className="grid grid-cols-1 gap-x-10 border-t border-[#C9CFD6] sm:grid-cols-2">
                        {GOVERNANCE.map((item) => (
                            <li key={item.name} className="group flex gap-4 border-b border-[#C9CFD6] py-5">
                                <CircleCheck aria-hidden strokeWidth={1.5} className="mt-0.5 size-6 shrink-0 text-[#2D8EC5] transition-transform duration-300 group-hover:scale-110" />
                                <div className="flex flex-col gap-1">
                                    <h3 className="text-lg font-medium text-[#2E3033]">{item.name}</h3>
                                    <p className="text-base font-light leading-[1.5] text-[#55595E]">{item.text}</p>
                                </div>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
        </section>
    );
}

/* ------------------------------------------------------- why ascendus -- */

// Playbook section 8 and the homepage's Why Ascendus list. The site's rare
// fixed-photo section: Riyadh at night stays still behind a white panel as
// the page scrolls past it.
const REASONS = [
    { icon: Compass, name: "Business-led discovery", text: "We begin with the business challenge, then choose the technology." },
    { icon: Layers, name: "Enterprise application expertise", text: "SAP-led experience across the enterprise landscape." },
    { icon: Puzzle, name: "Integrated capabilities", text: "SAP, e-invoicing, Microsoft and cloud, and digital engineering under one partner." },
    { icon: Route, name: "Structured delivery", text: "Objectives, roles and acceptance criteria agreed before work starts." },
    { icon: MapPin, name: "Regional understanding", text: "Headquartered in Riyadh, working across Saudi Arabia and the GCC." },
    { icon: ShieldCheck, name: "Long-term support", text: "We stay after go-live, as the business and its systems change." },
];

export function WhyAscendus() {
    return (
        <section
            className={`relative w-full bg-[#0A2B3E] bg-cover bg-center ${pad} py-16 sm:py-24 md:bg-fixed`}
            style={{ backgroundImage: `url(${riyadhImg.src})` }}
        >
            <div aria-hidden className="absolute inset-0 bg-[#0A2B3E]/35" />
            <div className="relative grid grid-cols-1 gap-10 rounded-ui-lg bg-white p-6 shadow-[0px_20px_48px_-16px_rgba(0,0,0,0.45)] sm:p-10 lg:grid-cols-12 lg:gap-14 lg:p-14">
                <div className="flex flex-col gap-3 lg:col-span-4">
                    <h2 className="text-2xl font-semibold leading-tight text-[#2E3033] sm:text-[28px]">
                        Business outcomes <span className="text-[#2D8EC5]">before technology selection</span>
                    </h2>
                    <p className="text-base font-light leading-[1.6] text-[#55595E] sm:text-lg">
                        A partner that looks beyond software, to the processes, people and decisions that keep SAP useful
                        to the business.
                    </p>
                </div>

                <ul className="grid grid-cols-1 gap-x-10 gap-y-8 sm:grid-cols-2 lg:col-span-8 lg:grid-cols-3">
                    {REASONS.map(({ icon: Icon, name, text }) => (
                        <li key={name} className="flex flex-col gap-3">
                            <Icon aria-hidden strokeWidth={1.5} className="size-8 text-[#1C5F85]" />
                            <h3 className="text-lg font-medium text-[#2E3033]">{name}</h3>
                            <p className="text-base font-light leading-[1.5] text-[#55595E]">{text}</p>
                        </li>
                    ))}
                </ul>
            </div>
        </section>
    );
}
