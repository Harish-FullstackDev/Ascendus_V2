"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Code, FileSpreadsheet, Hourglass, Inbox, Network, Shuffle } from "lucide-react";
import heroBg from "@/assets/Services/RiseWithSap/hero.webp";
import { CHAPTERS as DEFAULT_CHAPTERS, LAYERS, PROBLEMS } from "./data";

const pad = "px-8 sm:px-[64px]";
const ease = [0.16, 1, 0.3, 1];

/* ---------------------------------------------------------------- hero -- */

export function HeroBackground() {
    return (
        <div className="relative h-full w-full overflow-hidden bg-black">
            <Image src={heroBg} alt="" fill priority sizes="100vw" className="object-cover object-[50%_60%]" />
            <div className="absolute inset-0 bg-gradient-to-b from-black/75 via-black/40 to-black/10" />
        </div>
    );
}

const button =
    "inline-flex min-h-12 items-center justify-center gap-2 rounded-ui-sm px-6 py-2.5 text-center text-lg leading-snug font-normal transition-[background-color,color,transform] duration-300 hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98]";

export function HeroText() {
    const reduce = useReducedMotion();
    return (
        <div className={`absolute inset-x-0 top-[16%] sm:top-[21%] ${pad}`}>
            <motion.div
                initial={reduce ? false : { opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, ease }}
                className="w-full max-w-[1057px]"
            >
                <nav aria-label="Breadcrumb" className="text-sm text-white/80 sm:text-base">
                    <Link href="/services/" className="hover:text-white">Services</Link>
                    <span aria-hidden className="px-2 text-white/40">/</span>
                    <span aria-current="page" className="text-white">SAP &amp; Enterprise Applications</span>
                </nav>
                <div className="mt-3 h-px w-full bg-white/40" />
                <h1 className="mt-6 text-[28px] font-medium capitalize leading-tight text-white sm:text-4xl lg:text-5xl">
                    Transform your enterprise <span className="text-[#68C2F2]">with SAP.</span>
                </h1>
                <p className="mt-6 max-w-[680px] text-base font-normal leading-relaxed text-white/90 sm:text-xl">
                    Your ERP should help the business operate with clarity, control and agility. Ascendus supports SAP
                    planning, implementation, migration, integration, application management and optimisation.
                </p>
                <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:gap-4">
                    <Link href="/contact/" className={`${button} bg-[#0061AF] text-white hover:bg-[#004174]`}>
                        Discuss your SAP requirements
                    </Link>
                    <a href="#sap-landscape" className={`${button} border border-white/60 text-white hover:bg-white hover:text-[#00223D]`}>
                        See all 13 SAP services
                    </a>
                </div>
            </motion.div>
        </div>
    );
}

/* ------------------------------------------------------------ problems -- */

const ICONS = { processes: Shuffle, ageing: Hourglass, custom: Code, reporting: FileSpreadsheet, integration: Network, backlog: Inbox };

export function Problems() {
    return (
        <section className={`w-full bg-white ${pad} py-16 sm:py-20`}>
            <div className="flex flex-col gap-10 sm:gap-14">
                <div className="grid grid-cols-1 items-start gap-4 lg:grid-cols-12 lg:gap-12">
                    <h2 className="text-2xl font-medium leading-tight text-[#2E3033] sm:text-[32px] lg:col-span-5">
                        Where an ageing ERP <span className="text-[#2D8EC5]">holds the business back</span>
                    </h2>
                    <p className="max-w-[640px] text-base font-light leading-[1.6] text-[#55595E] sm:text-lg lg:col-span-7">
                        Fragmented processes, ageing ERP environments, costly customisations, limited reporting, complex
                        integrations and support backlogs. Most SAP conversations we have start with two or three of these.
                    </p>
                </div>

                <ul className="grid grid-cols-1 border-t border-[#C9CFD6] sm:grid-cols-2 lg:grid-cols-3">
                    {PROBLEMS.map((problem, index) => {
                        const Icon = ICONS[problem.icon];
                        return (
                            <li
                                key={problem.title}
                                className={`group flex flex-col gap-4 border-b border-[#C9CFD6] py-8 sm:py-10 sm:pr-10 ${index % 3 !== 0 ? "lg:border-l lg:pl-10" : ""
                                    } ${index % 2 === 1 ? "sm:max-lg:border-l sm:max-lg:pl-10" : ""}`}
                            >
                                <Icon aria-hidden strokeWidth={1.25} className="size-8 text-[#2D8EC5] transition-transform duration-300 group-hover:-translate-y-0.5 sm:size-10" />
                                <h3 className="text-xl font-medium text-[#2E3033] sm:text-2xl">{problem.title}</h3>
                                <p className="text-base font-light leading-[1.6] text-[#55595E] sm:text-lg">{problem.text}</p>
                            </li>
                        );
                    })}
                </ul>
            </div>
        </section>
    );
}

/* ------------------------------------------------------------ chapters -- */

const clamp = (v) => Math.min(1, Math.max(0, v));

function ServiceLinks({ services, className = "" }) {
    return (
        <ul className={`flex flex-wrap gap-2 ${className}`}>
            {services.map((service) => (
                <li key={service.name}>
                    <Link
                        href={service.href}
                        className="inline-flex min-h-9 items-center rounded-ui-sm border border-[#2d8ec5]/50 bg-white px-3 py-1 text-sm text-[#1c5f85] transition-colors duration-300 hover:border-[#2D8EC5] hover:bg-[#2D8EC5] hover:text-white"
                    >
                        {service.name}
                    </Link>
                </li>
            ))}
        </ul>
    );
}

// The dealt moment (photo chapters): the section holds on screen while the
// engagement plays out in four photographs. Each new photograph uncovers the
// last from its foot upward, settling from a slight zoom, and the panel on its
// lower left changes to that stage and the services that do its work. Screens
// under 600px tall and reduced motion get the four stages as a plain list.
const DEFAULT_CHAPTER_HEADING = {
    title: "From the first assessment ",
    highlight: "to support after go-live",
    intro: "We assess the landscape, define a roadmap, implement the agreed changes and support the environment after deployment.",
};

// Props: `chapters` ({ title, text, image, alt, services? }), `heading`
// ({ title, highlight, intro }) and `bg` (a Tailwind background class).
export function Chapters({ chapters: CHAPTERS = DEFAULT_CHAPTERS, heading: copy = DEFAULT_CHAPTER_HEADING, bg = "bg-[#F3F6F9]" }) {
    const track = useRef(null);
    const [wipes, setWipes] = useState(() => CHAPTERS.map((_, i) => (i === 0 ? 1 : 0)));
    const [live, setLive] = useState(true);

    useEffect(() => {
        const query = window.matchMedia("(prefers-reduced-motion: reduce), (max-height: 599px)");
        const sync = () => setLive(!query.matches);
        sync();
        query.addEventListener("change", sync);
        return () => query.removeEventListener("change", sync);
    }, []);

    useEffect(() => {
        if (!live) return undefined;
        let frame = 0;
        const update = () => {
            frame = 0;
            const node = track.current;
            if (!node) return;
            // One chapter per 70% of a screen of scroll; the wipe takes the
            // first part of it and the photograph holds for the rest.
            const u = -node.getBoundingClientRect().top / (window.innerHeight * 0.7);
            setWipes(CHAPTERS.map((_, i) => (i === 0 ? 1 : clamp((u - (i - 1) - 0.1) / 0.45))));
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
    }, [live]);

    const heading = (
        <div className="flex flex-col gap-3 lg:flex-row lg:items-start lg:justify-between lg:gap-16">
            <h2 className="text-2xl font-medium leading-tight text-[#2E3033] sm:text-[32px]">
                {copy.title}<span className="text-[#2D8EC5]">{copy.highlight}</span>
            </h2>
            <p className="max-w-[520px] text-base font-light leading-[1.5] text-[#55595E] sm:text-lg">{copy.intro}</p>
        </div>
    );

    if (!live) {
        return (
            <section className={`w-full ${bg} ${pad} py-16 sm:py-20`}>
                <div className="flex flex-col gap-10">
                    {heading}
                    <ol className="grid grid-cols-1 gap-10 md:grid-cols-2">
                        {CHAPTERS.map((chapter, index) => (
                            <li key={chapter.title} className="flex flex-col gap-4">
                                <div className="relative aspect-[16/10] overflow-hidden rounded-ui-lg bg-[#565656]">
                                    <Image src={chapter.image} alt={chapter.alt} fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover" />
                                </div>
                                <p className="text-sm text-[#2D8EC5]">0{index + 1} / 0{CHAPTERS.length}</p>
                                <h3 className="text-xl font-medium text-[#2E3033]">{chapter.title}</h3>
                                <p className="text-base font-light leading-[1.6] text-[#55595E]">{chapter.text}</p>
                                {chapter.services && <ServiceLinks services={chapter.services} />}
                            </li>
                        ))}
                    </ol>
                </div>
            </section>
        );
    }

    const active = wipes.reduce((last, w, i) => (w >= 0.5 ? i : last), 0);
    const chapter = CHAPTERS[active];

    return (
        <section className={`w-full ${bg}`}>
            <div ref={track} className="relative" style={{ height: `calc(100vh + ${(CHAPTERS.length - 1) * 70 + 30}vh)` }}>
                <div className={`sticky top-0 flex h-screen flex-col gap-8 pb-10 pt-[104px] sm:pb-14 ${pad}`}>
                    {heading}

                    <div className="relative min-h-0 flex-1 overflow-hidden rounded-ui-lg bg-[#1c5f85]">
                        {CHAPTERS.map((c, i) => (
                            <div
                                key={c.title}
                                className="absolute inset-0"
                                style={{ clipPath: `inset(${(1 - wipes[i]) * 100}% 0 0 0)`, zIndex: i }}
                                aria-hidden={i !== active}
                            >
                                <Image
                                    src={c.image}
                                    alt={i === active ? c.alt : ""}
                                    fill
                                    sizes="100vw"
                                    className="object-cover"
                                    style={{ transform: `scale(${1.06 - 0.06 * wipes[i]})` }}
                                />
                            </div>
                        ))}

                        {/* Stage panel, lower left, in the page's ground */}
                        <div className="absolute bottom-4 left-4 right-4 z-10 flex flex-col gap-3 rounded-ui-md bg-white p-5 sm:bottom-8 sm:left-8 sm:right-auto sm:w-[460px] sm:p-7">
                            <div className="flex items-center gap-3">
                                <span className="text-sm text-[#2D8EC5]">0{active + 1} / 0{CHAPTERS.length}</span>
                                <span aria-hidden className="flex flex-1 gap-1">
                                    {CHAPTERS.map((c, i) => (
                                        <span key={c.title} className="h-[3px] flex-1 overflow-hidden rounded-full bg-[#E2E7EC]">
                                            <span className="block h-full origin-left bg-[#2D8EC5]" style={{ transform: `scaleX(${i <= active ? 1 : wipes[i]})` }} />
                                        </span>
                                    ))}
                                </span>
                            </div>
                            <motion.div key={chapter.title} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, ease }} className="flex flex-col gap-3">
                                <h3 className="text-xl font-medium text-[#2E3033] sm:text-2xl">{chapter.title}</h3>
                                <p className="text-sm font-light leading-[1.6] text-[#55595E] sm:text-base">{chapter.text}</p>
                                {chapter.services && <ServiceLinks services={chapter.services} className="pt-1" />}
                            </motion.div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}

/* ----------------------------------------------------------- landscape -- */

// Depth shading: lightest at the top of the landscape, the site's navy at
// the core.
const LAYER_TONES = [
    { bg: "#EAF4FB", text: "#00223D", sub: "#1c5f85" },
    { bg: "#D3E7F4", text: "#00223D", sub: "#1c5f85" },
    { bg: "#A9CDE6", text: "#00223D", sub: "#1c5f85" },
    { bg: "#4F8FBF", text: "#ffffff", sub: "rgba(255,255,255,0.8)" },
    { bg: "#1C5F85", text: "#ffffff", sub: "rgba(255,255,255,0.8)" },
    { bg: "#00223D", text: "#ffffff", sub: "rgba(255,255,255,0.75)" },
];

export function Landscape() {
    const [activeId, setActiveId] = useState("core");
    return (
        <section id="sap-landscape" className={`w-full scroll-mt-[68px] bg-white ${pad} py-16 sm:py-20`}>
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-16">
                <div className="flex flex-col gap-8 lg:col-span-5">
                    <div className="flex flex-col gap-3">
                        <h2 className="text-2xl font-medium leading-tight text-[#2E3033] sm:text-[32px]">
                            Thirteen SAP services, <span className="text-[#2D8EC5]">across every layer</span> of your landscape
                        </h2>
                        <p className="text-base font-light leading-[1.5] text-[#55595E] sm:text-lg">
                            Select a layer to see what it carries and which of our services work there.
                        </p>
                    </div>

                    {/* Selected layer (desktop; phones show it under the stack) */}
                    <div className="hidden border-t border-[#C9CFD6] pt-6 lg:block">
                        <LayerDetails activeId={activeId} />
                    </div>
                </div>

                <div className="flex flex-col gap-8 lg:col-span-7">
                    <ol className="flex flex-col gap-1.5 lg:sticky lg:top-28" aria-label="Layers of an SAP landscape">
                        {LAYERS.map((layer, index) => {
                            const tone = LAYER_TONES[index];
                            const isActive = layer.id === activeId;
                            return (
                                <li key={layer.id}>
                                    <button
                                        type="button"
                                        onMouseEnter={() => setActiveId(layer.id)}
                                        onFocus={() => setActiveId(layer.id)}
                                        onClick={() => setActiveId(layer.id)}
                                        aria-pressed={isActive}
                                        style={{ backgroundColor: tone.bg, color: tone.text }}
                                        className={`flex min-h-16 w-full items-center justify-between gap-4 rounded-ui-md px-5 text-left outline-offset-2 transition-[box-shadow,opacity] duration-300 ease-[cubic-bezier(.16,1,.3,1)] sm:px-6 ${isActive
                                            ? "shadow-[0_12px_28px_-14px_rgba(0,34,61,0.55)] ring-2 ring-[#2D8EC5] ring-offset-2"
                                            : "opacity-90 hover:opacity-100"
                                            }`}
                                    >
                                        <span className="text-base font-medium sm:text-lg">{layer.name}</span>
                                        <span className="shrink-0 text-sm" style={{ color: tone.sub }}>
                                            {layer.services.length} {layer.services.length === 1 ? "service" : "services"}
                                        </span>
                                    </button>
                                </li>
                            );
                        })}
                    </ol>

                    <div className="lg:hidden">
                        <LayerDetails activeId={activeId} />
                    </div>
                </div>
            </div>
        </section>
    );
}

// Every layer's detail is rendered in the same grid cell and only the
// selected one is shown, so the box is always as tall as the longest list and
// switching layers never changes the page height under the pointer.
function LayerDetails({ activeId }) {
    return (
        <div className="grid">
            {LAYERS.map((layer) => {
                const isActive = layer.id === activeId;
                return (
                    <div
                        key={layer.id}
                        aria-hidden={!isActive}
                        className={`col-start-1 row-start-1 flex flex-col gap-4 transition-[opacity,transform] duration-300 ease-[cubic-bezier(.16,1,.3,1)] ${isActive ? "visible translate-y-0 opacity-100" : "invisible translate-y-2 opacity-0"
                            }`}
                    >
                        <LayerDetail layer={layer} />
                    </div>
                );
            })}
        </div>
    );
}

function LayerDetail({ layer }) {
    return (
        <>
            <h3 className="text-xl font-medium text-[#0061AF]">{layer.name}</h3>
            <p className="text-base font-light leading-[1.6] text-[#55595E]">{layer.text}</p>
            <ul className="flex flex-col">
                {layer.services.map((service) => (
                    <li key={service.name}>
                        <Link href={service.href} className="group flex items-center justify-between gap-4 border-b border-[#E2E7EC] py-3 text-base text-[#2E3033] transition-colors hover:text-[#0061AF] sm:text-lg">
                            {service.name}
                            <ArrowRight aria-hidden strokeWidth={1.5} className="size-5 shrink-0 text-[#2D8EC5] transition-transform duration-300 group-hover:translate-x-1" />
                        </Link>
                    </li>
                ))}
            </ul>
        </>
    );
}
