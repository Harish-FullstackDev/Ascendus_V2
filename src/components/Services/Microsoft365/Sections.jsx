"use client";

import { useLayoutEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion, useInView, useReducedMotion } from "framer-motion";
import {
    ArrowDown,
    BarChart3,
    Check,
    FileText,
    Handshake,
    Lightbulb,
    Lock,
    Megaphone,
    Search,
    SearchCheck,
    Settings2,
    ShieldCheck,
    TrendingUp,
    UsersRound,
    Workflow,
} from "lucide-react";
import { Heading, Lead, ease, section, shadow } from "@/components/Services/DigitalEngineering/Common";

// Microsoft 365 (playbook section 37). One idea runs down the page: the same
// tools everyone already has, given a structure people agree on and use.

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

// ---------------------------------------------------------------------------
// 3. Business challenges: the four playbook problems, each shown as what
// happens today and what changes with a plan.
// ---------------------------------------------------------------------------

const PROBLEMS = [
    { Icon: FileText, title: "Scattered documents", today: "Files sit in email, personal drives and old folders.", plan: "Documents live in one agreed place with a clear owner." },
    { Icon: UsersRound, title: "Inconsistent collaboration", today: "Each group sets up chats and sites its own way.", plan: "Teams and SharePoint follow one simple pattern." },
    { Icon: Lock, title: "Unmanaged sharing", today: "Links and permissions grow without a review.", plan: "Access is reviewed and sharing follows clear rules." },
    { Icon: TrendingUp, title: "Low adoption", today: "Tools are rolled out, then people return to old habits.", plan: "Adoption is planned with the people who will use it." },
];

export function Problems() {
    const reveal = useReveal();
    return (
        <section className={`${section} bg-white`}>
            <div className="flex flex-col gap-10 sm:gap-12">
                <div className="flex flex-col gap-3">
                    <Heading accent="Slow Teams Down" className="max-w-[640px]">Four Everyday Problems That </Heading>
                    <Lead className="max-w-[767px]">Each one is common, visible to staff and fixable with a plan.</Lead>
                </div>
                <ul className="grid grid-cols-1 gap-4 md:grid-cols-2">
                    {PROBLEMS.map(({ Icon, title, today, plan }, i) => (
                        <motion.li
                            key={title}
                            {...reveal({ opacity: 0, y: 14 }, { opacity: 1, y: 0 }, 0.5, i * 0.08)}
                            className="flex flex-col gap-4 rounded-ui-md border border-[#D3DAE2] bg-white p-5 sm:p-6"
                        >
                            <h3 className="flex items-center gap-3 text-xl font-medium text-[#2E3033]">
                                <span aria-hidden className="grid size-10 shrink-0 place-items-center rounded-[10px] bg-[#ECF2F9]">
                                    <Icon strokeWidth={1.75} className="size-5 text-[#1C5F85]" />
                                </span>
                                {title}
                            </h3>
                            <div className="flex flex-col gap-2">
                                <p className="flex flex-col gap-0.5 rounded-ui-sm bg-[#F3F6F9] px-4 py-3 sm:flex-row sm:gap-3">
                                    <span className="w-24 shrink-0 text-sm text-[#55595E]">Today</span>
                                    <span className="text-base text-[#55595E]">{today}</span>
                                </p>
                                <p className="flex flex-col gap-0.5 rounded-ui-sm bg-[#ECF2F9] px-4 py-3 sm:flex-row sm:gap-3">
                                    <span className="w-24 shrink-0 text-sm text-[#1C5F85]">With a plan</span>
                                    <span className="text-base font-medium text-[#004174]">{plan}</span>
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
// 4/5. Solution and offerings: the four playbook capabilities as rows, each
// with three things we do and what you get. The row under the pointer lights.
// ---------------------------------------------------------------------------

const COVER = [
    { Icon: Search, title: "Microsoft 365 assessment", does: ["Review how teams collaborate today", "Map where documents, groups and sharing sit", "Compare the setup with how people work"], get: "A clear picture of the current environment" },
    { Icon: Workflow, title: "Teams and SharePoint use cases", does: ["Decide where conversations and files belong", "Outline team and site structure", "Agree simple naming and ownership"], get: "Use cases the business can adopt" },
    { Icon: ShieldCheck, title: "Access considerations", does: ["Review who can see, edit and share", "Consider sharing outside the organisation", "Define who administers what"], get: "Clear rules for access and administration" },
    { Icon: Megaphone, title: "Adoption planning", does: ["Plan guidance for each user group", "Plan communication and support", "Check use with the people involved"], get: "An adoption plan, not just a rollout" },
];

export function Coverage() {
    const reveal = useReveal();
    return (
        <section id="what-we-cover" className={`${section} scroll-mt-[68px] bg-[#F3F6F9]`}>
            <div className="flex flex-col gap-10 sm:gap-12">
                <div className="flex flex-col gap-3">
                    <Heading accent="Cover" className="max-w-[560px]">What We </Heading>
                    <Lead className="max-w-[767px]">We assess collaboration needs and plan adoption, information management and administration practices.</Lead>
                </div>
                <ul className="flex flex-col gap-3">
                    {COVER.map(({ Icon, title, does, get }, i) => (
                        <motion.li
                            key={title}
                            {...reveal({ opacity: 0, y: 12 }, { opacity: 1, y: 0 }, 0.5, i * 0.07)}
                            className="group grid grid-cols-1 gap-5 rounded-ui-md border border-[#D3DAE2] bg-white p-5 transition-[background-color,border-color,box-shadow] duration-300 hover:border-[#1C5F85] hover:bg-[#F7FAFD] hover:shadow-[0px_10px_28px_rgba(10,58,82,0.08)] sm:p-6 lg:grid-cols-[minmax(0,4fr)_minmax(0,5fr)_minmax(0,3fr)] lg:items-center lg:gap-8"
                        >
                            <h3 className="flex items-center gap-3 text-lg font-medium text-[#2E3033] sm:text-xl">
                                <span aria-hidden className="grid size-10 shrink-0 place-items-center rounded-[10px] bg-[#ECF2F9] transition-colors duration-300 group-hover:bg-[#004174]">
                                    <Icon strokeWidth={1.75} className="size-5 text-[#1C5F85] transition-colors duration-300 group-hover:text-white" />
                                </span>
                                {title}
                            </h3>
                            <ul className="flex flex-col gap-1.5 lg:border-l lg:border-[#E2E7EC] lg:pl-8">
                                {does.map((d) => (
                                    <li key={d} className="flex items-start gap-2.5 text-base text-[#55595E]">
                                        <Check aria-hidden strokeWidth={2} className="mt-1 size-4 shrink-0 text-[#2D8EC5]" />
                                        {d}
                                    </li>
                                ))}
                            </ul>
                            <p className="flex flex-col gap-1">
                                <span className="text-sm text-[#55595E]">You get</span>
                                <span className="text-lg font-medium leading-snug text-[#0061AF]">{get}</span>
                            </p>
                        </motion.li>
                    ))}
                </ul>
            </div>
        </section>
    );
}

// ---------------------------------------------------------------------------
// Teams and SharePoint use cases: what each is for, side by side, and the
// one-line rule that joins them.
// ---------------------------------------------------------------------------

const FIT = [
    { name: "Microsoft Teams", logo: "/logos/tech/teams.svg", uses: ["Daily conversation and meetings", "Quick questions between colleagues", "A shared working space for each group"] },
    { name: "SharePoint", logo: "/logos/tech/sharepoint.svg", uses: ["Document libraries with clear owners", "Team and intranet sites", "Permissions and search"] },
];

export function TeamsSharePoint() {
    const reveal = useReveal();
    return (
        <section className={`${section} bg-white`}>
            <div className="flex flex-col gap-10 sm:gap-12">
                <div className="flex flex-col gap-3">
                    <Heading accent="SharePoint Fit" className="max-w-[560px]">Where Teams and </Heading>
                    <Lead className="max-w-[767px]">Most confusion comes from using both for everything. We agree what belongs where, so people stop guessing.</Lead>
                </div>
                <div className="flex flex-col gap-4">
                    <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                        {FIT.map((f, i) => (
                            <motion.div
                                key={f.name}
                                {...reveal({ opacity: 0, y: 14 }, { opacity: 1, y: 0 }, 0.5, i * 0.1)}
                                className="flex flex-col gap-4 rounded-ui-md border border-[#D3DAE2] bg-[#F8FAFC] p-5 sm:p-6"
                            >
                                <h3 className="flex items-center gap-3 border-b border-[#D3DAE2] pb-4 text-xl font-medium text-[#2E3033]">
                                    <Image src={f.logo} alt="" width={32} height={32} className="size-8 object-contain" />
                                    {f.name}
                                </h3>
                                <ul className="flex flex-col">
                                    {f.uses.map((u) => (
                                        <li key={u} className="border-b border-[#E2E7EC] py-3 text-base text-[#55595E] last:border-0">{u}</li>
                                    ))}
                                </ul>
                            </motion.div>
                        ))}
                    </div>
                    <motion.p
                        {...reveal({ opacity: 0, y: 10 }, { opacity: 1, y: 0 }, 0.5, 0.25)}
                        className={`rounded-ui-md bg-[#004174] px-6 py-4 text-center text-base font-medium text-white ${shadow}`}
                    >
                        Together: conversation in Teams, documents managed in SharePoint, access considered for both.
                    </motion.p>
                </div>
            </div>
        </section>
    );
}

// ---------------------------------------------------------------------------
// Delivery methodology: the six shared stages. Every card is plain at rest;
// the one under the pointer lights (border, icon tile and title), colour only.
// ---------------------------------------------------------------------------

const STAGES = [
    { Icon: BarChart3, name: "Understand", text: "Agree the business goals and who is involved." },
    { Icon: SearchCheck, name: "Assess", text: "Review collaboration needs and the current Microsoft 365 setup.", start: true },
    { Icon: Lightbulb, name: "Strategise", text: "Choose use cases and shape the adoption plan." },
    { Icon: Settings2, name: "Implement", text: "Set up the agreed structures and access practices." },
    { Icon: Workflow, name: "Optimise", text: "Adjust based on how teams actually work." },
    { Icon: Handshake, name: "Support", text: "Stay available as needs change." },
];

export function Engagement() {
    const reveal = useReveal();
    return (
        <section className={`${section} bg-[#F3F6F9]`}>
            <div className="flex flex-col gap-10 sm:gap-12">
                <div className="flex flex-col gap-3">
                    <Heading accent="Engagement Runs" className="max-w-[560px]">How an </Heading>
                    <Lead className="max-w-[767px]">Six stages. Assess is where this work begins.</Lead>
                </div>
                <ol className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
                    {STAGES.map(({ Icon, name, text, start }, i) => (
                        <motion.li
                            key={name}
                            {...reveal({ opacity: 0, y: 12 }, { opacity: 1, y: 0 }, 0.5, i * 0.06)}
                            className="group flex flex-col gap-3 rounded-ui-md border border-[#D3DAE2] bg-white p-5 transition-[border-color,box-shadow] duration-300 hover:border-[#1C5F85] hover:shadow-[0px_10px_28px_rgba(10,58,82,0.10)] sm:p-6"
                        >
                            <span aria-hidden className="grid size-10 place-items-center rounded-[10px] bg-[#ECF2F9] transition-colors duration-300 group-hover:bg-[#004174]">
                                <Icon strokeWidth={1.75} className="size-5 text-[#1C5F85] transition-colors duration-300 group-hover:text-white" />
                            </span>
                            <h3 className="text-lg font-medium text-[#2E3033] transition-colors duration-300 group-hover:text-[#0061AF]">{name}</h3>
                            <p className="text-base font-light leading-[1.5] text-[#55595E]">{text}</p>
                            {start && <p className="text-sm font-medium text-[#1C5F85]">This work starts here</p>}
                        </motion.li>
                    ))}
                </ol>
            </div>
        </section>
    );
}

// ---------------------------------------------------------------------------
// Technologies and platforms: where teams work, into Microsoft 365, out to the
// tools around it. The page's one authored motion: the connectors draw in,
// then out, as the diagram enters.
// ---------------------------------------------------------------------------

const WORK = [
    { name: "Microsoft Teams", logo: "/logos/tech/teams.svg" },
    { name: "SharePoint", logo: "/logos/tech/sharepoint.svg" },
];
const CONNECTED = [
    { name: "Power Apps", logo: "/logos/tech/power-apps.svg", w: 22 },
    { name: "Power Automate", logo: "/logos/tech/power-automate.svg", w: 22 },
    { name: "Power BI", logo: "/logos/tech/power-bi.svg", w: 22 },
    { name: "Microsoft Azure", logo: "/logos/tech/azure.svg", w: 22 },
    { name: "SAP", logo: "/logos/tech/sap.svg", w: 46 },
];

function Tile({ tool, delay, reveal, tileRef }) {
    return (
        <motion.li
            ref={tileRef}
            {...reveal({ opacity: 0, scale: 0.96 }, { opacity: 1, scale: 1 }, 0.4, delay)}
            className="relative z-10 flex min-h-12 items-center justify-center gap-2.5 rounded-ui-sm border border-[#D3DAE2] bg-white px-3"
        >
            <Image src={tool.logo} alt="" width={tool.w ?? 24} height={24} style={{ width: tool.w ?? 24 }} className="h-6 object-contain" />
            <span className="text-sm font-medium text-[#2E3033]">{tool.name}</span>
        </motion.li>
    );
}

// Phones and tablets: the same flow read top to bottom, a short line with an
// arrow drawing down between the three blocks.
function DownConnector({ reveal, delay }) {
    return (
        <motion.span aria-hidden {...reveal({ scaleY: 0, opacity: 0 }, { scaleY: 1, opacity: 1 }, 0.4, delay)} className="relative mx-auto block h-8 w-px origin-top bg-[#2D8EC5] lg:hidden">
            <ArrowDown strokeWidth={1.75} className="absolute -bottom-2 left-1/2 size-[18px] -translate-x-1/2 text-[#2D8EC5]" />
        </motion.span>
    );
}

export function ToolsAround() {
    const reveal = useReveal();
    const reduce = useReducedMotion();
    const wrap = useRef(null);
    const hub = useRef(null);
    const work = useRef([]);
    const tools = useRef([]);
    const [wires, setWires] = useState(null);
    const inView = useInView(wrap, { once: true, amount: 0.3 });

    // Desktop: measured curves fan in from each work tile to the hub's left
    // edge, and fan out from its right edge to every connected tool.
    useLayoutEffect(() => {
        const el = wrap.current;
        if (!el) return undefined;
        const measure = () => {
            const h = hub.current?.getBoundingClientRect();
            if (!h || window.innerWidth < 1024) return setWires(null);
            const c = el.getBoundingClientRect();
            const mid = h.top + h.height / 2 - c.top;
            const curve = (x1, y1, x2, y2) => {
                const dx = (x2 - x1) * 0.6;
                return `M${x1} ${y1} C${x1 + dx} ${y1}, ${x2 - dx} ${y2}, ${x2} ${y2}`;
            };
            const inn = work.current.map((n) => {
                const r = n.getBoundingClientRect();
                return curve(r.right - c.left, r.top + r.height / 2 - c.top, h.left - c.left - 4, mid);
            });
            const out = tools.current.map((n) => {
                const r = n.getBoundingClientRect();
                const y = r.top + r.height / 2 - c.top;
                return { d: curve(h.right - c.left, mid, r.left - c.left - 4, y), tip: [r.left - c.left - 4, y] };
            });
            setWires({ inn, out });
        };
        measure();
        const ro = new ResizeObserver(measure);
        ro.observe(el);
        // Again once the tiles have settled from their entrance scale.
        const t = inView ? setTimeout(measure, 1600) : 0;
        return () => {
            ro.disconnect();
            clearTimeout(t);
        };
    }, [inView]);

    const draw = (delay) => ({
        initial: { pathLength: 0, opacity: 0 },
        animate: inView ? { pathLength: 1, opacity: 1 } : { pathLength: 0, opacity: 0 },
        transition: reduce ? { duration: 0 } : { duration: 0.55, ease, delay },
    });

    return (
        <section className={`${section} bg-white`}>
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center lg:gap-16">
                {/* Heading and lead sit at the top of the row, not centred. */}
                <div className="flex flex-col gap-3 lg:col-span-4 lg:self-start">
                    <Heading accent="the Tools Around It">Microsoft 365 with </Heading>
                    <Lead>Teams and SharePoint are where people work. The same accounts and structure reach the apps, automation and data around them.</Lead>
                </div>
                <div ref={wrap} className="relative grid grid-cols-1 items-center gap-4 lg:col-span-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)_minmax(0,1fr)] lg:gap-14">
                    {wires && (
                        <svg aria-hidden className="pointer-events-none absolute inset-0 hidden h-full w-full overflow-visible lg:block">
                            {wires.inn.map((d, i) => (
                                <motion.path key={`in${i}`} d={d} fill="none" stroke="#2D8EC5" strokeWidth="1.5" strokeLinecap="round" {...draw(0.3 + i * 0.08)} />
                            ))}
                            {wires.out.map(({ d, tip }, i) => (
                                <g key={`out${i}`}>
                                    <motion.path d={d} fill="none" stroke="#2D8EC5" strokeWidth="1.5" strokeLinecap="round" {...draw(0.95 + i * 0.07)} />
                                    <motion.path
                                        d={`M${tip[0] - 6} ${tip[1] - 4.5} L${tip[0]} ${tip[1]} L${tip[0] - 6} ${tip[1] + 4.5}`}
                                        fill="none"
                                        stroke="#2D8EC5"
                                        strokeWidth="1.5"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        initial={{ opacity: 0 }}
                                        animate={{ opacity: inView ? 1 : 0 }}
                                        transition={reduce ? { duration: 0 } : { duration: 0.2, delay: 1.4 + i * 0.07 }}
                                    />
                                </g>
                            ))}
                        </svg>
                    )}
                    <div className="flex flex-col gap-2">
                        <p className="text-sm text-[#55595E]">Where teams work</p>
                        <ul className="flex flex-col gap-2">
                            {WORK.map((t, i) => <Tile key={t.name} tool={t} delay={i * 0.08} reveal={reveal} tileRef={(n) => (work.current[i] = n)} />)}
                        </ul>
                    </div>
                    <DownConnector reveal={reveal} delay={0.3} />
                    <motion.div
                        ref={hub}
                        {...reveal({ opacity: 0, y: 10 }, { opacity: 1, y: 0 }, 0.5, 0.6)}
                        className={`relative z-10 flex flex-col items-center gap-3 rounded-ui-md border border-[#1C5F85] bg-[#ECF2F9] px-5 py-7 text-center ${shadow}`}
                    >
                        <Image src="/logos/tech/microsoft-365.svg" alt="" width={36} height={36} className="size-9 object-contain" />
                        <span className="text-xl font-medium text-[#00223D]">Microsoft 365</span>
                        <span className="h-px w-16 bg-[#2D8EC5]" />
                        <span className="text-sm text-[#55595E]">One shared structure</span>
                    </motion.div>
                    <DownConnector reveal={reveal} delay={0.8} />
                    <div className="flex flex-col gap-2">
                        <p className="text-sm text-[#55595E]">Connected tools</p>
                        <ul className="grid grid-cols-2 gap-2 lg:grid-cols-1">
                            {CONNECTED.map((t, i) => <Tile key={t.name} tool={t} delay={0.9 + i * 0.06} reveal={reveal} tileRef={(n) => (tools.current[i] = n)} />)}
                        </ul>
                    </div>
                </div>
            </div>
        </section>
    );
}

// ---------------------------------------------------------------------------
// Who it helps: each role and what changes for them.
// ---------------------------------------------------------------------------

const ROLES = [
    { role: "CIOs and IT directors", gain: "A Microsoft 365 setup that is tidy, consistent and easier to support." },
    { role: "COOs", gain: "Departments that work the same way, with less time lost looking for files." },
    { role: "Chief digital officers", gain: "An adoption plan that people follow after the rollout." },
];

export function WhoItHelps() {
    return (
        <section className={`${section} bg-[#F3F6F9]`}>
            <div className="flex flex-col gap-10">
                <div className="flex flex-col gap-3">
                    <Heading accent="Helps" className="max-w-[560px]">Who It </Heading>
                    <Lead className="max-w-[767px]">The same work answers a different question for each person around the table.</Lead>
                </div>
                <dl className="flex flex-col border-t border-[#C9CFD6]">
                    {ROLES.map((r) => (
                        <div key={r.role} className="grid grid-cols-1 gap-1 border-b border-[#C9CFD6] py-5 sm:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] sm:items-baseline sm:gap-8">
                            <dt className="text-lg font-medium text-[#2E3033] sm:text-xl">{r.role}</dt>
                            <dd className="text-base font-light leading-[1.5] text-[#55595E] sm:text-lg">{r.gain}</dd>
                        </div>
                    ))}
                </dl>
            </div>
        </section>
    );
}
