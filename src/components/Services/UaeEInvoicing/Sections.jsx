"use client";

import Image from "next/image";
import {
    ArrowDown, ArrowRight, Building2, CircleCheck, Database, Info, Layers, Network, PlugZap, Rocket, ScanSearch, ShieldCheck, Split, Workflow,
} from "lucide-react";
import { Heading, Lead, Photo, section, shadow } from "@/components/Services/DigitalEngineering/Common";
import timelinePhoto from "@/assets/Services/UaeEInvoicing/timeline.webp";
import towersPhoto from "@/assets/Services/UaeEInvoicing/towers.webp";
import { EARLY, LEAVE, PARTIES, PHASES, REVIEW, ROUTE } from "./More";

// UAE E-Invoicing (playbook section 29). Section order and designs follow
// the reference; leads sit under their headings and numbers become icons.

function Header({ title, accent, lead, width = "max-w-[720px]" }) {
    return (
        <div className="flex flex-col gap-3">
            <Heading accent={accent} className={width}>{title}</Heading>
            <Lead className="max-w-[767px]">{lead}</Lead>
        </div>
    );
}

const ICONS = {
    business: Building2, bridge: Workflow, provider: ShieldCheck,
    entities: Network, data: Database, systems: Split,
    assess: ScanSearch, map: Layers, connect: PlugZap, golive: Rocket,
};

// ---------------------------------------------------------------------------
// 3. Applicability: the phase and dates that apply to each business.
// ---------------------------------------------------------------------------

function DateMark({ date, label, passed }) {
    return (
        <span className="flex flex-col">
            <span className={`text-base font-medium tabular-nums ${passed ? "text-[#B42318]" : "text-[#004174]"}`}>{date}</span>
            <span className="text-sm text-[#55595E]">{label}</span>
        </span>
    );
}

export function Phases() {
    return (
        <section id="timeline" className={`${section} scroll-mt-24 bg-[#F3F6F9]`}>
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
                <div className="flex flex-col gap-8">
                    <Header
                        title="Start with the Date "
                        accent="That Applies to You"
                        width="max-w-[420px]"
                        lead="Deadlines depend on your annual revenue and entity type. Find where your organisation sits."
                    />
                    <Photo src={timelinePhoto} alt="A team meeting around a long table" className="aspect-[16/10]" />
                </div>
                <div className="flex flex-col gap-4 lg:justify-center">
                    {PHASES.map((p) => (
                        <div
                            key={p.name}
                            className={`flex flex-col gap-4 rounded-ui-lg border border-[#E2E6EC] bg-white p-6 transition-colors duration-300 hover:border-[#9DB7D1] sm:flex-row sm:items-center sm:justify-between sm:gap-6 ${shadow}`}
                        >
                            <div className="flex flex-col gap-1.5">
                                <h3 className="text-lg font-medium text-[#2E3033]">{p.name}</h3>
                                <p className="text-sm leading-[1.5] text-[#55595E]">{p.text}</p>
                            </div>
                            {p.confirm ? (
                                <span className="shrink-0 self-start rounded-[4px] bg-[#E8F1FA] px-3 py-1.5 text-sm font-medium text-[#004174] sm:self-center">Dates to confirm</span>
                            ) : (
                                <span className="flex shrink-0 items-center gap-4">
                                    <DateMark date={p.appoint.date} label={p.appoint.passed ? "Appoint provider (passed)" : "Appoint provider"} passed={p.appoint.passed} />
                                    <ArrowRight aria-hidden strokeWidth={1.75} className="size-5 shrink-0 text-[#55595E]" />
                                    <DateMark date={p.live} label="Go-live" />
                                </span>
                            )}
                        </div>
                    ))}
                    <p className="text-sm text-[#55595E]">
                        <span className="font-medium text-[#0061AF]">Verify your own notification and deadline</span> against the latest official UAE Ministry of Finance guidance.
                    </p>
                </div>
            </div>
        </section>
    );
}

// ---------------------------------------------------------------------------
// 4. Solution story: who does what between your ERP and your provider.
// ---------------------------------------------------------------------------

export function Parties() {
    return (
        <section className={`${section} bg-white`}>
            <div className="flex flex-col gap-10 sm:gap-12">
                <Header
                    title="How Your Tools and "
                    accent="Teams Connect"
                    lead="Your business owns the data. Ascendus connects your ERP and Microsoft cloud layer, and your Accredited Service Provider handles the regulated exchange."
                />
                <div className="flex flex-col gap-6">
                    <ol className="grid grid-cols-1 items-stretch gap-3 lg:grid-cols-[minmax(0,1fr)_40px_minmax(0,1fr)_40px_minmax(0,1fr)] lg:gap-4">
                        {PARTIES.map((p, i) => {
                            const Icon = ICONS[p.icon];
                            return (
                                <li key={p.who} className="contents">
                                    <div className={`flex flex-col gap-3 rounded-ui-lg p-6 text-white sm:p-7 ${p.key ? "bg-[#0061AF]" : "bg-[#004174]"}`}>
                                        <span className="flex items-center justify-between gap-3 text-sm font-medium text-white/75">
                                            {p.who}
                                            <Icon aria-hidden strokeWidth={1.5} className="size-5 shrink-0 text-white" />
                                        </span>
                                        <h3 className="mt-2 text-xl font-medium">{p.name}</h3>
                                        <p className="text-base leading-[1.5] text-white/85">{p.text}</p>
                                        <div className="mt-auto border-t border-white/20 pt-4">
                                            {p.chips ? (
                                                <ul className="flex flex-wrap gap-2">
                                                    {p.chips.map((c) => (
                                                        <li key={c.name} className="flex items-center gap-2 rounded-ui-sm bg-white px-3 py-1.5 text-sm font-medium text-[#2E3033]">
                                                            <Image src={c.logo} alt="" width={c.w} height={14} style={{ width: c.w, height: 14 }} className="shrink-0 object-contain" />
                                                            {c.name}
                                                        </li>
                                                    ))}
                                                </ul>
                                            ) : (
                                                <p className="text-sm font-medium text-[#9FCDF0]">{p.foot}</p>
                                            )}
                                        </div>
                                    </div>
                                    {i < PARTIES.length - 1 && (
                                        <span aria-hidden className="flex items-center justify-center text-[#0061AF]">
                                            <ArrowRight strokeWidth={1.75} className="hidden size-6 lg:block" />
                                            <ArrowDown strokeWidth={1.75} className="size-5 lg:hidden" />
                                        </span>
                                    )}
                                </li>
                            );
                        })}
                    </ol>
                    <p className="flex items-start gap-3 rounded-ui-md bg-[#E8F1FA] px-5 py-4 text-sm text-[#2E3033]">
                        <Info aria-hidden strokeWidth={1.75} className="mt-px size-4 shrink-0 text-[#0061AF]" />
                        Choosing and appointing a provider is your decision. Ascendus connects your ERP to the provider you choose. We do not replace the provider&apos;s role.
                    </p>
                </div>
            </div>
        </section>
    );
}

// ---------------------------------------------------------------------------
// 5. Business problems: four things worth knowing early.
// ---------------------------------------------------------------------------

export function Early() {
    return (
        <section className={`${section} bg-[#F3F6F9]`}>
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
                <div className="flex flex-col gap-8">
                    <Header
                        title="Four Things Worth "
                        accent="Knowing Early"
                        width="max-w-[420px]"
                        lead="Most UAE readiness work slows down for the same few reasons."
                    />
                    <Photo src={towersPhoto} alt="Office towers seen from below" className="aspect-[16/10]" />
                </div>
                <ul className="flex flex-col lg:justify-center">
                    {EARLY.map((e) => {
                        const Icon = ICONS[e.icon];
                        return (
                            <li key={e.title} className="group flex gap-5 border-b border-[#D5DBE2] py-6 first:pt-0 last:border-b-0">
                                <span className="flex size-11 shrink-0 items-center justify-center rounded-ui-sm border border-[#D5DBE2] bg-white text-[#0061AF] transition-colors duration-300 group-hover:border-[#004174] group-hover:bg-[#004174] group-hover:text-white">
                                    <Icon aria-hidden strokeWidth={1.5} className="size-5" />
                                </span>
                                <div className="flex flex-col gap-1.5">
                                    <h3 className="text-lg font-medium text-[#2E3033]">{e.title}</h3>
                                    <p className="text-base leading-[1.55] text-[#55595E]">{e.text}</p>
                                </div>
                            </li>
                        );
                    })}
                </ul>
            </div>
        </section>
    );
}

// ---------------------------------------------------------------------------
// 6. Readiness workshop: what we review and what you leave with.
// ---------------------------------------------------------------------------

export function Workshop() {
    return (
        <section className={`${section} bg-white`}>
            <div className="flex flex-col gap-10 sm:gap-12">
                <Header
                    title="A Focused Session. "
                    accent="A Clearer Plan."
                    lead="What we review in the readiness workshop, and what your finance and IT teams leave with."
                />
                <div className="grid grid-cols-1 items-center gap-4 lg:grid-cols-[minmax(0,1fr)_56px_minmax(0,1fr)]">
                    <div className="flex flex-col gap-4 rounded-ui-lg border border-[#D5DBE2] bg-white p-6 sm:p-7">
                        <h3 className="text-lg font-medium text-[#2E3033]">What we look at</h3>
                        <ul className="flex flex-col gap-2.5">
                            {REVIEW.map((r) => (
                                <li key={r} className="rounded-ui-sm bg-[#F3F6F9] px-4 py-3.5 text-base text-[#2E3033]">{r}</li>
                            ))}
                        </ul>
                    </div>
                    <span aria-hidden className="flex justify-center text-[#0061AF]">
                        <ArrowRight strokeWidth={1.75} className="hidden size-6 lg:block" />
                        <ArrowDown strokeWidth={1.75} className="size-5 lg:hidden" />
                    </span>
                    <div className="flex flex-col gap-4 rounded-ui-lg border border-[#C5D6E6] bg-[#E8F1FA] p-6 sm:p-7">
                        <h3 className="flex items-center gap-2.5 text-lg font-medium text-[#004174]">
                            <CircleCheck aria-hidden strokeWidth={1.75} className="size-5 shrink-0 text-[#00794C]" />
                            What you leave with
                        </h3>
                        <ul className="flex flex-col gap-2.5">
                            {LEAVE.map((r) => (
                                <li key={r} className="rounded-ui-sm border border-[#D5DBE2] bg-white px-4 py-3.5 text-base text-[#2E3033]">{r}</li>
                            ))}
                        </ul>
                    </div>
                </div>
            </div>
        </section>
    );
}

// ---------------------------------------------------------------------------
// 7. Delivery route: from assessment to controlled go-live. Icons replace
// the milestone numbers; a card fills navy on hover.
// ---------------------------------------------------------------------------

export function Route() {
    return (
        <section className={`${section} bg-[#F3F6F9]`}>
            <div className="flex flex-col gap-10 sm:gap-12">
                <Header
                    title="From Assessment to "
                    accent="Controlled Go-Live"
                    width="max-w-[480px]"
                    lead="Four clear milestones, so finance and IT always know what happens next."
                />
                <ol className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                    {ROUTE.map((r) => {
                        const Icon = ICONS[r.icon];
                        return (
                            <li key={r.name} className="group flex flex-col gap-3 rounded-ui-lg border border-[#E2E6EC] bg-white p-6 transition-colors duration-300 hover:border-[#004174] hover:bg-[#004174]">
                                <span className="flex size-11 items-center justify-center rounded-ui-sm bg-[#0061AF] text-white transition-colors duration-300 group-hover:bg-white group-hover:text-[#004174]">
                                    <Icon aria-hidden strokeWidth={1.5} className="size-5" />
                                </span>
                                <h3 className="mt-2 text-lg font-medium text-[#2E3033] transition-colors duration-300 group-hover:text-white">{r.name}</h3>
                                <p className="text-base leading-[1.5] text-[#55595E] transition-colors duration-300 group-hover:text-white/85">{r.text}</p>
                            </li>
                        );
                    })}
                </ol>
            </div>
        </section>
    );
}
