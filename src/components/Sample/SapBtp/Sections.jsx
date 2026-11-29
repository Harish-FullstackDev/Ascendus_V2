"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import heroBg from "@/assets/Services/Azure/why-azure.webp";
import capabilitiesImg from "@/assets/Services/SapConversionEccToS4hana/hero.webp";
import CleanCoreDiagram from "./CleanCoreDiagram";

const pad = "px-8 sm:px-[64px]";

// Hero background for the shared sticky hero: the skybridge photo under the
// site's top-down scrim.
export function HeroBackground() {
    return (
        <div className="relative h-full w-full overflow-hidden bg-black">
            <Image src={heroBg} alt="" fill priority sizes="100vw" className="object-cover object-[50%_70%]" />
            <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/50 to-black/20" />
        </div>
    );
}

const button = "inline-flex min-h-12 items-center justify-center gap-2 rounded-ui-sm px-6 py-2.5 text-center text-lg leading-snug font-normal transition-[background-color,color,transform] duration-300 hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98]";

// Hero copy: breadcrumb and rule in place of an eyebrow, then the playbook's
// headline, introduction and the two actions.
export function HeroText() {
    const reduce = useReducedMotion();
    return (
        <div className={`absolute inset-x-0 top-[16%] sm:top-[21%] ${pad}`}>
            <motion.div
                initial={reduce ? false : { opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                className="w-full max-w-[1057px]"
            >
                <nav aria-label="Breadcrumb" className="text-sm sm:text-base text-white/80">
                    <Link href="/services/" className="hover:text-white">Services</Link>
                    <span aria-hidden className="px-2 text-white/40">/</span>
                    <Link href="/sample/services/sap/" className="hover:text-white">SAP</Link>
                    <span aria-hidden className="px-2 text-white/40">/</span>
                    <span aria-current="page" className="text-white">SAP BTP</span>
                </nav>
                <div className="mt-3 h-px w-full bg-white/40" />
                <h1 className="mt-6 text-[28px] font-medium capitalize leading-tight text-white sm:text-4xl lg:text-5xl">
                    Extend your SAP landscape with <span className="text-[#68C2F2]">purpose-built</span> innovation.
                </h1>
                <p className="mt-6 max-w-[680px] text-base font-normal leading-relaxed text-white/90 sm:text-xl">
                    Point-to-point integrations, core customisation and manual workflows slow SAP down. We assess where
                    SAP Business Technology Platform can take that load off the core.
                </p>
                <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:gap-4">
                    <Link href="/contact/" className={`${button} bg-[#0061AF] text-white hover:bg-[#004174]`}>
                        Explore an SAP BTP use case
                    </Link>
                    <a href="#clean-core" className={`${button} border border-white/60 text-white hover:bg-white hover:text-[#00223D]`}>
                        See the clean-core view
                    </a>
                </div>
            </motion.div>
        </div>
    );
}

// The dealt moment: the playbook's one-line introduction set large. It rests
// at half ink and turns to full ink word by word as it crosses the middle of
// the screen, the key phrase in the accent blue; scrolling back reverses it.
const STATEMENT = "Enterprise extensions should solve real process problems without unnecessary core complexity.";

// Props: `text`, and `accent`, the word where the accent-blue phrase starts
// (every word from there to the end turns blue).
export function Statement({ text = STATEMENT, accent = "without" }) {
    const ref = useRef(null);
    const [lit, setLit] = useState(0);
    const words = text.split(" ");
    const ACCENT_FROM = words.indexOf(accent);

    useEffect(() => {
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
            setLit(words.length);
            return undefined;
        }
        let frame = 0;
        const update = () => {
            frame = 0;
            const node = ref.current;
            if (!node) return;
            const rect = node.getBoundingClientRect();
            const mid = window.innerHeight * 0.55;
            // 0 when the block's top reaches the middle, 1 when its bottom does.
            const progress = Math.min(1, Math.max(0, (mid - rect.top) / Math.max(1, rect.height)));
            setLit(Math.round(progress * words.length));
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
    }, [words.length]);

    return (
        <section className={`w-full bg-white ${pad} py-20 sm:py-28`}>
            <p ref={ref} className="max-w-[1100px] text-[28px] font-medium leading-[1.25] tracking-[-0.01em] sm:text-[40px] lg:text-[48px]">
                {words.map((word, i) => {
                    const on = i < lit;
                    const isAccent = ACCENT_FROM !== -1 && i >= ACCENT_FROM;
                    return (
                        <span
                            key={i}
                            className="transition-colors duration-300"
                            style={{ color: on ? (isAccent ? "#2D8EC5" : "#2E3033") : "rgba(46,48,51,0.42)" }}
                        >
                            {word}
                            {i < words.length - 1 ? " " : ""}
                        </span>
                    );
                })}
            </p>
        </section>
    );
}

// Light grey band holding the Today / With SAP BTP diagram (middle sections
// stay on white or #F3F6F9; only the hero, CTA and footer are dark).
export function CleanCore() {
    return (
        <section id="clean-core" className={`w-full scroll-mt-[68px] bg-[#F3F6F9] ${pad} py-16 sm:py-20`}>
            <div className="flex flex-col gap-10">
                <div className="flex max-w-[760px] flex-col gap-3">
                    <h2 className="text-2xl font-medium text-[#2E3033] sm:text-[32px] leading-tight">
                        Keep the core clean. <span className="text-[#2D8EC5]">Build beside it.</span>
                    </h2>
                    <p className="text-base font-light leading-[1.5] text-[#55595E] sm:text-lg">
                        The same six connections, drawn twice. Switch views to see what moves out of SAP S/4HANA when
                        integration, extensions and workflow run on SAP BTP.
                    </p>
                </div>
                <CleanCoreDiagram />
            </div>
        </section>
    );
}

// Problem to capability: the four problems the playbook names, each matched to
// the BTP capability that addresses it.
const MATRIX = [
    {
        problem: "Point-to-point integrations",
        cost: "Every new system adds another fragile link into the core, and nobody owns the whole picture.",
        capability: "Integration",
        answer: "Connections designed and monitored in one integration layer.",
    },
    {
        problem: "Excessive core customisation",
        cost: "Custom code inside SAP makes each upgrade slower, riskier and more expensive.",
        capability: "Extension use cases",
        answer: "New requirements built as extensions beside the core.",
    },
    {
        problem: "Disconnected applications",
        cost: "Teams re-key the same data between SAP and the tools they use every day.",
        capability: "Application integration",
        answer: "Applications that read and update SAP data in one flow.",
    },
    {
        problem: "Manual workflows",
        cost: "Approvals and hand-offs move by email and spreadsheet, outside any system.",
        capability: "Workflow",
        answer: "Approvals and hand-offs that run across systems, with a record.",
    },
];

export function Matrix() {
    return (
        <section className={`w-full bg-[#F3F6F9] ${pad} py-16 sm:py-20`}>
            <div className="flex flex-col gap-10 sm:gap-12">
                <div className="flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between lg:gap-16">
                    <h2 className="max-w-[640px] text-2xl font-medium leading-tight text-[#2E3033] sm:text-[32px]">
                        Four problems a <span className="text-[#2D8EC5]">BTP assessment</span> starts with
                    </h2>
                    <p className="max-w-[520px] text-base font-light leading-[1.5] text-[#55595E] sm:text-lg">
                        We assess where platform services can support integration, extension, workflow or application needs
                        within your architecture, and where they would only add complexity.
                    </p>
                </div>

                <div role="table" aria-label="Problems and the BTP capability for each" className="flex flex-col">
                    <div role="row" className="hidden grid-cols-[1.1fr_1.4fr_1.4fr] gap-10 border-b border-[#C9CFD6] pb-3 text-sm font-medium text-[#55595E] lg:grid">
                        <span role="columnheader">The problem</span>
                        <span role="columnheader">What it costs</span>
                        <span role="columnheader">Where BTP helps</span>
                    </div>
                    {MATRIX.map((row) => (
                        <div
                            key={row.problem}
                            role="row"
                            className="group grid grid-cols-1 gap-3 border-b border-[#C9CFD6] py-6 transition-colors duration-300 hover:bg-white lg:grid-cols-[1.1fr_1.4fr_1.4fr] lg:gap-10 lg:px-4 lg:-mx-4 lg:rounded-ui-sm"
                        >
                            <span role="cell" className="text-lg font-medium text-[#2E3033] sm:text-xl">{row.problem}</span>
                            <span role="cell" className="text-base font-light leading-[1.5] text-[#55595E]">{row.cost}</span>
                            <span role="cell" className="flex flex-col gap-1">
                                <span className="text-base font-medium text-[#0061AF]">{row.capability}</span>
                                <span className="text-base font-light leading-[1.5] text-[#55595E]">{row.answer}</span>
                            </span>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}

// The six capabilities from the playbook, as the site's +/- list beside a photo.
const CAPABILITIES = [
    { name: "BTP assessment", text: "A review of your landscape that shows where platform services fit, where they do not, and what to do first." },
    { name: "Integration", text: "Interfaces between SAP and the systems around it, moved off point-to-point links and onto one managed layer." },
    { name: "Extension use cases", text: "Requirements that would otherwise become custom code, scoped and built as extensions beside the core." },
    { name: "Workflow", text: "Approval and hand-off steps that today run on email, designed to run across systems instead." },
    { name: "Application integration", text: "The applications your teams already use, exchanging data with SAP without re-keying." },
    { name: "Architecture", text: "How SAP S/4HANA, BTP and the wider estate fit together, documented so the next change is easier." },
];

function ToggleIcon({ open }) {
    return (
        <span aria-hidden className="relative grid size-8 shrink-0 place-items-center rounded-full border border-[#2D8EC5] text-[#2D8EC5] transition-colors duration-300 group-hover:bg-[#2D8EC5] group-hover:text-white">
            <span className="absolute h-[1.5px] w-3 bg-current" />
            <span className={`absolute h-3 w-[1.5px] bg-current transition-transform duration-300 ${open ? "scale-y-0" : "scale-y-100"}`} />
        </span>
    );
}

// Props: `items` ({ name, text }), `title` and `highlight` (the heading and its
// blue phrase), `image` and `alt`, and `bg`.
export function Capabilities({
    items: CAPS = CAPABILITIES,
    title = "What an SAP BTP ",
    highlight = "engagement covers",
    image = capabilitiesImg,
    alt = "Two engineers reviewing a server rack in a data centre",
    bg = "bg-[#F3F6F9]",
}) {
    const [open, setOpen] = useState(0);
    return (
        <section className={`w-full ${bg} ${pad} py-16 sm:py-20`}>
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-16">
                <div className="flex flex-col gap-6 lg:col-span-5">
                    <h2 className="text-2xl font-medium leading-tight text-[#2E3033] sm:text-[32px]">
                        {title}<span className="text-[#2D8EC5]">{highlight}</span>
                    </h2>
                    <div className="relative hidden aspect-[4/3] w-full overflow-hidden rounded-ui-lg bg-[#565656] sm:block">
                        <Image
                            src={image}
                            alt={alt}
                            fill
                            sizes="(min-width: 1024px) 40vw, 100vw"
                            className="object-cover transition-transform duration-700 hover:scale-[1.03]"
                        />
                    </div>
                </div>

                <ul className="flex flex-col border-t border-[#C9CFD6] lg:col-span-7">
                    {CAPS.map((item, index) => {
                        const isOpen = open === index;
                        return (
                            <li key={item.name} className="border-b border-[#C9CFD6]">
                                <button
                                    type="button"
                                    onClick={() => setOpen(isOpen ? -1 : index)}
                                    aria-expanded={isOpen}
                                    className="group flex w-full items-center justify-between gap-6 py-5 text-left"
                                >
                                    <span className={`text-lg font-medium transition-colors sm:text-xl ${isOpen ? "text-[#0061AF]" : "text-[#2E3033] group-hover:text-[#0061AF]"}`}>
                                        {item.name}
                                    </span>
                                    <ToggleIcon open={isOpen} />
                                </button>
                                <div className={`grid transition-[grid-template-rows] duration-500 ease-[cubic-bezier(.16,1,.3,1)] ${isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}>
                                    <p className="overflow-hidden pr-14 text-base font-light leading-[1.6] text-[#55595E] sm:text-lg">
                                        <span className="block pb-6">{item.text}</span>
                                    </p>
                                </div>
                            </li>
                        );
                    })}
                </ul>
            </div>
        </section>
    );
}
