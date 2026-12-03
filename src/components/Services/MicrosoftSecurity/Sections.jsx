"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { EyeOff, KeyRound, ListX, MailWarning, MonitorOff, Radar, ShieldCheck } from "lucide-react";
import { Heading, Lead, ease, section } from "@/components/Services/DigitalEngineering/Common";
import { FaqList } from "@/components/Services/Hub/Sections";
import useAutoCycle from "@/components/Services/Hub/useAutoCycle";

// Microsoft Security. One idea runs down the page: identity, devices, email,
// data and cloud reviewed as one connected picture, not five separate tools.

// Same props on server and client; reduced motion snaps to the end state.
function useReveal() {
    const reduce = useReducedMotion();
    return (from, to, duration, delay = 0) => ({
        initial: from,
        whileInView: to,
        viewport: { once: true, amount: 0.25 },
        transition: reduce ? { duration: 0 } : { duration, ease, delay },
    });
}

// Thin bar that fills over one auto-cycle step; only rendered while playing.
function StepBar({ step, playing, id, className = "" }) {
    if (!playing) return null;
    return (
        <motion.span
            key={`${id}-${playing}`}
            aria-hidden
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: step / 1000, ease: "linear" }}
            className={`absolute inset-x-0 bottom-0 h-0.5 origin-left bg-[#8BB0DA] ${className}`}
        />
    );
}

// ---------------------------------------------------------------------------
// Business challenges: five weak spots, each as what happens today and what
// the review changes. Cycles on its own; hover or focus picks a card.
// ---------------------------------------------------------------------------

const SPOTS = [
    { Icon: KeyRound, title: "Weak access practices", today: "Shared passwords and broad permissions.", after: "Identity and access reviewed and tightened." },
    { Icon: MonitorOff, title: "Unmanaged endpoints", today: "Devices nobody tracks or updates.", after: "Endpoint planning brings devices into one approach." },
    { Icon: MailWarning, title: "Phishing exposure", today: "Suspicious email reaching staff.", after: "Email protection planned alongside user guidance." },
    { Icon: ListX, title: "Inconsistent policies", today: "Different rules for different teams.", after: "Policies aligned across the environment." },
    { Icon: EyeOff, title: "Limited monitoring", today: "Problems noticed late.", after: "Monitoring and response coordinated where available." },
];
const SPOT_STEP = 3600;

export function WeakSpots() {
    const reveal = useReveal();
    const { active, setActive, playing, bind } = useAutoCycle(SPOTS.length, SPOT_STEP);
    return (
        <section className={`${section} bg-[#F3F6F9]`}>
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-16">
                <div className="flex flex-col gap-3 lg:col-span-4">
                    <Heading accent="One Connected Answer">Five Weak Spots, </Heading>
                    <Lead>Each one is common, and each one weakens the others. A single review looks at them together.</Lead>
                </div>
                <ul {...bind} className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-8 xl:grid-cols-3">
                    {SPOTS.map(({ Icon, title, today, after }, i) => {
                        const on = i === active;
                        return (
                            <motion.li
                                key={title}
                                tabIndex={0}
                                onMouseEnter={() => setActive(i)}
                                onFocus={() => setActive(i)}
                                {...reveal({ opacity: 0, y: 14 }, { opacity: 1, y: 0 }, 0.5, i * 0.07)}
                                className={`relative flex flex-col gap-3 overflow-hidden rounded-ui-md border bg-white p-4 outline-none transition-[border-color,box-shadow] duration-300 focus-visible:ring-2 focus-visible:ring-[#5189C5] sm:p-5 ${on ? "border-[#5189C5] shadow-[0px_10px_28px_rgba(10,58,82,0.10)]" : "border-[#D3DAE2]"}`}
                            >
                                <h3 className="flex items-center gap-3 text-lg font-medium text-[#2E3033]">
                                    <span aria-hidden className={`grid size-9 shrink-0 place-items-center rounded-[8px] transition-colors duration-300 ${on ? "bg-[#0061AF] text-white" : "bg-[#C9D0D8] text-[#1A3454]"}`}>
                                        <Icon strokeWidth={1.75} className="size-[18px]" />
                                    </span>
                                    {title}
                                </h3>
                                <p className="rounded-ui-sm bg-[#ECF2F9] px-3 py-2.5 text-sm leading-[1.5] text-[#005192]">{today}</p>
                                <p className={`mt-auto rounded-ui-sm px-3 py-2.5 text-sm font-medium leading-[1.5] transition-colors duration-300 ${on ? "bg-[#0061AF] text-white" : "bg-[#D5E2F2] text-[#003056]"}`}>{after}</p>
                                {on && <StepBar step={SPOT_STEP} playing={playing} id={i} />}
                            </motion.li>
                        );
                    })}
                </ul>
            </div>
        </section>
    );
}

// ---------------------------------------------------------------------------
// What the review covers: three phases, each with its work as cards.
// ---------------------------------------------------------------------------

const PHASES = [
    { phase: "Review", items: [{ name: "Security posture review", text: "Look at how identity, endpoints, email, data and cloud controls work today." }] },
    {
        phase: "Improve",
        items: [
            { name: "Identity and access", text: "Review who can sign in and what they can reach." },
            { name: "Endpoint and email planning", text: "Plan how devices and email are protected and managed." },
            { name: "Policy alignment", text: "Bring policies into line across teams and tools." },
        ],
    },
    { phase: "Respond", items: [{ name: "Response coordination", text: "Where available: agree who acts, and how, when something goes wrong." }] },
];
const PHASE_STEP = 4200;

export function ReviewCovers() {
    const { active, setActive, bind } = useAutoCycle(PHASES.length, PHASE_STEP);
    return (
        <section id="what-the-review-covers" className={`${section} scroll-mt-[68px] bg-white`}>
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-16">
                <div className="flex flex-col gap-3 lg:col-span-4">
                    <Heading accent="Review Covers">What the </Heading>
                    <Lead>We review security requirements and identify improvements across supported Microsoft security capabilities and operating processes.</Lead>
                </div>
                <ol {...bind} className="flex flex-col lg:col-span-8">
                    {PHASES.map(({ phase, items }, i) => {
                        const on = i === active;
                        return (
                            <li
                                key={phase}
                                onMouseEnter={() => setActive(i)}
                                onFocus={() => setActive(i)}
                                className={`relative grid grid-cols-1 gap-3 py-6 sm:grid-cols-[140px_1fr] sm:gap-8 ${i > 0 ? "border-t border-[#D3DAE2]" : "pt-0"}`}
                            >
                                <p className={`pt-1 text-base font-medium transition-colors duration-300 ${on ? "text-[#0061AF]" : "text-[#55595E]"}`}>{phase}</p>
                                <ul className={`grid grid-cols-1 gap-3 ${items.length > 1 ? "md:grid-cols-3" : ""}`}>
                                    {items.map((x) => (
                                        <li
                                            key={x.name}
                                            tabIndex={0}
                                            className={`relative flex flex-col gap-1.5 overflow-hidden rounded-ui-md border p-4 outline-none transition-colors duration-300 focus-visible:ring-2 focus-visible:ring-[#5189C5] sm:p-5 ${on ? "border-[#8BB0DA] bg-[#ECF2F9]" : "border-[#D3DAE2] bg-[#F3F6F9]"}`}
                                        >
                                            <h3 className="text-base font-medium text-[#2E3033] sm:text-lg">{x.name}</h3>
                                            <p className="text-sm font-light leading-[1.5] text-[#55595E] sm:text-base">{x.text}</p>
                                        </li>
                                    ))}
                                </ul>
                            </li>
                        );
                    })}
                </ol>
            </div>
        </section>
    );
}

// ---------------------------------------------------------------------------
// Technologies and platforms: twelve Microsoft capabilities across six areas,
// filterable by area.
// ---------------------------------------------------------------------------

const AREAS = ["Identity", "Devices", "Email & collaboration", "Data", "Cloud", "Monitoring"];

const TOOLS = [
    { name: "Microsoft Entra ID", role: "Sign-in and access", area: "Identity", logo: "/logos/tech/entra-id.svg", text: "Who can sign in, how they prove it, and what they can reach.", looks: "Sign-in methods, admin roles, guest access, shared accounts" },
    { name: "Conditional Access", role: "Access rules", area: "Identity", Icon: ShieldCheck, text: "Rules that decide when access is allowed, challenged or blocked.", looks: "Policy coverage, gaps for specific teams, exceptions" },
    { name: "Microsoft Defender for Endpoint", role: "Endpoint protection", area: "Devices", logo: "/logos/tech/defender.svg", text: "Protection and visibility for laptops, desktops and servers.", looks: "Which devices are covered, update status, alert handling" },
    { name: "Microsoft Intune", role: "Device management", area: "Devices", logo: "/logos/tech/intune.svg", text: "One way to enrol, configure and update company devices.", looks: "Enrolment, device rules, mobile and personal device use" },
    { name: "Exchange Online", role: "Business email", area: "Email & collaboration", logo: "/logos/tech/exchange.svg", text: "Mailboxes, mail flow and the rules around them.", looks: "Mail flow rules, external forwarding, shared mailboxes" },
    { name: "Defender for Office 365", role: "Email protection", area: "Email & collaboration", logo: "/logos/tech/defender.svg", text: "Filters phishing, unsafe links and attachments before they reach staff.", looks: "Anti-phishing policies, link and attachment checks, quarantine" },
    { name: "Microsoft Teams", role: "Team spaces", area: "Email & collaboration", logo: "/logos/tech/teams.svg", text: "Where teams chat, meet and share files day to day.", looks: "Team creation, guest policy, file sharing habits" },
    { name: "Microsoft 365", role: "Productivity platform", area: "Email & collaboration", logo: "/logos/tech/microsoft-365.svg", text: "The platform where most business data and collaboration sit.", looks: "Tenant settings, licensing fit, admin practices" },
    { name: "SharePoint & OneDrive", role: "Files and permissions", area: "Data", logo: "/logos/tech/sharepoint.svg", text: "Where documents live and who can open, edit and share them.", looks: "Site permissions, external sharing, stale access" },
    { name: "Microsoft Purview", role: "Data protection", area: "Data", logo: "/logos/tech/purview.svg", text: "Labels, retention and rules for sensitive information.", looks: "Sensitive data locations, labelling, retention needs" },
    { name: "Microsoft Azure", role: "Cloud foundation", area: "Cloud", logo: "/logos/tech/azure.svg", text: "Cloud services, subscriptions and the controls around them.", looks: "Subscription structure, roles, policy and governance" },
    { name: "Microsoft Sentinel", role: "Monitoring and response", area: "Monitoring", Icon: Radar, text: "Collects security signals so problems are noticed sooner.", looks: "Log sources, alert routing, who responds and how" },
];

function MicrosoftMark() {
    return (
        <svg aria-hidden viewBox="0 0 20 20" className="size-4 shrink-0">
            <rect width="9.5" height="9.5" fill="#F25022" />
            <rect x="10.5" width="9.5" height="9.5" fill="#7FBA00" />
            <rect y="10.5" width="9.5" height="9.5" fill="#00A4EF" />
            <rect x="10.5" y="10.5" width="9.5" height="9.5" fill="#FFB900" />
        </svg>
    );
}

export function Tools() {
    const reduce = useReducedMotion();
    const [area, setArea] = useState(null);
    const shown = area ? TOOLS.filter((t) => t.area === area) : TOOLS;
    // Hover applies a filter only after the pointer rests on a chip, so
    // sweeping across the row does not reshuffle the list on every chip.
    const hoverTimer = useRef();
    useEffect(() => () => clearTimeout(hoverTimer.current), []);
    const pick = (a) => {
        clearTimeout(hoverTimer.current);
        setArea(a);
    };
    const hover = (a) => {
        clearTimeout(hoverTimer.current);
        hoverTimer.current = setTimeout(() => setArea(a), 180);
    };
    const leave = () => clearTimeout(hoverTimer.current);

    // The list box eases to the height of whichever set is showing, instead of
    // jumping when a filter has fewer or more cards.
    const listRef = useRef(null);
    const [listHeight, setListHeight] = useState("auto");
    useEffect(() => {
        const el = listRef.current;
        if (!el) return undefined;
        const ro = new ResizeObserver(() => setListHeight(el.offsetHeight));
        ro.observe(el);
        return () => ro.disconnect();
    }, []);
    const chipProps = (a) => ({
        type: "button",
        "aria-pressed": area === a,
        onMouseEnter: () => hover(a),
        onMouseLeave: leave,
        onFocus: () => pick(a),
        onClick: () => pick(a),
        className: chip(area === a),
    });
    const chip = (on) =>
        `rounded-full border px-4 py-1.5 text-sm font-medium transition-colors duration-200 ${on ? "border-[#0061AF] bg-[#0061AF] text-white" : "border-[#D3DAE2] bg-white text-[#2E3033] hover:border-[#8BB0DA] hover:bg-[#ECF2F9]"}`;

    return (
        <section className={`${section} bg-[#F3F6F9]`}>
            <div className="flex flex-col gap-8">
                <div className="flex flex-col gap-3">
                    <Heading accent="in the Picture" className="max-w-[560px]">Microsoft Tools </Heading>
                    <Lead className="max-w-[767px]">The review looks at how these Microsoft capabilities are set up and used together, so identity, devices, email, data and cloud follow one approach.</Lead>
                    <p className="flex items-center gap-2 text-sm font-medium text-[#1A3454]">
                        <MicrosoftMark />
                        {TOOLS.length} capabilities across {AREAS.length} areas, reviewed as one connected picture
                    </p>
                </div>

                <div role="group" aria-label="Filter tools by area" className="flex flex-wrap gap-2">
                    <button {...chipProps(null)}>All tools</button>
                    {AREAS.map((a) => (
                        <button key={a} {...chipProps(a)}>{a}</button>
                    ))}
                </div>

                {/* The whole list swaps per filter: the old set fades out, then
                    the new set rises in with a short stagger. No per-card layout
                    animation, so cards never slide across each other. */}
                {/* Negative margin plus matching padding leaves room for the card
                    hover shadow, which overflow-hidden would otherwise clip. */}
                <motion.div
                    initial={false}
                    animate={{ height: listHeight }}
                    transition={{ duration: reduce ? 0 : 0.4, ease }}
                    className="-mx-4 -mb-8 -mt-2 overflow-hidden"
                >
                <div ref={listRef} className="px-4 pb-8 pt-2">
                <AnimatePresence mode="wait" initial={false}>
                    <motion.ul
                        key={area ?? "all"}
                        initial="hidden"
                        animate="show"
                        exit="out"
                        variants={{
                            hidden: {},
                            show: { transition: { staggerChildren: reduce ? 0 : 0.04 } },
                            out: { opacity: 0, transition: { duration: reduce ? 0 : 0.14, ease } },
                        }}
                        className="grid grid-cols-1 gap-4 md:grid-cols-2"
                    >
                        {shown.map((t) => (
                            <motion.li
                                key={t.name}
                                variants={{
                                    hidden: reduce ? { opacity: 1 } : { opacity: 0, y: 10 },
                                    show: { opacity: 1, y: 0, transition: { duration: reduce ? 0 : 0.32, ease } },
                                }}
                                className="group flex flex-col gap-4 rounded-ui-md border border-[#D3DAE2] bg-white p-5 transition-[border-color,box-shadow] duration-300 hover:border-[#5189C5] hover:shadow-[0px_10px_28px_rgba(10,58,82,0.10)] sm:p-6"
                            >
                                <div className="flex items-start gap-4">
                                    <span aria-hidden className="grid size-11 shrink-0 place-items-center rounded-[10px] bg-[#F1F3F5] transition-colors duration-300 group-hover:bg-[#ECF2F9]">
                                        {t.logo ? (
                                            <Image src={t.logo} alt="" width={28} height={28} className="size-7 object-contain" />
                                        ) : (
                                            <t.Icon strokeWidth={1.75} className="size-6 text-[#0061AF]" />
                                        )}
                                    </span>
                                    <div className="flex flex-col gap-0.5">
                                        <h3 className="text-lg font-medium text-[#2E3033]">{t.name}</h3>
                                        <p className="text-sm font-medium text-[#0061AF]">{t.role}</p>
                                    </div>
                                </div>
                                <p className="text-base font-light leading-[1.5] text-[#55595E]">{t.text}</p>
                                <p className="mt-auto border-t border-[#E4E7EB] pt-4 text-sm leading-[1.5] text-[#2E3033]">
                                    <span className="font-medium text-[#0061AF]">Review looks at: </span>
                                    {t.looks}
                                </p>
                            </motion.li>
                        ))}
                    </motion.ul>
                </AnimatePresence>
                </div>
                </motion.div>

                <p aria-live="polite" className="rounded-ui-sm bg-[#ECF2F9] px-4 py-3 text-sm text-[#003056]">
                    {area ? `Showing ${shown.length} of ${TOOLS.length} tools in ${area}.` : `Showing all ${TOOLS.length} tools.`} Which ones apply depends on your licences and what is confirmed in scope.
                </p>
            </div>
        </section>
    );
}

// ---------------------------------------------------------------------------
// Who owns what: three nested layers of responsibility.
// ---------------------------------------------------------------------------

export function WhoOwns() {
    const reveal = useReveal();
    const [hover, setHover] = useState(null);
    const layer = (i, base, on) => `${base} transition-[border-color,box-shadow] duration-300 ${hover === i ? on : ""}`;
    return (
        <section className={`${section} bg-white`}>
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-16">
                <div className="flex flex-col gap-3 lg:col-span-4">
                    <Heading accent="Owns What">Who </Heading>
                    <Lead>Security holds when each layer knows its part. The review makes those parts clear.</Lead>
                </div>
                <motion.div
                    {...reveal({ opacity: 0, y: 14 }, { opacity: 1, y: 0 }, 0.5)}
                    onMouseEnter={() => setHover(0)}
                    onMouseLeave={() => setHover(null)}
                    className={layer(0, "flex flex-col gap-4 rounded-ui-md border border-[#8BB0DA] bg-[#ECF2F9] p-4 sm:p-5 lg:col-span-8", "border-[#0061AF]")}
                >
                    <div>
                        <h3 className="text-lg font-medium text-[#003056]">Leadership</h3>
                        <p className="text-sm text-[#55595E]">Sets priorities and accepts risk</p>
                    </div>
                    <motion.div
                        {...reveal({ opacity: 0, y: 10 }, { opacity: 1, y: 0 }, 0.5, 0.15)}
                        onMouseEnter={() => setHover(1)}
                        onMouseLeave={() => setHover(0)}
                        className={layer(1, "flex flex-col gap-4 rounded-ui-md border border-[#AFC9E6] bg-white p-4 sm:p-5", "border-[#0061AF] shadow-[0px_10px_28px_rgba(10,58,82,0.10)]")}
                    >
                        <div>
                            <h3 className="text-lg font-medium text-[#2E3033]">IT</h3>
                            <p className="text-sm text-[#55595E]">Runs the controls day to day</p>
                        </div>
                        <motion.div
                            {...reveal({ opacity: 0, y: 8 }, { opacity: 1, y: 0 }, 0.5, 0.3)}
                            onMouseEnter={() => setHover(2)}
                            onMouseLeave={() => setHover(1)}
                            className={layer(2, "rounded-ui-sm border border-[#8BB0DA] bg-[#ECF2F9] px-4 py-3", "border-[#0061AF] shadow-[0px_10px_28px_rgba(10,58,82,0.10)]")}
                        >
                            <h3 className="text-lg font-medium text-[#003056]">Every team</h3>
                            <p className="text-sm text-[#55595E]">Follows clear, simple policies</p>
                        </motion.div>
                    </motion.div>
                </motion.div>
            </div>
        </section>
    );
}

// ---------------------------------------------------------------------------
// Engagement model: six stages on a vertical line. Cycles on its own; hover
// or focus picks a stage.
// ---------------------------------------------------------------------------

const STAGES = [
    { name: "Understand", text: "Agree the security priorities and what is in scope." },
    { name: "Assess", text: "Review the current posture across identity, endpoints, email, data and cloud." },
    { name: "Strategise", text: "Rank the improvements and plan them." },
    { name: "Implement", text: "Apply agreed changes within supported capabilities." },
    { name: "Optimise", text: "Review policies as the environment changes." },
    { name: "Support", text: "Coordinate response where available." },
];

export function ReviewRuns() {
    const reduce = useReducedMotion();
    const { active, setActive, bind } = useAutoCycle(STAGES.length, 2800);
    return (
        <section className={`${section} bg-[#F3F6F9]`}>
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-16">
                <div className="flex flex-col gap-3 lg:col-span-4">
                    <Heading accent="Review Runs">How a </Heading>
                    <Lead>Six stages, from agreeing priorities to staying available as things change.</Lead>
                </div>
                <ol {...bind} className="relative flex flex-col lg:col-span-8">
                    <span aria-hidden className="absolute bottom-3 left-[5px] top-3 w-px bg-[#D5E2F2]" />
                    <motion.span
                        aria-hidden
                        className="absolute left-[5px] top-3 w-px origin-top bg-[#0061AF]"
                        animate={{ height: `calc(${(active / (STAGES.length - 1)) * 100}% - ${(active / (STAGES.length - 1)) * 24}px)` }}
                        transition={reduce ? { duration: 0 } : { duration: 0.5, ease }}
                    />
                    {STAGES.map((s, i) => {
                        const on = i === active;
                        const done = i < active;
                        return (
                            <li
                                key={s.name}
                                tabIndex={0}
                                onMouseEnter={() => setActive(i)}
                                onFocus={() => setActive(i)}
                                className="relative flex gap-5 rounded-ui-sm py-3 outline-none focus-visible:ring-2 focus-visible:ring-[#5189C5]"
                            >
                                <span
                                    aria-hidden
                                    className={`relative z-10 mt-1.5 size-[11px] shrink-0 rounded-[3px] border-2 transition-colors duration-300 ${on ? "border-[#0061AF] bg-[#0061AF] ring-4 ring-[#D5E2F2]" : done ? "border-[#0061AF] bg-[#0061AF]" : "border-[#0061AF] bg-white"}`}
                                />
                                <div className="flex flex-col gap-0.5">
                                    <h3 className={`text-lg font-medium transition-colors duration-300 ${on ? "text-[#0061AF]" : "text-[#2E3033]"}`}>{s.name}</h3>
                                    <p className="text-base font-light leading-[1.5] text-[#55595E]">{s.text}</p>
                                </div>
                            </li>
                        );
                    })}
                </ol>
            </div>
        </section>
    );
}

// ---------------------------------------------------------------------------
// Industries: photo cards in two columns, each with today's weak spot and what
// the review aims for after.
// ---------------------------------------------------------------------------

// `labels`: the two line labels, before and after.
export function IndustryCards({ title, lead, items, bg = "bg-white", labels = ["Today", "After review"] }) {
    const reveal = useReveal();
    return (
        <section className={`${section} ${bg}`}>
            <div className="flex flex-col gap-10">
                <div className="flex flex-col gap-3">
                    <Heading accent={title.accent} className="max-w-[560px]">{title.text}</Heading>
                    <Lead className="max-w-[767px]">{lead}</Lead>
                </div>
                <ul className="grid grid-cols-1 gap-4 md:grid-cols-2">
                    {items.map((x, i) => (
                        <motion.li
                            key={x.name}
                            {...reveal({ opacity: 0, y: 14 }, { opacity: 1, y: 0 }, 0.5, (i % 2) * 0.08)}
                            className="group grid grid-cols-1 overflow-hidden rounded-ui-md border border-[#D3DAE2] bg-white transition-[border-color,box-shadow] duration-300 hover:border-[#5189C5] hover:shadow-[0px_10px_28px_rgba(10,58,82,0.10)] sm:grid-cols-[36%_1fr]"
                        >
                            <div className="relative aspect-[16/9] overflow-hidden bg-[#565656] sm:aspect-auto sm:min-h-[168px]">
                                <Image src={x.photo} alt={x.alt} fill sizes="(min-width: 768px) 18vw, 100vw" className="object-cover transition-transform duration-500 group-hover:scale-[1.04]" />
                            </div>
                            <div className="flex flex-col justify-center gap-2.5 p-5">
                                <h3 className="text-lg font-medium text-[#2E3033]">{x.name}</h3>
                                <p className="text-sm leading-[1.5] text-[#55595E]">
                                    <span className="font-medium text-[#B4580B]">{labels[0]}: </span>
                                    {x.today}
                                </p>
                                <p className="text-sm leading-[1.5] text-[#2E3033]">
                                    <span className="font-medium text-[#0061AF]">{labels[1]}: </span>
                                    {x.after}
                                </p>
                            </div>
                        </motion.li>
                    ))}
                </ul>
            </div>
        </section>
    );
}

// ---------------------------------------------------------------------------
// FAQ with this page's own heading.
// ---------------------------------------------------------------------------

export function SecurityFaq({ items }) {
    return (
        <section className={`${section} bg-white`}>
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-16">
                <div className="flex flex-col gap-3 lg:col-span-4">
                    <Heading accent="Microsoft Security">Questions About </Heading>
                    <Lead>Something else on your mind? Ask it in the consultation.</Lead>
                </div>
                <FaqList items={items} className="lg:col-span-8" />
            </div>
        </section>
    );
}
