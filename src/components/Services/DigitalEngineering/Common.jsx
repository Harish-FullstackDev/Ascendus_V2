"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Minus, Plus } from "lucide-react";

// Shared pieces for the Digital Engineering sample pages (same family as the
// Custom Software sample): section padding, heading with its blue phrase, the
// light lead paragraph, the sticky-hero background and hero copy.

export const pad = "px-8 sm:px-[64px]";
export const ease = [0.16, 1, 0.3, 1];
export const section = `w-full ${pad} py-16 sm:py-20`;
export const shadow = "shadow-[0px_10px_28px_rgba(10,58,82,0.10)]";

export function Heading({ children, accent, after = "", className = "" }) {
    return (
        <h2 className={`text-2xl font-medium leading-tight text-[#2E3033] sm:text-[32px] ${className}`}>
            {children}
            <span className="text-[#2D8EC5]">{accent}</span>
            {after}
        </h2>
    );
}

export function Lead({ children, className = "" }) {
    return <p className={`text-base font-light leading-[1.5] text-[#55595E] sm:text-lg ${className}`}>{children}</p>;
}

// Small label above an illustration that marks its data as an example.
export function ExampleLabel({ children, className = "" }) {
    return <p className={`text-sm font-medium text-[#2E3033] ${className}`}>{children}</p>;
}

export function Photo({ src, alt, className = "", sizes = "(min-width: 1024px) 45vw, 100vw", position = "object-center" }) {
    return (
        <div className={`relative overflow-hidden rounded-ui-lg bg-[#565656] ${className}`}>
            <Image src={src} alt={alt} fill sizes={sizes} className={`object-cover ${position} transition-transform duration-700 hover:scale-[1.03]`} />
        </div>
    );
}

export function HeroBackground({ src, position = "object-center" }) {
    return (
        <div className="relative h-full w-full overflow-hidden bg-black">
            <Image src={src} alt="" fill priority sizes="100vw" className={`object-cover ${position}`} />
            <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/55 to-black/25" />
        </div>
    );
}

const button =
    "inline-flex min-h-12 items-center justify-center gap-2 rounded-ui-sm px-6 py-2.5 text-center text-lg leading-snug font-normal transition-[background-color,color,transform] duration-300 hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98]";

// Props: `crumb` (current page name), `title` + `accent` (+ optional `after`),
// `intro`, `primary` and `secondary` ({ label, href }).
export function HeroText({ crumb, title, accent, after = ".", intro, primary, secondary }) {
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
                    <Link href="/services/digital-engineering/" className="hover:text-white">Digital Engineering</Link>
                    <span aria-hidden className="px-2 text-white/40">/</span>
                    <span aria-current="page" className="text-white">{crumb}</span>
                </nav>
                <div className="mt-3 h-px w-full bg-white/40" />
                <h1 className="mt-6 text-[28px] font-medium capitalize leading-tight text-white sm:text-4xl lg:text-5xl">
                    {title}
                    <span className="text-[#68C2F2]">{accent}</span>
                    {after}
                </h1>
                <p className="mt-6 max-w-[680px] text-base font-normal leading-relaxed text-white/90 sm:text-xl">{intro}</p>
                <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:gap-4">
                    <Link href={primary.href} className={`${button} bg-[#0061AF] text-white hover:bg-[#004174]`}>
                        {primary.label}
                    </Link>
                    <a href={secondary.href} className={`${button} border border-white/60 text-white hover:bg-white hover:text-[#00223D]`}>
                        {secondary.label}
                    </a>
                </div>
            </motion.div>
        </div>
    );
}

// Squared status tag (never a pill).
export function Tag({ tone = "blue", children, className = "" }) {
    const tones = {
        blue: "bg-[#E8F1FA] text-[#0061AF]",
        green: "bg-[#E7F4EC] text-[#1C7A4A]",
        grey: "bg-[#EEF0F3] text-[#55595E]",
        amber: "bg-[#FDF3E3] text-[#8A5300]",
    };
    return <span className={`inline-block whitespace-nowrap rounded-[4px] px-2 py-0.5 text-xs font-medium ${tones[tone]} ${className}`}>{children}</span>;
}

// ---------------------------------------------------------------------------
// Template slots shared by every service page: related services and FAQ.
// ---------------------------------------------------------------------------

// Props: `items` ({ name, text, href }), `title` + `accent`, `lead`, `bg`.
// Case studies are added here once approved; none are invented.
export function RelatedServices({ items, title = "Related ", accent = "services", lead, bg = "bg-[#F3F6F9]" }) {
    return (
        <section className={`${section} ${bg}`}>
            <div className="flex flex-col gap-10">
                <div className="flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between lg:gap-16">
                    <Heading accent={accent} className="max-w-[560px]">{title}</Heading>
                    {lead && <Lead className="max-w-[540px]">{lead}</Lead>}
                </div>
                <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                    {items.map((s) => (
                        <li key={s.href}>
                            <Link
                                href={s.href}
                                className="group flex h-full flex-col gap-3 rounded-ui-md border border-[#D3DAE2] bg-white p-5 transition-[transform,border-color,box-shadow] duration-300 hover:-translate-y-0.5 hover:border-[#2D8EC5] hover:shadow-[0px_10px_28px_rgba(10,58,82,0.10)]"
                            >
                                <span className="flex items-start justify-between gap-4">
                                    <span className="text-lg font-medium leading-snug text-[#2E3033] transition-colors group-hover:text-[#0061AF]">{s.name}</span>
                                    <ArrowUpRight aria-hidden strokeWidth={1.75} className="size-5 shrink-0 text-[#2D8EC5] transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                                </span>
                                <span className="text-base font-light leading-[1.5] text-[#55595E]">{s.text}</span>
                            </Link>
                        </li>
                    ))}
                </ul>
            </div>
        </section>
    );
}

// Props: `items` ({ q, a }), `bg`.
export function Faq({ items, bg = "bg-white" }) {
    const [open, setOpen] = useState(0);
    return (
        <section className={`${section} ${bg}`}>
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-16">
                <div className="flex flex-col gap-3 lg:col-span-4">
                    <Heading accent="questions">Frequently asked </Heading>
                    <Lead>Something else on your mind? Ask it in the consultation.</Lead>
                </div>
                <ul className="flex flex-col border-t border-[#C9CFD6] lg:col-span-8">
                    {items.map((f, i) => {
                        const isOpen = open === i;
                        return (
                            <li key={f.q} className="border-b border-[#C9CFD6]">
                                <button type="button" aria-expanded={isOpen} onClick={() => setOpen(isOpen ? -1 : i)} className="group flex min-h-14 w-full items-center justify-between gap-6 py-4 text-left">
                                    <span className={`text-lg font-medium transition-colors sm:text-xl ${isOpen ? "text-[#0061AF]" : "text-[#2E3033] group-hover:text-[#0061AF]"}`}>{f.q}</span>
                                    <span aria-hidden className="grid size-8 shrink-0 place-items-center rounded-[6px] border border-[#2D8EC5] text-[#2D8EC5] transition-colors group-hover:bg-[#2D8EC5] group-hover:text-white">
                                        {isOpen ? <Minus className="size-4" /> : <Plus className="size-4" />}
                                    </span>
                                </button>
                                <div className={`grid transition-[grid-template-rows] duration-500 ease-[cubic-bezier(.16,1,.3,1)] ${isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}>
                                    <p className="overflow-hidden pr-14 text-base font-light leading-[1.6] text-[#55595E] sm:text-lg">
                                        <span className="block pb-6">{f.a}</span>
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
