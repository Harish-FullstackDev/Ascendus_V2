"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { m as motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Check, Plus } from "lucide-react";
import { ICONS } from "./icons";

// Shared sections for the service-category overview pages (E-Invoicing,
// Microsoft & Cloud, Digital Engineering, Digital Transformation). They follow
// the blueprint's standard service page template, in order: breadcrumb and
// hero, challenges, approach and capabilities, service offerings, outcomes,
// technologies, industries, delivery methodology, related services and case
// studies, FAQ, and the closing consultation call.
//
// Every section renders finished at rest (no scroll-in reveals). Each one
// takes a `bg` class so the page can alternate the two light grounds.

export const pad = "px-6 sm:px-[64px]";
const sectionY = "py-16 sm:py-20";
const ease = [0.16, 1, 0.3, 1];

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
    return <p className={`text-base font-light leading-[1.6] text-[#55595E] sm:text-lg ${className}`}>{children}</p>;
}

// Heading on the left, lead paragraph on the right (stacked on phones).
function SplitHeader({ title, lead }) {
    return (
        <div className="grid grid-cols-1 items-start gap-4 lg:grid-cols-12 lg:gap-12">
            <Heading accent={title.accent} after={title.after} className="lg:col-span-5">
                {title.text}
            </Heading>
            {lead && <Lead className="max-w-[640px] lg:col-span-7">{lead}</Lead>}
        </div>
    );
}

/* ---------------------------------------------------------------- hero -- */

export function HeroBackground({ src, position = "object-center" }) {
    return (
        <div className="relative h-full w-full overflow-hidden bg-black">
            <Image src={src} alt="" fill priority sizes="100vw" className={`object-cover ${position}`} />
            <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/55 to-black/30" />
        </div>
    );
}

const button =
    "inline-flex min-h-12 items-center justify-center gap-2 rounded-ui-sm px-6 py-2.5 text-center text-lg leading-snug font-normal transition-[background-color,color,transform] duration-300 hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98]";

// Props: `crumb` (this page's breadcrumb label), `title`, `accent`, `intro`,
// `primary` and `secondary` ({ label, href }).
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

/* ---------------------------------------------------------- challenges -- */

// `items`: { icon, title, text }. Laid out in a ruled grid of three columns.
export function Challenges({ title, lead, items, bg }) {
    return (
        <section className={`w-full ${bg} ${pad} ${sectionY}`}>
            <div className="flex flex-col gap-10 sm:gap-14">
                <SplitHeader title={title} lead={lead} />
                <ul className="grid grid-cols-1 border-t border-[#C9CFD6] sm:grid-cols-2 lg:grid-cols-3">
                    {items.map((item, index) => {
                        const Icon = ICONS[item.icon];
                        return (
                            <li
                                key={item.title}
                                className={`flex flex-col gap-4 border-b border-[#C9CFD6] py-8 sm:py-10 sm:pr-10 ${index % 3 !== 0 ? "lg:border-l lg:pl-10" : ""} ${index % 2 === 1 ? "sm:max-lg:border-l sm:max-lg:pl-10" : ""}`}
                            >
                                <Icon aria-hidden strokeWidth={1.25} className="size-8 text-[#2D8EC5] sm:size-10" />
                                <h3 className="text-xl font-medium text-[#2E3033] sm:text-2xl">{item.title}</h3>
                                <p className="text-base font-light leading-[1.6] text-[#55595E] sm:text-lg">{item.text}</p>
                            </li>
                        );
                    })}
                </ul>
            </div>
        </section>
    );
}

/* ------------------------------------------------------------ approach -- */

// Photograph on the left; the solution story, the capability checklist and an
// optional note (e.g. regulatory context with its sources) on the right.
export function Approach({ title, story, capabilities, image, alt, note, bg }) {
    return (
        <section className={`w-full ${bg} ${pad} ${sectionY}`}>
            <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-16">
                <div className="relative aspect-[4/3] w-full overflow-hidden rounded-ui-lg bg-[#565656] lg:col-span-5 lg:aspect-[4/5]">
                    <Image src={image} alt={alt} fill sizes="(min-width: 1024px) 40vw, 100vw" className="object-cover" />
                </div>
                <div className="flex flex-col gap-8 lg:col-span-7">
                    <div className="flex flex-col gap-4">
                        <Heading accent={title.accent} after={title.after}>{title.text}</Heading>
                        {story.map((paragraph) => (
                            <Lead key={paragraph}>{paragraph}</Lead>
                        ))}
                    </div>
                    <div className="flex flex-col gap-4">
                        <h3 className="text-lg font-medium text-[#2E3033] sm:text-xl">Capabilities we bring</h3>
                        <ul className="grid grid-cols-1 gap-x-8 sm:grid-cols-2">
                            {capabilities.map((capability) => (
                                <li key={capability} className="flex items-start gap-3 border-b border-[#D5DBE1] py-3 text-base text-[#2E3033]">
                                    <Check aria-hidden strokeWidth={2} className="mt-0.5 size-5 shrink-0 text-[#0061AF]" />
                                    {capability}
                                </li>
                            ))}
                        </ul>
                    </div>
                    {note && (
                        <aside className="flex flex-col gap-3 rounded-ui-md border border-[#C9CFD6] bg-white p-5 sm:p-6">
                            <h3 className="text-base font-medium text-[#2E3033]">{note.title}</h3>
                            <ul className="flex flex-col gap-3">
                                {note.points.map((point) => (
                                    <li key={point.text} className="text-sm leading-[1.6] text-[#2E3033] sm:text-base">
                                        {point.text}
                                        {point.source && <span className="text-[#55595E]"> Source: {point.source}.</span>}
                                    </li>
                                ))}
                            </ul>
                            {note.footer && <p className="text-sm leading-[1.6] text-[#55595E]">{note.footer}</p>}
                        </aside>
                    )}
                </div>
            </div>
        </section>
    );
}

/* ----------------------------------------------------------- offerings -- */

// The page's main moment: the category's services as an index. On desktop the
// list sits on the left and the selected service opens in the panel on the
// right (hover, focus or click). Phones show every service as a full card.
// `items`: { name, href, summary, problems[], capabilities[] }. `more`:
// optional { label, links: [{ name, href }] } for related pages outside the
// core list.
export function Offerings({ id = "services", title, lead, items, more, bg }) {
    const [active, setActive] = useState(0);

    return (
        <section id={id} className={`w-full scroll-mt-[68px] ${bg} ${pad} ${sectionY}`}>
            <div className="flex flex-col gap-10 sm:gap-14">
                <SplitHeader title={title} lead={lead} />

                {/* Desktop index */}
                <div className="hidden grid-cols-12 items-start gap-12 lg:grid">
                    <ol className="col-span-5 flex flex-col border-t border-[#C9CFD6]">
                        {items.map((item, index) => {
                            const isActive = index === active;
                            return (
                                <li key={item.href}>
                                    <button
                                        type="button"
                                        onMouseEnter={() => setActive(index)}
                                        onFocus={() => setActive(index)}
                                        onClick={() => setActive(index)}
                                        aria-pressed={isActive}
                                        className={`relative flex min-h-16 w-full items-center gap-5 border-b border-[#C9CFD6] py-4 pl-5 pr-4 text-left transition-colors duration-300 ${isActive ? "bg-[#F3F6F9]" : "hover:bg-[#F3F6F9]/60"}`}
                                    >
                                        <span className={`flex-1 text-lg ${isActive ? "font-medium text-[#00223D]" : "text-[#2E3033]"}`}>{item.name}</span>
                                        <ArrowRight aria-hidden strokeWidth={1.5} className={`size-5 shrink-0 transition-[opacity,transform] duration-300 ${isActive ? "translate-x-0 text-[#0061AF] opacity-100" : "-translate-x-1 opacity-0"}`} />
                                    </button>
                                </li>
                            );
                        })}
                    </ol>

                    {/* All panels share one grid cell, so the box is as tall as
                        the longest one and never jumps between services. */}
                    <div className="sticky top-28 col-span-7 grid rounded-ui-lg border border-[#C9CFD6] bg-white">
                        {items.map((item, index) => (
                            <div
                                key={item.href}
                                aria-hidden={index !== active}
                                className={`col-start-1 row-start-1 transition-[opacity,transform] duration-300 ease-[cubic-bezier(.16,1,.3,1)] ${index === active ? "visible translate-y-0 opacity-100" : "invisible translate-y-2 opacity-0"}`}
                            >
                                <OfferingDetail item={item} index={index} total={items.length} />
                            </div>
                        ))}
                    </div>
                </div>

                {/* Phones and tablets */}
                <ol className="flex flex-col gap-4 lg:hidden">
                    {items.map((item, index) => (
                        <li key={item.href} className="rounded-ui-lg border border-[#C9CFD6] bg-white">
                            <OfferingDetail item={item} index={index} total={items.length} />
                        </li>
                    ))}
                </ol>

                {more && (
                    <div className="flex flex-col gap-3 border-t border-[#C9CFD6] pt-6 sm:flex-row sm:items-center sm:gap-6">
                        <p className="shrink-0 text-base text-[#55595E]">{more.label}</p>
                        <ul className="flex flex-wrap gap-2">
                            {more.links.map((link) => (
                                <li key={link.href}>
                                    <Link
                                        href={link.href}
                                        className="inline-flex min-h-11 items-center rounded-ui-sm border border-[#2d8ec5]/50 bg-white px-4 text-sm text-[#1c5f85] transition-colors duration-300 hover:border-[#2D8EC5] hover:bg-[#2D8EC5] hover:text-white"
                                    >
                                        {link.name}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>
                )}
            </div>
        </section>
    );
}

function OfferingDetail({ item, index, total }) {
    return (
        <div className="flex flex-col gap-6 p-6 sm:p-8 xl:p-10">
            <div className="flex flex-col gap-3">
                <h3 className="text-xl font-medium text-[#2E3033] sm:text-2xl">{item.name}</h3>
                <p className="text-base font-light leading-[1.6] text-[#55595E] sm:text-lg">{item.summary}</p>
            </div>
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                <div className="flex flex-col gap-3">
                    <h4 className="text-sm font-medium text-[#2E3033]">Problems it addresses</h4>
                    <ul className="flex flex-col gap-2">
                        {item.problems.map((problem) => (
                            <li key={problem} className="flex items-start gap-3 text-base leading-[1.5] text-[#2E3033]">
                                <span aria-hidden className="mt-[9px] size-[6px] shrink-0 bg-[#2D8EC5]" />
                                {problem}
                            </li>
                        ))}
                    </ul>
                </div>
                <div className="flex flex-col gap-3">
                    <h4 className="text-sm font-medium text-[#2E3033]">What the work covers</h4>
                    <ul className="flex flex-wrap gap-2">
                        {item.capabilities.map((capability) => (
                            <li key={capability} className="rounded-[4px] bg-[#E8F1FA] px-2.5 py-1 text-sm text-[#00467F]">
                                {capability}
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
            <Link
                href={item.href}
                className="group inline-flex min-h-11 items-center gap-2 self-start text-base font-medium text-[#0061AF] hover:text-[#00223D]"
            >
                Explore {item.name}
                <ArrowRight aria-hidden strokeWidth={1.75} className="size-5 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
        </div>
    );
}

/* ------------------------------------------------------------ outcomes -- */

// Before and after, row by row. `rows`: { area, before, after }.
export function Outcomes({ title, lead, rows, bg }) {
    return (
        <section className={`w-full ${bg} ${pad} ${sectionY}`}>
            <div className="flex flex-col gap-10 sm:gap-14">
                <SplitHeader title={title} lead={lead} />
                <div className="overflow-hidden rounded-ui-lg border border-[#C9CFD6] bg-white">
                    <div className="hidden grid-cols-12 border-b border-[#C9CFD6] bg-[#00223D] text-sm text-white md:grid">
                        <p className="col-span-3 px-6 py-4">Area</p>
                        <p className="col-span-4 px-6 py-4">Where many teams start</p>
                        <p className="col-span-5 px-6 py-4">What the work aims for</p>
                    </div>
                    <ul>
                        {rows.map((row) => (
                            <li key={row.area} className="grid grid-cols-1 border-b border-[#E2E7EC] last:border-b-0 md:grid-cols-12">
                                <p className="px-6 pt-5 text-base font-medium text-[#2E3033] md:col-span-3 md:py-5">{row.area}</p>
                                <p className="px-6 pt-2 text-base font-light leading-[1.6] text-[#55595E] md:col-span-4 md:py-5">
                                    <span className="text-sm text-[#55595E] md:hidden">Today: </span>
                                    {row.before}
                                </p>
                                <p className="flex items-start gap-3 px-6 pb-5 pt-2 text-base leading-[1.6] text-[#2E3033] md:col-span-5 md:py-5 md:bg-[#F7FAFC]">
                                    <Check aria-hidden strokeWidth={2} className="mt-1 size-4 shrink-0 text-[#1C7A4A]" />
                                    {row.after}
                                </p>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
        </section>
    );
}

/* -------------------------------------------------------- technologies -- */

// `groups`: { name, text, items[] }. Each platform is a plain name tile: no
// vendor logos, which would read as partner badges we have not been granted.
export function Technologies({ title, lead, groups, footnote, bg }) {
    return (
        <section className={`w-full ${bg} ${pad} ${sectionY}`}>
            <div className="flex flex-col gap-10 sm:gap-14">
                <SplitHeader title={title} lead={lead} />
                <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                    {groups.map((group) => {
                        const Icon = ICONS[group.icon];
                        return (
                            <div key={group.name} className="flex flex-col gap-5 rounded-ui-lg border border-[#C9CFD6] bg-white p-6 sm:p-8">
                                <div className="flex items-start gap-4">
                                    <span className="flex size-11 shrink-0 items-center justify-center rounded-ui-sm bg-[#E8F1FA]">
                                        <Icon aria-hidden strokeWidth={1.5} className="size-6 text-[#0061AF]" />
                                    </span>
                                    <div className="flex flex-col gap-1">
                                        <h3 className="text-lg font-medium text-[#2E3033] sm:text-xl">{group.name}</h3>
                                        <p className="text-base font-light leading-[1.5] text-[#55595E]">{group.text}</p>
                                    </div>
                                </div>
                                <ul className="flex flex-wrap gap-2">
                                    {group.items.map((name) => (
                                        <li key={name} className="rounded-ui-sm border border-[#D5DBE1] bg-[#F7FAFC] px-3 py-2 text-sm text-[#2E3033]">
                                            {name}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        );
                    })}
                </div>
                {footnote && <p className="text-sm leading-[1.6] text-[#55595E]">{footnote}</p>}
            </div>
        </section>
    );
}

/* ---------------------------------------------------------- industries -- */

// `items`: { icon, name, text }.
export function Industries({ title, lead, items, bg }) {
    return (
        <section className={`w-full ${bg} ${pad} ${sectionY}`}>
            <div className="flex flex-col gap-10 sm:gap-14">
                <SplitHeader title={title} lead={lead} />
                <ul className="grid grid-cols-1 gap-px overflow-hidden rounded-ui-lg border border-[#C9CFD6] bg-[#C9CFD6] sm:grid-cols-2 lg:grid-cols-3">
                    {items.map((item) => {
                        const Icon = ICONS[item.icon];
                        return (
                            <li key={item.name} className="flex flex-col gap-3 bg-white p-6 sm:p-8">
                                <div className="flex items-center gap-3">
                                    <Icon aria-hidden strokeWidth={1.5} className="size-6 shrink-0 text-[#0061AF]" />
                                    <h3 className="text-lg font-medium text-[#2E3033]">{item.name}</h3>
                                </div>
                                <p className="text-base font-light leading-[1.6] text-[#55595E]">{item.text}</p>
                            </li>
                        );
                    })}
                </ul>
            </div>
        </section>
    );
}

/* --------------------------------------------------------- methodology -- */

// Six stages on one line (two rows of three on tablets, a list on phones).
// `steps`: { name, text, output }.
export function Methodology({ title, lead, steps, bg }) {
    return (
        <section className={`w-full ${bg} ${pad} ${sectionY}`}>
            <div className="flex flex-col gap-10 sm:gap-14">
                <SplitHeader title={title} lead={lead} />
                <ol className="grid grid-cols-1 gap-x-6 gap-y-10 md:grid-cols-3 xl:grid-cols-6">
                    {steps.map((step, index) => (
                        <li key={step.name} className="flex flex-col gap-3">
                            <div className="flex items-center gap-3">
                                <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-[#0061AF] text-sm font-medium text-white">
                                    {index + 1}
                                </span>
                                <span aria-hidden className={`h-px flex-1 ${index === steps.length - 1 ? "bg-transparent" : "bg-[#9FB4C7]"}`} />
                            </div>
                            <h3 className="text-lg font-medium text-[#2E3033]">{step.name}</h3>
                            <p className="text-base font-light leading-[1.6] text-[#55595E]">{step.text}</p>
                            <p className="mt-auto border-t border-[#D5DBE1] pt-3 text-sm leading-[1.5] text-[#2E3033]">
                                <span className="text-[#55595E]">You receive: </span>
                                {step.output}
                            </p>
                        </li>
                    ))}
                </ol>
            </div>
        </section>
    );
}

/* ------------------------------------------------------------- related -- */

// Related service categories on the left, case studies on the right. When
// no published case study fits, `caseFallback` stands in so the column never
// invents one.
export function Related({ title, services, cases, caseFallback, bg }) {
    return (
        <section className={`w-full ${bg} ${pad} ${sectionY}`}>
            <div className="flex flex-col gap-10 sm:gap-14">
                <Heading accent={title.accent} after={title.after}>{title.text}</Heading>
                <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-16">
                    <div className="flex flex-col gap-4 lg:col-span-5">
                        <h3 className="text-lg font-medium text-[#2E3033] sm:text-xl">Related services</h3>
                        <ul className="flex flex-col border-t border-[#C9CFD6]">
                            {services.map((service) => (
                                <li key={service.href}>
                                    <Link href={service.href} className="group flex items-start justify-between gap-4 border-b border-[#C9CFD6] py-5">
                                        <span className="flex flex-col gap-1">
                                            <span className="text-lg text-[#2E3033] transition-colors group-hover:text-[#0061AF]">{service.name}</span>
                                            <span className="text-base font-light leading-[1.5] text-[#55595E]">{service.text}</span>
                                        </span>
                                        <ArrowRight aria-hidden strokeWidth={1.5} className="mt-1 size-5 shrink-0 text-[#2D8EC5] transition-transform duration-300 group-hover:translate-x-1" />
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div className="flex flex-col gap-4 lg:col-span-7">
                        <h3 className="text-lg font-medium text-[#2E3033] sm:text-xl">Case studies</h3>
                        {cases.length > 0 ? (
                            <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                                {cases.map((study) => (
                                    <li key={study.slug}>
                                        <Link href={`/case-studies/${study.slug}/`} className="group flex h-full flex-col overflow-hidden rounded-ui-lg border border-[#C9CFD6] bg-white">
                                            <span className="relative block aspect-[16/9] overflow-hidden bg-[#565656]">
                                                <Image src={study.cover_image} alt="" fill sizes="(min-width: 1024px) 28vw, (min-width: 640px) 50vw, 100vw" className="object-cover transition-transform duration-700 group-hover:scale-[1.03]" />
                                            </span>
                                            <span className="flex flex-1 flex-col gap-2 p-5">
                                                <span className="text-sm text-[#0061AF]">{study.category}</span>
                                                <span className="text-base font-medium leading-[1.4] text-[#2E3033] group-hover:text-[#0061AF]">{study.title}</span>
                                            </span>
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        ) : (
                            <div className="flex flex-col gap-4 rounded-ui-lg border border-[#C9CFD6] bg-white p-6 sm:p-8">
                                <p className="text-base leading-[1.6] text-[#2E3033] sm:text-lg">{caseFallback}</p>
                                <Link href="/case-studies/" className="group inline-flex min-h-11 items-center gap-2 self-start text-base font-medium text-[#0061AF] hover:text-[#00223D]">
                                    Browse all case studies
                                    <ArrowRight aria-hidden strokeWidth={1.75} className="size-5 transition-transform duration-300 group-hover:translate-x-1" />
                                </Link>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </section>
    );
}

/* ----------------------------------------------------------------- faq -- */

// Native <details> so every answer opens without script and stays in the page
// text for search engines. `items`: { q, a }.
export function Faq({ title, lead, items, bg }) {
    return (
        <section className={`w-full ${bg} ${pad} ${sectionY}`}>
            <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-16">
                <div className="flex flex-col gap-4 lg:col-span-4">
                    <Heading accent={title.accent} after={title.after}>{title.text}</Heading>
                    {lead && <Lead>{lead}</Lead>}
                </div>
                <ul className="flex flex-col border-t border-[#C9CFD6] lg:col-span-8">
                    {items.map((item) => (
                        <li key={item.q} className="border-b border-[#C9CFD6]">
                            <details className="group">
                                <summary className="flex min-h-16 cursor-pointer list-none items-center justify-between gap-6 py-5 text-left text-lg text-[#2E3033] [&::-webkit-details-marker]:hidden">
                                    <h3 className="font-medium">{item.q}</h3>
                                    <Plus aria-hidden strokeWidth={1.5} className="size-6 shrink-0 text-[#0061AF] transition-transform duration-300 group-open:rotate-45" />
                                </summary>
                                <p className="max-w-[760px] pb-6 text-base font-light leading-[1.7] text-[#55595E] sm:text-lg">{item.a}</p>
                            </details>
                        </li>
                    ))}
                </ul>
            </div>
        </section>
    );
}
