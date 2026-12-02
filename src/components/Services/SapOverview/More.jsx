"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Check, ClipboardCheck } from "lucide-react";
import { AGREED, BENEFITS, INDUSTRIES, LAYERS, ROUTE, SERVICES } from "./data";
import { Heading, Lead, ServiceChips, ease, pad, sectionY } from "./Sections";
import useAutoCycle from "@/components/Services/Hub/useAutoCycle";

function SplitHeader({ title, accent, lead }) {
    return (
        <div className="flex flex-col gap-4">
            <Heading accent={accent}>{title}</Heading>
            {lead && <Lead className="max-w-[767px]">{lead}</Lead>}
        </div>
    );
}

/* ------------------------------------------------------------ benefits -- */

// The three goals from the template's SAP example. Each goal opens three
// before-and-after changes and the services that deliver them.
export function Benefits({ bg }) {
    const [activeId, setActiveId] = useState(BENEFITS[0].id);
    const benefit = BENEFITS.find((b) => b.id === activeId);

    return (
        <section className={`w-full ${bg} ${pad} ${sectionY}`}>
            <div className="flex flex-col gap-10 sm:gap-14">
                <SplitHeader
                    title="What SAP Should Do "
                    accent="for the Business"
                    lead="SAP work is worth doing when it streamlines operations, improves visibility and supports growth. What is achievable depends on your landscape and is agreed during discovery."
                />

                <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-12">
                    <ul className="flex flex-col gap-2 lg:col-span-4" role="tablist" aria-label="Business goals">
                        {BENEFITS.map((b, i) => {
                            const isActive = b.id === activeId;
                            return (
                                <li key={b.id}>
                                    <button
                                        type="button"
                                        role="tab"
                                        aria-selected={isActive}
                                        onClick={() => setActiveId(b.id)}
                                        onMouseEnter={() => setActiveId(b.id)}
                                        className={`flex w-full flex-col gap-1 rounded-ui-md border p-5 text-left transition-[background-color,border-color] duration-300 sm:p-6 ${isActive ? "border-[#0061AF] bg-white shadow-[0px_10px_28px_rgba(10,58,82,0.10)]" : "border-transparent bg-white/60 hover:bg-white"}`}
                                    >
                                        <span className={`text-sm ${isActive ? "text-[#0061AF]" : "text-[#55595E]"}`}>Goal {i + 1}</span>
                                        <span className="text-xl font-medium text-[#2E3033] sm:text-2xl">{b.name}</span>
                                        <span className="text-base font-light leading-[1.5] text-[#55595E]">{b.text}</span>
                                    </button>
                                </li>
                            );
                        })}
                    </ul>

                    <div className="rounded-ui-lg border border-[#C9CFD6] bg-white p-6 sm:p-8 lg:col-span-8" role="tabpanel">
                        <AnimatePresence mode="wait" initial={false}>
                            <motion.div
                                key={benefit.id}
                                initial={{ opacity: 0, y: 8 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -6 }}
                                transition={{ duration: 0.3, ease }}
                                className="flex flex-col gap-6"
                            >
                                <div className="hidden grid-cols-[1fr_32px_1fr] gap-4 text-sm text-[#55595E] md:grid">
                                    <span>Where many SAP landscapes start</span>
                                    <span />
                                    <span>What the work aims for</span>
                                </div>
                                <ul className="flex flex-col gap-3">
                                    {benefit.changes.map((change, i) => (
                                        <motion.li
                                            key={change.to}
                                            initial={{ opacity: 0, x: -8 }}
                                            animate={{ opacity: 1, x: 0 }}
                                            transition={{ duration: 0.35, delay: 0.08 * i, ease }}
                                            className="grid grid-cols-1 items-stretch gap-2 md:grid-cols-[1fr_32px_1fr] md:gap-4"
                                        >
                                            <p className="rounded-ui-sm bg-[#F3F6F9] px-4 py-4 text-base font-light leading-[1.5] text-[#55595E]">{change.from}</p>
                                            <span aria-hidden className="flex items-center justify-center">
                                                <ArrowRight strokeWidth={1.75} className="size-5 rotate-90 text-[#2D8EC5] md:rotate-0" />
                                            </span>
                                            <p className="flex items-start gap-3 rounded-ui-sm border border-[#B9D3E8] bg-[#F7FAFC] px-4 py-4 text-base leading-[1.5] text-[#2E3033]">
                                                <Check aria-hidden strokeWidth={2} className="mt-0.5 size-5 shrink-0 text-[#00794C]" />
                                                {change.to}
                                            </p>
                                        </motion.li>
                                    ))}
                                </ul>
                                <div className="flex flex-col gap-3 border-t border-[#E2E7EC] pt-6">
                                    <h3 className="text-sm font-medium text-[#2E3033]">Services that get you there</h3>
                                    <ServiceChips ids={benefit.services} />
                                </div>
                            </motion.div>
                        </AnimatePresence>
                    </div>
                </div>
            </div>
        </section>
    );
}

/* ----------------------------------------------------------- platforms -- */

// Depth shading: lightest at the top of the landscape, the site's navy at
// the core.
const LAYER_TONES = [
    { bg: "#EAF4FB", text: "#00223D", sub: "#1c5f85" },
    { bg: "#D3E7F4", text: "#00223D", sub: "#1c5f85" },
    { bg: "#A9CDE6", text: "#00223D", sub: "#1c5f85" },
    { bg: "#1C5F85", text: "#ffffff", sub: "rgba(255,255,255,0.8)" },
    { bg: "#00223D", text: "#ffffff", sub: "rgba(255,255,255,0.75)" },
];

// The layered landscape: select a layer to see the platforms in it and the
// services that work there. Every service is also listed in full above, so
// nothing important is only reachable through this selector.
export function Platforms({ bg }) {
    const [activeId, setActiveId] = useState("core");
    return (
        <section className={`w-full ${bg} ${pad} ${sectionY}`}>
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-16">
                <div className="flex flex-col gap-8 lg:col-span-5">
                    <div className="flex flex-col gap-3">
                        <Heading accent="Layer by Layer">SAP Technologies and Platforms, </Heading>
                        <Lead>Select a layer of a typical SAP landscape to see the platforms in it and which of our services work there.</Lead>
                    </div>
                    <div className="hidden border-t border-[#C9CFD6] pt-6 lg:block">
                        <LayerDetails activeId={activeId} />
                    </div>
                </div>

                <div className="flex flex-col gap-8 lg:col-span-7">
                    <div className="flex flex-col gap-4 lg:sticky lg:top-28">
                    <ol className="flex flex-col gap-1.5" aria-label="Layers of an SAP landscape">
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
                                        className={`flex min-h-[72px] w-full items-center justify-between gap-4 rounded-ui-md px-5 text-left outline-offset-2 transition-[box-shadow,opacity] duration-300 ease-[cubic-bezier(.16,1,.3,1)] sm:px-6 ${isActive ? "shadow-[0_12px_28px_-14px_rgba(0,34,61,0.55)] ring-2 ring-[#2D8EC5] ring-offset-2" : "opacity-90 hover:opacity-100"}`}
                                    >
                                        <span className="text-base font-medium sm:text-lg">{layer.name}</span>
                                        <span className="hidden shrink-0 text-sm sm:inline" style={{ color: tone.sub }}>
                                            {layer.platforms.slice(0, 2).join(" · ")}
                                        </span>
                                    </button>
                                </li>
                            );
                        })}
                    </ol>
                    <p className="text-sm leading-[1.6] text-[#55595E]">
                        Platform names describe systems we work with. They do not imply a partnership, accreditation or certification.
                    </p>
                    </div>
                    <div className="lg:hidden">
                        <LayerDetails activeId={activeId} />
                    </div>
                </div>
            </div>
        </section>
    );
}

// Every layer's detail shares one grid cell, so the box is as tall as the
// longest and switching layers never moves the page under the pointer.
function LayerDetails({ activeId }) {
    return (
        <div className="grid">
            {LAYERS.map((layer) => {
                const isActive = layer.id === activeId;
                return (
                    <div
                        key={layer.id}
                        aria-hidden={!isActive}
                        className={`col-start-1 row-start-1 flex flex-col gap-5 transition-[opacity,transform] duration-300 ease-[cubic-bezier(.16,1,.3,1)] ${isActive ? "visible translate-y-0 opacity-100" : "invisible translate-y-2 opacity-0"}`}
                    >
                        <h3 className="text-xl font-medium text-[#0061AF]">{layer.name}</h3>
                        <p className="text-base font-light leading-[1.6] text-[#55595E]">{layer.text}</p>
                        <div className="flex flex-col gap-2">
                            <h4 className="text-sm font-medium text-[#2E3033]">Platforms</h4>
                            <ul className="flex flex-wrap gap-2">
                                {layer.platforms.map((p) => (
                                    <li key={p} className="rounded-ui-sm border border-[#D5DBE1] bg-[#F7FAFC] px-3 py-2 text-sm text-[#2E3033]">{p}</li>
                                ))}
                            </ul>
                        </div>
                        <div className="flex flex-col">
                            <h4 className="pb-1 text-sm font-medium text-[#2E3033]">Our services here</h4>
                            {layer.services.map((id) => (
                                <Link key={id} href={SERVICES[id].href} className="group flex items-center justify-between gap-4 border-b border-[#E2E7EC] py-3 text-base text-[#2E3033] transition-colors hover:text-[#0061AF]">
                                    {SERVICES[id].name}
                                    <ArrowRight aria-hidden strokeWidth={1.5} className="size-5 shrink-0 text-[#2D8EC5] transition-transform duration-300 group-hover:translate-x-1" />
                                </Link>
                            ))}
                        </div>
                    </div>
                );
            })}
        </div>
    );
}

/* ---------------------------------------------------------- industries -- */

// Six photo cards with everything visible at rest: the sector, where SAP work
// concentrates there, and the areas involved.
export function Industries({ bg }) {
    return (
        <section className={`w-full ${bg} ${pad} ${sectionY}`}>
            <div className="flex flex-col gap-10 sm:gap-14">
                <SplitHeader
                    title="SAP "
                    accent="Across Industries"
                    lead="The ERP is the same product everywhere, but where the work concentrates differs by sector. These are the areas each one usually brings to the table."
                />
                <ul className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
                    {INDUSTRIES.map((industry) => (
                        <li key={industry.name} className="group flex flex-col overflow-hidden rounded-ui-lg border border-[#D5DBE1] bg-white">
                            <div className="relative aspect-[16/10] overflow-hidden bg-[#565656]">
                                <Image
                                    src={industry.image}
                                    alt=""
                                    fill
                                    sizes="(min-width: 1024px) 30vw, (min-width: 640px) 50vw, 100vw"
                                    className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                                />
                            </div>
                            <div className="flex flex-1 flex-col gap-3 p-6">
                                <h3 className="text-xl font-medium text-[#2E3033]">{industry.name}</h3>
                                <p className="text-base font-light leading-[1.55] text-[#55595E]">{industry.text}</p>
                                <ul className="mt-auto flex flex-wrap gap-1.5 pt-2">
                                    {industry.areas.map((area) => (
                                        <li key={area} className="rounded-[4px] bg-[#ECF2F9] px-2.5 py-1 text-sm text-[#1C5F85]">{area}</li>
                                    ))}
                                </ul>
                            </div>
                        </li>
                    ))}
                </ul>
                <Link href="/industries/" className="group inline-flex min-h-11 items-center gap-2 self-start text-base font-medium text-[#0061AF] hover:text-[#00223D]">
                    See all industries
                    <ArrowRight aria-hidden strokeWidth={1.75} className="size-5 transition-transform duration-300 group-hover:translate-x-1" />
                </Link>
            </div>
        </section>
    );
}

/* ------------------------------------------------------ delivery route -- */

const PHASES = ["Plan", "Build", "Run"];

// The delivery approach as one route of eight stops in three phases. The
// selected stop's description sits under the route; the card on the right
// lists what is agreed before any build starts. While on screen the route
// moves to the next stop every ROUTE_STEP_MS, the line to the next stop
// filling as the timer; hovering or focusing it pauses (see useAutoCycle).
const ROUTE_STEP_MS = 4500;

export function DeliveryRoute({ bg }) {
    const { active, setActive, playing, bind } = useAutoCycle(ROUTE.length, ROUTE_STEP_MS);
    const stop = ROUTE[active];

    return (
        <section className={`w-full ${bg} ${pad} ${sectionY}`}>
            <div className="flex flex-col gap-10 sm:gap-14">
                <SplitHeader
                    title="A Structured Route "
                    accent="from Challenge to Change"
                    lead="Every SAP engagement follows the same route: discovery, roadmap, architecture, implementation, testing, cutover, adoption and support. Select a stop to see what happens there."
                />

                <div {...bind} className="flex flex-col gap-8">
                    <div className="flex flex-col gap-6">
                        {/* Desktop route */}
                        <div className="hidden grid-cols-8 gap-0 md:grid">
                            {PHASES.map((phase) => {
                                const count = ROUTE.filter((r) => r.phase === phase).length;
                                return (
                                    <p key={phase} className="border-b-2 border-[#9FB4C7] pb-2 text-sm font-medium text-[#1C5F85]" style={{ gridColumn: `span ${count}` }}>
                                        {phase}
                                    </p>
                                );
                            })}
                        </div>
                        <ol className="grid grid-cols-2 gap-3 sm:grid-cols-4 md:grid-cols-8 md:gap-0">
                            {ROUTE.map((r, i) => {
                                const isActive = i === active;
                                const passed = i < active;
                                return (
                                    <li key={r.name} className="relative flex flex-col items-start md:items-center">
                                        {i < ROUTE.length - 1 && (
                                            <span aria-hidden className={`absolute left-1/2 top-5 hidden h-[2px] w-full overflow-hidden transition-colors duration-300 md:block ${passed ? "bg-[#0061AF]" : "bg-[#D5DBE1]"}`}>
                                                {isActive && playing && (
                                                    <motion.span
                                                        key={active}
                                                        initial={{ scaleX: 0 }}
                                                        animate={{ scaleX: 1 }}
                                                        transition={{ duration: ROUTE_STEP_MS / 1000, ease: "linear" }}
                                                        className="absolute inset-0 origin-left bg-[#0061AF]"
                                                    />
                                                )}
                                            </span>
                                        )}
                                        <button
                                            type="button"
                                            onClick={() => setActive(i)}
                                            onMouseEnter={() => setActive(i)}
                                            aria-pressed={isActive}
                                            className="group relative flex w-full items-center gap-3 rounded-ui-sm py-1 text-left md:flex-col md:gap-2 md:text-center"
                                        >
                                            <span className={`flex size-10 shrink-0 items-center justify-center rounded-full border-2 text-sm font-medium transition-colors duration-300 ${isActive ? "border-[#0061AF] bg-[#0061AF] text-white" : passed ? "border-[#0061AF] bg-white text-[#0061AF]" : "border-[#C9CFD6] bg-white text-[#55595E] group-hover:border-[#2D8EC5]"}`}>
                                                {i + 1}
                                            </span>
                                            <span className={`text-sm sm:text-base ${isActive ? "font-medium text-[#2E3033]" : "text-[#55595E]"}`}>{r.name}</span>
                                        </button>
                                    </li>
                                );
                            })}
                        </ol>
                    </div>
                    <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
                        <div className="rounded-ui-lg border border-[#C9CFD6] bg-white p-6 sm:p-8 lg:col-span-6">
                            <AnimatePresence mode="wait" initial={false}>
                                <motion.div key={stop.name} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -4 }} transition={{ duration: 0.25, ease }} className="flex flex-col gap-2">
                                    <p className="text-sm text-[#1C5F85]">{stop.phase} · Stop {active + 1} of {ROUTE.length}</p>
                                    <h3 className="text-xl font-medium text-[#2E3033] sm:text-2xl">{stop.name}</h3>
                                    <p className="text-base font-light leading-[1.6] text-[#55595E] sm:text-lg">{stop.text}</p>
                                    <div className="mt-4 flex flex-col gap-2 border-t border-[#E2E7EC] pt-4">
                                        <p className="text-sm font-medium text-[#2E3033]">The {stop.phase.toLowerCase()} phase</p>
                                        <ul className="flex flex-wrap gap-2">
                                            {ROUTE.map((r, i) => r.phase === stop.phase && (
                                                <li key={r.name}>
                                                    <button
                                                        type="button"
                                                        onClick={() => setActive(i)}
                                                        className={`inline-flex min-h-9 items-center rounded-ui-sm px-3 text-sm transition-colors duration-300 ${i === active ? "bg-[#0061AF] text-white" : "bg-[#ECF2F9] text-[#1C5F85] hover:bg-[#D3E7F4]"}`}
                                                    >
                                                        {r.name}
                                                    </button>
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                </motion.div>
                            </AnimatePresence>
                        </div>

                    <aside className="flex flex-col gap-4 rounded-ui-lg bg-[#004174] p-6 text-white sm:p-8 lg:col-span-6">
                        <div className="flex items-center gap-4">
                            <ClipboardCheck aria-hidden strokeWidth={1.5} className="size-8 shrink-0 text-[#68C2F2] sm:size-10" />
                            <h3 className="text-xl font-medium sm:text-2xl">Agreed before any build starts</h3>
                        </div>
                        <p className="text-base font-light leading-[1.6] text-white/85">
                            We establish these with you and record them, so delivery runs against decisions rather than assumptions.
                        </p>
                        <ul className="grid grid-cols-1 gap-x-6 sm:grid-cols-2">
                            {AGREED.map((item) => (
                                <li key={item} className="flex items-center gap-3 border-b border-white/15 py-2.5 text-base">
                                    <Check aria-hidden strokeWidth={2} className="size-5 shrink-0 text-[#68C2F2]" />
                                    {item}
                                </li>
                            ))}
                        </ul>
                    </aside>
                    </div>
                </div>
            </div>
        </section>
    );
}
