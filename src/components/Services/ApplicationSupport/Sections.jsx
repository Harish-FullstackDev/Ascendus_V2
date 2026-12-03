"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, FileText } from "lucide-react";
import { ExampleLabel, Heading, Lead, ease, section, shadow } from "@/components/Services/DigitalEngineering/Common";
import { ARTICLE, AREAS, DAYS, LEVELS, MATRIX, MATRIX_EXAMPLE, PLATFORM_GROUPS, RECURRENCE, TEAMS, TIERS } from "./More";

// Application Support Services (playbook section 62). One illustrative
// example runs down the page: a purchase order that will not release three
// days before month-end. It is passed around, traced to the application that
// owns it, fixed at its cause, ranked, and written down so it stays fixed.

function Header({ title, accent, lead }) {
    return (
        <div className="flex flex-col gap-3">
            <Heading accent={accent} className="max-w-[720px]">{title}</Heading>
            <Lead className="max-w-[767px]">{lead}</Lead>
        </div>
    );
}

const card = `rounded-ui-lg border border-[#E2E6EC] bg-white p-6 sm:p-8 ${shadow}`;

// ---------------------------------------------------------------------------
// 3. Business problem: one ticket passed between five teams over three days,
// drawn as a sequence diagram. Each message is one SVG (line and head share
// a stroke); the tags hang off the step where the handover broke.
// ---------------------------------------------------------------------------

const LANE = 100 / TEAMS.length;
const centre = (i) => (i + 0.5) * LANE;

function Message({ from, to, text, bg }) {
    const left = Math.min(from, to);
    const forward = to > from;
    return (
        <div className="absolute top-0 z-[2] flex flex-col items-center" style={{ left: `${centre(left)}%`, width: `${Math.abs(to - from) * LANE}%` }}>
            <span className={`whitespace-nowrap px-2 text-sm leading-5 text-[#2E3033] ${bg}`}>{text}</span>
            <svg aria-hidden width="100%" height="10" overflow="visible" className="mt-[5px] text-[#55595E]">
                <line x1="0" x2="100%" y1="5" y2="5" stroke="currentColor" strokeWidth="1.5" />
                <svg x={forward ? "100%" : "0"} y="5" overflow="visible">
                    <path d={forward ? "M-6 -4 L0 0 L-6 4" : "M6 -4 L0 0 L6 4"} fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
            </svg>
        </div>
    );
}

function IssueTag({ strong, children }) {
    return (
        <span className={`min-w-0 rounded-[4px] border px-3 py-1.5 text-center text-sm font-medium leading-[1.35] ${strong ? "border-[#004174] bg-[#004174] text-white" : "border-[#C9D3DE] bg-[#EEF0F3] text-[#2E3033]"}`}>
            {children}
        </span>
    );
}

export function Handoffs() {
    return (
        <section id="ticket" className={`${section} scroll-mt-24 bg-white`}>
            <div className="flex flex-col gap-10 sm:gap-12">
                <Header title="Passed Around " accent="for Three Days" lead="Nobody refused the ticket. It just never reached the person who could fix it." />
                <div className={card}>
                    <ExampleLabel className="mb-6 font-normal text-[#55595E]">Illustrative example: one purchase order ticket, three days before month-end.</ExampleLabel>

                    {/* Wide screens: sequence diagram. */}
                    <div className="relative hidden xl:block">
                        <div aria-hidden className="pointer-events-none absolute inset-y-0 left-[88px] right-[264px] z-[1] grid grid-cols-5">
                            {TEAMS.map((t) => (
                                <span key={t} className="mx-auto h-full border-l border-dashed border-[#C5CDD6]" />
                            ))}
                        </div>
                        <div className="grid grid-cols-[88px_minmax(0,1fr)_264px] pb-3">
                            <ol className="col-start-2 grid grid-cols-5" aria-label="Teams">
                                {TEAMS.map((t) => (
                                    <li key={t} className="relative z-[2] mx-auto rounded-ui-sm border border-[#D5DBE2] bg-white px-4 py-2 text-center text-sm font-medium text-[#2E3033]">
                                        {t}
                                    </li>
                                ))}
                            </ol>
                        </div>
                        <ol className="flex flex-col gap-2">
                            {DAYS.map((d, di) => {
                                const bg = di % 2 === 0 ? "bg-[#F3F6F9]" : "bg-white";
                                return (
                                    <li key={d.name} className={`grid grid-cols-[88px_minmax(0,1fr)] rounded-ui-sm py-4 ${bg} ${di % 2 ? "border border-[#E2E6EC]" : ""}`}>
                                        <h3 className="pl-4 text-sm font-medium text-[#2E3033]">{d.name}</h3>
                                        <ul className="flex flex-col gap-2">
                                            {d.rows.map((r) => (
                                                <li key={r.text || r.tag} className="grid grid-cols-[minmax(0,1fr)_264px]">
                                                    <div className="relative h-12">
                                                        {r.text && <Message {...r} bg={bg} />}
                                                        {r.tag && (
                                                            <span
                                                                aria-hidden
                                                                className="absolute right-0 top-[29px] border-t border-dashed border-[#8A939E]"
                                                                style={{ left: `${centre(r.at ?? Math.max(r.from, r.to))}%` }}
                                                            />
                                                        )}
                                                    </div>
                                                    <div className="flex h-12 items-center pr-4 pt-[11px]">
                                                        {r.tag && (
                                                            <>
                                                                <span aria-hidden className="w-3 shrink-0 border-t border-dashed border-[#8A939E]" />
                                                                <IssueTag strong={r.strong}>{r.tag}</IssueTag>
                                                            </>
                                                        )}
                                                    </div>
                                                </li>
                                            ))}
                                        </ul>
                                    </li>
                                );
                            })}
                        </ol>
                    </div>

                    {/* Narrower screens: the same story as a list per day. */}
                    <ol className="flex flex-col gap-3 xl:hidden">
                        {DAYS.map((d, di) => (
                            <li key={d.name} className={`rounded-ui-sm p-4 sm:p-5 ${di % 2 === 0 ? "bg-[#F3F6F9]" : "border border-[#E2E6EC] bg-white"}`}>
                                <h3 className="mb-3 text-sm font-medium text-[#2E3033]">{d.name}</h3>
                                <ul className="flex flex-col gap-4">
                                    {d.rows.map((r) => (
                                        <li key={r.text || r.tag} className="flex flex-col items-start gap-1.5">
                                            {r.text && (
                                                <>
                                                    <span className="flex flex-wrap items-center gap-x-2 text-sm text-[#55595E]">
                                                        {TEAMS[r.from]}
                                                        <ArrowRight aria-label="to" strokeWidth={1.75} className="size-4 shrink-0" />
                                                        {TEAMS[r.to]}
                                                    </span>
                                                    <span className="text-base text-[#2E3033]">{r.text}</span>
                                                </>
                                            )}
                                            {r.tag && <IssueTag strong={r.strong}>{r.tag}</IssueTag>}
                                        </li>
                                    ))}
                                </ul>
                            </li>
                        ))}
                    </ol>
                </div>
            </div>
        </section>
    );
}

// ---------------------------------------------------------------------------
// 4. Solution story: support scope and ownership, as tiers per business area.
// The application the example runs through stays marked; the rest lift on
// hover.
// ---------------------------------------------------------------------------

function TierChip({ tier }) {
    const t = TIERS[tier];
    return <span className={`inline-block rounded-[4px] px-2.5 py-1 text-sm font-medium ${t.tone}`}>{t.label}</span>;
}

export function Coverage() {
    return (
        <section className={`${section} bg-[#F3F6F9]`}>
            <div className="flex flex-col gap-10 sm:gap-12">
                <Header
                    title="Every Application, "
                    accent="a Clear Level of Support"
                    lead="We agree which applications we support fully, which only functionally and which we only watch, with a named owner for each."
                />
                <div className={card}>
                    <ExampleLabel className="mb-6 font-normal text-[#55595E]">Illustrative example. Applications, tiers and owners are agreed with you.</ExampleLabel>
                    <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5">
                        {AREAS.map((a) => (
                            <li key={a.name} className="flex flex-col gap-3 rounded-ui-sm bg-[#F3F6F9] p-3">
                                <h3 className="px-1 pt-1 text-base font-medium text-[#2E3033]">{a.name}</h3>
                                <ul className="flex flex-col gap-2.5">
                                    {a.apps.map((x) => (
                                        <li
                                            key={x.name}
                                            className={`flex flex-col items-start gap-2.5 rounded-ui-sm border bg-white p-3.5 transition-colors duration-300 ${
                                                x.key ? "border-[#0061AF]" : "border-[#E2E6EC] hover:border-[#9DB7D1]"
                                            }`}
                                        >
                                            <span data-no-typography className="text-base font-medium text-[#2E3033]">{x.name}</span>
                                            <TierChip tier={x.tier} />
                                            <span className="text-sm text-[#55595E]">Owner: {x.owner}</span>
                                            {x.key && <span className="text-sm font-medium text-[#0061AF]">{x.key}</span>}
                                        </li>
                                    ))}
                                </ul>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
        </section>
    );
}

// ---------------------------------------------------------------------------
// 5. Problem analysis: one recurring incident over twelve weeks. The page's
// one authored motion: the weeks draw in left to right, then the fix rises.
// ---------------------------------------------------------------------------

const WEEKS = Array.from({ length: RECURRENCE.weeks }, (_, i) => i + 1);

export function Recurrence() {
    const reduce = useReducedMotion();
    const { fixWeek, milestones } = RECURRENCE;
    const after = RECURRENCE.weeks - fixWeek;
    const at = (w) => milestones.find((m) => m.week === w);
    return (
        <section className={`${section} bg-white`}>
            <div className="flex flex-col gap-10 sm:gap-12">
                <Header title="Fix the Cause, " accent="Not the Ticket" lead="The same fault returning every week is a problem to analyse, not an incident to close again." />
                <div className={card}>
                    <ExampleLabel className="mb-8 font-normal text-[#55595E]">Illustrative example: one recurring incident over twelve weeks.</ExampleLabel>

                    {/* Wide screens: a week-by-week track. */}
                    <motion.div initial="hidden" whileInView="shown" viewport={{ once: true, amount: 0.5 }} className="hidden lg:block">
                        <div className="grid grid-cols-12">
                            <p className="flex justify-center text-sm font-medium text-[#0061AF]" style={{ gridColumn: `${fixWeek} / span 1`, gridRow: 1 }}>
                                <span className="shrink-0 whitespace-nowrap">{RECURRENCE.fix}</span>
                            </p>
                            <p className="mt-4 text-sm font-medium text-[#2E3033]" style={{ gridColumn: `1 / span ${fixWeek - 1}`, gridRow: 2 }}>
                                {RECURRENCE.incident}
                            </p>
                        </div>
                        <motion.div
                            variants={{
                                hidden: { clipPath: "inset(0 100% 0 0)" },
                                shown: { clipPath: "inset(0 0% 0 0)", transition: reduce ? { duration: 0 } : { duration: 1.6, ease } },
                            }}
                            className="relative mt-3 grid h-16 grid-cols-12 items-end"
                        >
                            <span aria-hidden className="absolute inset-x-0 bottom-0 border-t border-[#D5DBE2]" />
                            {WEEKS.slice(0, fixWeek - 1).map((w) => (
                                <span key={w} className="mx-auto mb-1.5 size-3.5 rounded-[3px] bg-[#1A3454]" />
                            ))}
                            <motion.span
                                variants={{
                                    hidden: { scaleY: 0.2 },
                                    shown: { scaleY: 1, transition: reduce ? { duration: 0 } : { duration: 0.7, ease, delay: 1.4 } },
                                }}
                                className="mx-auto h-16 w-3.5 origin-bottom rounded-t-[3px] bg-[#0061AF]"
                            />
                            <span className="mb-1.5 ml-3 flex h-10 items-center justify-center rounded-ui-sm border border-[#A9D5BC] bg-[#EEF6F1] text-sm font-medium text-[#00794C]" style={{ gridColumn: `span ${after}` }}>
                                {RECURRENCE.after}
                            </span>
                        </motion.div>
                        <ol className="mt-2 grid grid-cols-12" aria-label="Weeks">
                            {WEEKS.map((w) => (
                                <li key={w} className={`text-center text-sm ${w === fixWeek ? "font-medium text-[#0061AF]" : "text-[#55595E]"}`}>
                                    W{w}
                                </li>
                            ))}
                        </ol>
                        <ul className="mt-1 grid grid-cols-12" aria-label="Milestones">
                            {milestones.map((m) => (
                                <li key={m.week} className="flex flex-col items-center" style={{ gridColumn: `${m.week} / span 1` }}>
                                    <span aria-hidden className="h-4 border-l border-[#C5CDD6]" />
                                    <span className="whitespace-nowrap rounded-[4px] border border-[#E2E6EC] bg-[#F3F6F9] px-3 py-1.5 text-sm text-[#2E3033]">{m.name}</span>
                                </li>
                            ))}
                        </ul>
                    </motion.div>

                    {/* Phones and tablets: the same twelve weeks, top to bottom. */}
                    <div className="lg:hidden">
                        <p className="mb-4 text-sm font-medium text-[#2E3033]">{RECURRENCE.incident}</p>
                        <ol className="flex flex-col">
                            {WEEKS.map((w) => {
                                const m = at(w);
                                const fixed = w === fixWeek;
                                const clear = w > fixWeek;
                                return (
                                    <li key={w} className="grid min-h-9 grid-cols-[40px_24px_minmax(0,1fr)] items-center gap-x-2">
                                        <span className={`text-sm ${fixed ? "font-medium text-[#0061AF]" : "text-[#55595E]"}`}>W{w}</span>
                                        <span aria-hidden className="flex justify-center">
                                            {fixed ? (
                                                <span className="h-6 w-3 rounded-[3px] bg-[#0061AF]" />
                                            ) : clear ? (
                                                <span className="size-3 rounded-[3px] border border-[#A9D5BC] bg-[#EEF6F1]" />
                                            ) : (
                                                <span className="size-3 rounded-[3px] bg-[#1A3454]" />
                                            )}
                                        </span>
                                        <span className={`py-1.5 text-sm ${fixed ? "font-medium text-[#0061AF]" : clear ? "text-[#00794C]" : "text-[#2E3033]"}`}>
                                            {fixed ? RECURRENCE.fix : clear ? (w === fixWeek + 1 ? RECURRENCE.after : "") : m ? m.name : ""}
                                        </span>
                                    </li>
                                );
                            })}
                        </ol>
                    </div>
                </div>
            </div>
        </section>
    );
}

// ---------------------------------------------------------------------------
// 6. Prioritisation: impact against urgency. Tone darkens with priority.
// ---------------------------------------------------------------------------

const PRIORITY = {
    P1: "bg-[#004174] text-white",
    P2: "bg-[#D5E2F2] text-[#004174]",
    P3: "bg-[#E8F1FA] text-[#004174]",
    P4: "bg-[#F3F6F9] text-[#55595E]",
};
const IMPACT = [...LEVELS].reverse();

export function Priority() {
    const [hover, setHover] = useState(null);
    const axis = (on) => `transition-colors duration-300 ${on ? "font-medium text-[#0061AF]" : "text-[#55595E]"}`;
    return (
        <section className={`${section} bg-[#F3F6F9]`}>
            <div className="flex flex-col gap-10 sm:gap-12">
                <Header title="How Tickets " accent="Are Ranked" lead="Impact and urgency decide the priority, so the loudest request does not jump the queue." />
                <div className={card}>
                    <ExampleLabel className="mb-6 font-normal text-[#55595E]">Illustrative example.</ExampleLabel>
                    <div className="mx-auto grid max-w-[860px] grid-cols-[64px_repeat(3,minmax(0,1fr))] gap-2 sm:grid-cols-[96px_repeat(3,minmax(0,1fr))] sm:gap-3">
                        <span className="self-end pb-1 text-sm font-medium text-[#2E3033]">Impact</span>
                        <span className="col-span-3" />
                        {MATRIX.map((row, ri) => (
                            <div key={IMPACT[ri]} className="contents">
                                <span className={`flex items-center text-sm sm:justify-end sm:pr-3 ${axis(hover?.[0] === ri)}`}>{IMPACT[ri]}</span>
                                {row.map((p, ci) => {
                                    const example = ri === 0 && ci === 2;
                                    return (
                                        <div
                                            key={ci}
                                            onMouseEnter={() => setHover([ri, ci])}
                                            onMouseLeave={() => setHover(null)}
                                            className={`flex min-h-[72px] flex-col gap-2 rounded-ui-sm p-3 outline outline-2 outline-offset-2 transition-[outline-color] duration-300 sm:min-h-[100px] sm:p-4 ${PRIORITY[p]} ${hover?.[0] === ri && hover?.[1] === ci ? "outline-[#0061AF]" : "outline-transparent"}`}
                                        >
                                            <span className="text-lg font-medium leading-none">{p}</span>
                                            {example && <span className="hidden text-sm leading-[1.4] text-white/85 md:block">{MATRIX_EXAMPLE}</span>}
                                        </div>
                                    );
                                })}
                            </div>
                        ))}
                        <span />
                        {LEVELS.map((l, ci) => (
                            <span key={l} className={`pt-1 text-center text-sm ${axis(hover?.[1] === ci)}`}>{l}</span>
                        ))}
                        <span />
                        <span className="col-span-3 text-center text-sm font-medium text-[#2E3033]">Urgency</span>
                    </div>
                    <p className="mt-6 text-sm text-[#2E3033] md:hidden">
                        <span className="font-medium">P1 example:</span> {MATRIX_EXAMPLE}.
                    </p>
                    <p className="mt-4 text-center text-sm text-[#55595E] md:mt-8">Response targets for each priority are agreed in contract.</p>
                </div>
            </div>
        </section>
    );
}

// ---------------------------------------------------------------------------
// 7. Documentation: one knowledge article with its parts called out. A
// callout and its field light up together on hover.
// ---------------------------------------------------------------------------

function Badge({ n, on }) {
    return (
        <span className={`flex size-6 shrink-0 items-center justify-center rounded-[4px] text-xs font-medium tabular-nums transition-colors duration-300 ${on ? "bg-[#004174] text-white" : "bg-[#0061AF] text-white"}`}>
            {n}
        </span>
    );
}

export function Knowledge() {
    const [active, setActive] = useState(null);
    const bind = (i) => ({ onMouseEnter: () => setActive(i), onMouseLeave: () => setActive(null) });
    const rows = ARTICLE.fields.length;
    return (
        <section className={`${section} bg-white`}>
            <div className="flex flex-col gap-10 sm:gap-12">
                <Header
                    title="Knowledge "
                    accent="That Stays"
                    lead="When the person who knows the answer moves on, the answer stays in a short article anyone on the team can use."
                />
                <div className={card}>
                    <ExampleLabel className="mb-6 font-normal text-[#55595E]">Illustrative example: one article.</ExampleLabel>
                    <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_minmax(0,560px)_minmax(0,1fr)] lg:gap-x-6">
                        <div aria-hidden className="hidden rounded-ui-md bg-[#EEF4FA] lg:col-start-2 lg:row-start-1 lg:block" style={{ gridRow: `1 / span ${rows + 1}` }} />
                        <h3 className="flex items-center gap-2.5 rounded-t-ui-md bg-[#EEF4FA] px-5 pb-3 pt-5 text-lg font-medium text-[#2E3033] lg:col-start-2 lg:row-start-1 lg:bg-transparent">
                            <FileText aria-hidden strokeWidth={1.75} className="size-5 shrink-0 text-[#55595E]" />
                            {ARTICLE.title}
                        </h3>
                        {ARTICLE.fields.map((f, i) => {
                            const on = active === i;
                            const last = i === rows - 1;
                            const row = { gridRow: `${i + 2} / span 1` };
                            return (
                                <div key={f.name} className="contents">
                                    <p
                                        {...bind(i)}
                                        style={row}
                                        className={`hidden items-center gap-3 text-sm transition-colors duration-300 lg:flex ${f.side === "left" ? "justify-end text-right lg:col-start-1" : "flex-row-reverse justify-end lg:col-start-3"} ${on ? "text-[#0061AF]" : "text-[#2E3033]"}`}
                                    >
                                        {f.callout}
                                        <Badge n={i + 1} on={on} />
                                    </p>
                                    <div style={row} className={`bg-[#EEF4FA] px-5 lg:col-start-2 lg:bg-transparent ${last ? "rounded-b-ui-md pb-5" : "pb-2.5"}`}>
                                        <div
                                            {...bind(i)}
                                            className={`flex flex-col gap-1 rounded-ui-sm border bg-white px-4 py-3 transition-colors duration-300 ${on ? "border-[#0061AF]" : "border-[#E2E6EC]"}`}
                                        >
                                            <span className="flex flex-col items-start gap-1.5">
                                                <span className="text-sm font-medium text-[#0061AF]">{f.name}</span>
                                                <span className="flex items-center gap-2 text-sm text-[#55595E] lg:hidden">
                                                    <Badge n={i + 1} />
                                                    {f.callout}
                                                </span>
                                            </span>
                                            <span className="text-base text-[#2E3033]">{f.value}</span>
                                            {f.flag && <span className="mt-1.5 self-start rounded-[4px] border border-[#C9D3DE] bg-[#EEF0F3] px-2.5 py-1 text-sm text-[#2E3033]">{f.flag}</span>}
                                        </div>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </div>
        </section>
    );
}

// ---------------------------------------------------------------------------
// 8. Platforms: grouped by what each one does for the business.
// ---------------------------------------------------------------------------

export function Platforms() {
    return (
        <section className={`${section} bg-[#F3F6F9]`}>
            <div className="flex flex-col gap-10 sm:gap-12">
                <Header title="Platforms " accent="We Support" lead="Grouped by what each one does for the business." />
                <div className={card}>
                    <ul className="flex flex-col">
                        {PLATFORM_GROUPS.map((g) => (
                            <li key={g.name} className="group grid grid-cols-1 gap-3 border-b border-[#E2E6EC] py-5 first:pt-0 md:grid-cols-[240px_minmax(0,1fr)] md:items-center md:gap-6">
                                <h3 className="text-base font-medium text-[#2E3033] transition-colors duration-300 group-hover:text-[#0061AF]">{g.name}</h3>
                                <ul className="flex flex-wrap gap-3">
                                    {g.items.map((x) => (
                                        <li
                                            key={x.name}
                                            className="flex h-12 items-center gap-2.5 rounded-ui-sm border border-[#E2E6EC] bg-[#F7F9FB] px-4 transition-[border-color,background-color] duration-300 group-hover:border-[#C5D6E6] group-hover:bg-white"
                                        >
                                            {x.logo && <Image src={x.logo} alt="" width={x.w} height={x.h} style={{ width: x.w, height: x.h }} className="shrink-0 object-contain" />}
                                            {x.suffix ? (
                                                <span className="text-base font-medium text-[#108ECE]">
                                                    {x.suffix}
                                                    <span className="sr-only"> ({x.name})</span>
                                                </span>
                                            ) : (
                                                <span className={`text-base ${x.logo ? "font-medium text-[#2E3033]" : "text-[#55595E]"}`}>{x.name}</span>
                                            )}
                                        </li>
                                    ))}
                                </ul>
                            </li>
                        ))}
                    </ul>
                    <p className="mt-5 text-xs leading-[1.5] text-[#717782]">
                        Names describe platforms we work with. They do not imply a vendor partnership, accreditation or certification. Logos are trademarks of their owners.
                    </p>
                </div>
            </div>
        </section>
    );
}
