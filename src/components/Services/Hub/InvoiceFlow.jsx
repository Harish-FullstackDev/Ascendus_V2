"use client";

import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { ICONS } from "./icons";
import { Heading, Lead, pad } from "./Sections";

// E-Invoicing overview: the invoice lifecycle as a chain of stages. Selecting
// a stage shows what has to be right there, the exceptions that usually show
// up and who tends to own it, so a finance or IT lead can see where their own
// process is exposed. Illustrative: exact steps depend on the jurisdiction,
// the invoice type and the provider. Every stage is in the page text at rest;
// on phones they are all listed open.
export default function InvoiceFlow({ title, lead, stages, caption, bg }) {
    const [active, setActive] = useState(0);
    const stage = stages[active];

    return (
        <section className={`w-full ${bg} ${pad} py-16 sm:py-20`}>
            <div className="flex flex-col gap-10 sm:gap-14">
                <div className="grid grid-cols-1 items-start gap-4 lg:grid-cols-12 lg:gap-12">
                    <Heading accent={title.accent} after={title.after} className="lg:col-span-5">{title.text}</Heading>
                    <Lead className="max-w-[640px] lg:col-span-7">{lead}</Lead>
                </div>

                {/* Desktop: the chain, then the selected stage */}
                <div className="hidden flex-col gap-6 lg:flex">
                    <ol className="grid gap-2" style={{ gridTemplateColumns: `repeat(${stages.length}, minmax(0, 1fr))` }}>
                        {stages.map((s, index) => {
                            const Icon = ICONS[s.icon];
                            const isActive = index === active;
                            return (
                                <li key={s.name} className="relative">
                                    <button
                                        type="button"
                                        onClick={() => setActive(index)}
                                        onFocus={() => setActive(index)}
                                        aria-pressed={isActive}
                                        className={`flex h-full min-h-[132px] w-full flex-col items-start gap-3 rounded-ui-md border p-4 text-left transition-colors duration-300 ${isActive ? "border-[#0061AF] bg-[#00223D] text-white" : "border-[#C9CFD6] bg-white text-[#2E3033] hover:border-[#2D8EC5]"}`}
                                    >
                                        <span className="flex w-full items-center justify-between">
                                            <Icon aria-hidden strokeWidth={1.5} className={`size-6 ${isActive ? "text-[#68C2F2]" : "text-[#0061AF]"}`} />
                                            <span className={`text-sm tabular-nums ${isActive ? "text-white/75" : "text-[#55595E]"}`}>0{index + 1}</span>
                                        </span>
                                        <span className="text-base font-medium leading-[1.3]">{s.name}</span>
                                    </button>
                                    {index < stages.length - 1 && (
                                        <ArrowRight aria-hidden strokeWidth={2} className="absolute -right-[13px] top-1/2 z-10 size-4 -translate-y-1/2 rounded-full bg-[#F3F6F9] text-[#55595E]" />
                                    )}
                                </li>
                            );
                        })}
                    </ol>

                    <div className="grid rounded-ui-lg border border-[#C9CFD6] bg-white">
                        {stages.map((s, index) => (
                            <div
                                key={s.name}
                                aria-hidden={index !== active}
                                className={`col-start-1 row-start-1 transition-opacity duration-300 ${index === active ? "visible opacity-100" : "invisible opacity-0"}`}
                            >
                                <StageDetail stage={s} />
                            </div>
                        ))}
                    </div>
                    <p className="sr-only" aria-live="polite">Showing stage {active + 1}: {stage.name}</p>
                </div>

                {/* Phones and tablets */}
                <ol className="flex flex-col gap-4 lg:hidden">
                    {stages.map((s, index) => {
                        const Icon = ICONS[s.icon];
                        return (
                            <li key={s.name} className="rounded-ui-lg border border-[#C9CFD6] bg-white">
                                <div className="flex items-center gap-3 border-b border-[#E2E7EC] px-6 py-4">
                                    <Icon aria-hidden strokeWidth={1.5} className="size-6 text-[#0061AF]" />
                                    <span className="text-sm text-[#55595E]">0{index + 1}</span>
                                    <span className="text-lg font-medium text-[#2E3033]">{s.name}</span>
                                </div>
                                <StageDetail stage={s} compact />
                            </li>
                        );
                    })}
                </ol>

                <p className="text-sm leading-[1.6] text-[#55595E]">{caption}</p>
            </div>
        </section>
    );
}

function StageDetail({ stage, compact = false }) {
    const columns = [
        { label: "What has to be right", items: stage.checks },
        { label: "Exceptions we often find", items: stage.exceptions },
    ];
    return (
        <div className={`grid grid-cols-1 gap-6 p-6 ${compact ? "" : "sm:p-8 md:grid-cols-12 md:gap-10"}`}>
            {!compact && (
                <div className="flex flex-col gap-3 md:col-span-4">
                    <h3 className="text-xl font-medium text-[#2E3033] sm:text-2xl">{stage.name}</h3>
                    <p className="text-base font-light leading-[1.6] text-[#55595E]">{stage.text}</p>
                </div>
            )}
            {compact && <p className="text-base font-light leading-[1.6] text-[#55595E]">{stage.text}</p>}
            {columns.map((column) => (
                <div key={column.label} className={`flex flex-col gap-3 ${compact ? "" : "md:col-span-4"}`}>
                    <h4 className="text-sm font-medium text-[#2E3033]">{column.label}</h4>
                    <ul className="flex flex-col gap-2">
                        {column.items.map((item) => (
                            <li key={item} className="flex items-start gap-3 text-base leading-[1.5] text-[#2E3033]">
                                <span aria-hidden className="mt-[9px] size-[6px] shrink-0 bg-[#2D8EC5]" />
                                {item}
                            </li>
                        ))}
                    </ul>
                    {column.label === "Exceptions we often find" && (
                        <p className="mt-2 text-sm text-[#55595E]">
                            Usually owned by: <span className="text-[#2E3033]">{stage.owner}</span>
                        </p>
                    )}
                </div>
            ))}
        </div>
    );
}
