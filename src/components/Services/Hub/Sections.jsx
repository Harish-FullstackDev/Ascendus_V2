"use client";

import { useId, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { m as motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Check } from "lucide-react";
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

export const pad = "px-8 sm:px-[64px]";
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

// Heading with the lead paragraph below it.
function SplitHeader({ title, lead }) {
    return (
        <div className="flex flex-col gap-4">
            <Heading accent={title.accent} after={title.after}>
                {title.text}
            </Heading>
            {lead && <Lead className="max-w-[767px]">{lead}</Lead>}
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
                                    <Check aria-hidden strokeWidth={2} className="mt-1 size-4 shrink-0 text-[#00794C]" />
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

// `groups`: { name, text, items[] }. `logos` (optional): { [item name]:
// "/path.svg" } adds the product mark inside its name tile. Keep the footnote
// saying the names and logos imply no partnership, so they never read as
// partner badges. Tags with a logo come first, each set in its data order.
export const withLogosFirst = (items, logos = {}) => [...items.filter((n) => logos[n]), ...items.filter((n) => !logos[n])];

// A group's optional `rows` (e.g. [3, 2]) breaks its tags into lines of that
// many tags; any left over go on a last line. Without it, one wrapping line.
const toRows = (items, rows) => {
    if (!rows) return [items];
    const out = [];
    let start = 0;
    for (const count of rows) {
        if (start >= items.length) break;
        out.push(items.slice(start, start + count));
        start += count;
    }
    if (start < items.length) out.push(items.slice(start));
    return out;
};

export function Technologies({ title, lead, groups, footnote, logos = {}, bg }) {
    return (
        <section className={`w-full ${bg} ${pad} ${sectionY}`}>
            <div className="flex flex-col gap-10 sm:gap-14">
                <SplitHeader title={title} lead={lead} />
                <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                    {groups.map((group) => {
                        const Icon = ICONS[group.icon];
                        return (
                            <div key={group.name} className="flex flex-col gap-5 rounded-ui-lg border border-[#C9CFD6] bg-white p-6">
                                <div className="flex items-start gap-4">
                                    <span className="flex size-11 shrink-0 items-center justify-center rounded-ui-sm bg-[#E8F1FA]">
                                        <Icon aria-hidden strokeWidth={1.5} className="size-6 text-[#0061AF]" />
                                    </span>
                                    <div className="flex flex-col gap-1">
                                        <h3 className="text-lg font-medium text-[#2E3033] sm:text-xl">{group.name}</h3>
                                        <p className="text-base font-light leading-[1.5] text-[#55595E]">{group.text}</p>
                                    </div>
                                </div>
                                <div className="flex flex-col gap-2">
                                    {toRows(withLogosFirst(group.items, logos), group.rows).map((row) => (
                                        <ul key={row.join("|")} className="flex flex-wrap gap-2">
                                            {row.map((name) => (
                                                <li key={name} className="flex items-center gap-2 whitespace-nowrap rounded-ui-sm border border-[#D5DBE1] bg-white px-2.5 py-2 text-[13px] text-[#2E3033]">
                                                    {logos[name] && (
                                                        <Image src={logos[name]} alt="" width={20} height={20} unoptimized className="h-5 w-auto max-w-[72px] shrink-0 object-contain" />
                                                    )}
                                                    {name}
                                                </li>
                                            ))}
                                        </ul>
                                    ))}
                                </div>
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

// Square outlined toggle (fills blue on hover and when open). The plus is two
// bars: on open the box twists half a turn while the upright bar lies flat,
// so it lands as a minus. Sits inside a `group/q` element for the hover fill.
const TWIST = "duration-500 ease-[cubic-bezier(.16,1,.3,1)] motion-reduce:transition-none";
function FaqToggle({ open }) {
    return (
        <span
            aria-hidden
            className={`relative grid size-8 shrink-0 place-items-center rounded-[6px] border border-[#2D8EC5] transition-[background-color,color,transform] ${TWIST} ${open ? "rotate-180 bg-[#2D8EC5] text-white" : "text-[#2D8EC5] group-hover/q:bg-[#2D8EC5] group-hover/q:text-white"}`}
        >
            <span className="absolute h-[1.5px] w-3.5 rounded-full bg-current" />
            <span className={`absolute h-3.5 w-[1.5px] rounded-full bg-current transition-transform ${TWIST} ${open ? "rotate-90" : ""}`} />
        </span>
    );
}

// One answer open at a time: opening a question closes the one before. The
// panel's height eases open (grid rows 0fr to 1fr) while the answer fades and
// settles in just behind it; on close the text fades first, then the height
// folds. Closed answers stay in the DOM (inert) so they remain in the page
// text for search engines. `items`: { q, a }; the first starts open.
export function FaqList({ items, className = "" }) {
    const [open, setOpen] = useState(0);
    const baseId = useId();
    return (
        <ul className={`flex flex-col divide-y divide-[#C9CFD6] ${className}`}>
            {items.map((item, i) => {
                const isOpen = open === i;
                const panelId = `${baseId}-a${i}`;
                return (
                    <li key={item.q}>
                        <h3>
                            <button
                                type="button"
                                aria-expanded={isOpen}
                                aria-controls={panelId}
                                onClick={() => setOpen(isOpen ? -1 : i)}
                                className="group/q flex min-h-16 w-full items-center justify-between gap-6 py-5 text-left"
                            >
                                <span className={`text-lg font-medium transition-colors duration-300 sm:text-xl ${isOpen ? "text-[#0061AF]" : "text-[#2E3033] group-hover/q:text-[#0061AF]"}`}>{item.q}</span>
                                <FaqToggle open={isOpen} />
                            </button>
                        </h3>
                        <div
                            id={panelId}
                            role="region"
                            inert={!isOpen}
                            className={`grid transition-[grid-template-rows] ease-[cubic-bezier(.16,1,.3,1)] motion-reduce:transition-none ${isOpen ? "grid-rows-[1fr] duration-500" : "grid-rows-[0fr] duration-400"}`}
                        >
                            <div className="overflow-hidden">
                                <p
                                    className={`max-w-[760px] pb-6 pr-14 text-base font-light leading-[1.7] text-[#55595E] transition-[opacity,transform] ease-[cubic-bezier(.16,1,.3,1)] motion-reduce:transition-none sm:text-lg ${isOpen ? "translate-y-0 opacity-100 delay-100 duration-500" : "-translate-y-2 opacity-0 delay-0 duration-200"}`}
                                >
                                    {item.a}
                                </p>
                            </div>
                        </div>
                    </li>
                );
            })}
        </ul>
    );
}

// `items`: { q, a }.
export function Faq({ title, lead, items, bg }) {
    return (
        <section className={`w-full ${bg} ${pad} ${sectionY}`}>
            <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-16">
                <div className="flex flex-col gap-4 lg:col-span-4">
                    <Heading accent={title.accent} after={title.after}>{title.text}</Heading>
                    {lead && <Lead>{lead}</Lead>}
                </div>
                <FaqList items={items} className="lg:col-span-8" />
            </div>
        </section>
    );
}
