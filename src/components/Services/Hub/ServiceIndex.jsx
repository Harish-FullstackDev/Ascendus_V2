"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Heading, Lead, pad } from "./Sections";
import "./service-index.css";

// The one services list every service-category overview page uses (SAP,
// E-Invoicing, Microsoft & Cloud, Digital Engineering, Digital
// Transformation), so the main service list reads the same on all five.
//
// Full-width rows between hairline dividers, like the FAQ: service name,
// its summary, then an arrow. Every row is visible at rest and the whole row
// is the link.
//
// Hover / keyboard focus: the row itself never moves. A #00223D fill wipes
// in from the left between the divider ends, a #2D8EC5 hairline draws along
// the divider, the text turns light (name in the site's #2D8EC5 highlight),
// the name eases right and the arrow eases left so both clear the fill's
// edges, and the arrow swaps (the old one leaves right, a new one arrives).
// Colours follow the wipe with small delays so no text is ever light on the
// light ground. On leave the fill fades out in place rather than retracting,
// and everything settles back together. Reduced motion keeps the colour
// crossfade and drops the wipe and the movement. Motion is in
// service-index.css.
//
// `items`: [{ name, href, summary }]. Optional `more`: { label, links:
// [{ name, href }] }.

function Row({ item }) {
    return (
        <li className="relative">
            <Link
                href={item.href}
                className="si-row group relative grid grid-cols-[minmax(0,1fr)_auto] items-start gap-x-8 gap-y-2 py-6 outline-none sm:py-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)_auto] lg:items-center lg:gap-x-12"
            >
                <span aria-hidden className="si-fill absolute inset-0 bg-[#00223D]" />
                <span aria-hidden className="absolute inset-x-0 bottom-0 h-px bg-[#C9CFD6]" />
                <span aria-hidden className="si-line absolute inset-x-0 bottom-0 h-px bg-[#2D8EC5]" />

                <h3 className="si-title relative col-start-1 row-start-1 text-xl font-medium leading-snug text-[#2D8EC5] sm:text-2xl">
                    {item.name}
                </h3>
                <p className="si-text relative col-start-1 row-start-2 max-w-[68ch] text-base font-light leading-[1.6] text-[#55595E] sm:text-lg lg:col-start-2 lg:row-start-1">
                    {item.summary}
                </p>

                {/* Arrow: eases in from the right edge and swaps. */}
                <span aria-hidden className="si-arrow relative col-start-2 row-start-1 mt-1 flex size-8 overflow-hidden lg:col-start-3 lg:mt-0">
                    <ArrowRight strokeWidth={1.5} className="si-arrow-out absolute inset-0 m-auto size-6 text-[#2D8EC5]" />
                    <ArrowRight strokeWidth={1.5} className="si-arrow-in absolute inset-0 m-auto size-6 text-[#2D8EC5]" />
                </span>
                <span aria-hidden className="si-ring pointer-events-none absolute inset-0 opacity-0 ring-2 ring-inset ring-[#2D8EC5]" />
            </Link>
        </li>
    );
}

function Rows({ items }) {
    return (
        <ul className="relative flex flex-col">
            <li aria-hidden className="h-px bg-[#C9CFD6]" />
            {items.map((item) => (
                <Row key={item.href} item={item} />
            ))}
        </ul>
    );
}

export default function ServiceIndex({ id = "services", title, lead, items, more, bg }) {

    return (
        <section id={id} className={`w-full scroll-mt-[68px] ${bg} ${pad} py-16 sm:py-20`}>
            <div className="flex flex-col gap-10 sm:gap-14">
                <div className="flex flex-col gap-4">
                    <Heading accent={title.accent} after={title.after}>{title.text}</Heading>
                    {lead && <Lead className="max-w-[767px]">{lead}</Lead>}
                </div>

                <Rows items={items} />

                {more && (
                    <p className="text-base text-[#55595E]">
                        {more.label}{" "}
                        {more.links.map((link, i) => (
                            <span key={link.href}>
                                {i > 0 && ", "}
                                <Link href={link.href} className="text-[#0061AF] underline-offset-4 hover:underline">
                                    {link.name}
                                </Link>
                            </span>
                        ))}
                    </p>
                )}
            </div>
        </section>
    );
}
