"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
    ArrowDown,
    BarChart3,
    Check,
    ChevronRight, ClipboardCheck, Clock, Code2,
    FileDown,
    FileText,
    Hand, KeyRound,
    LayoutDashboard, LayoutGrid, Mail, MapPin,
    ListChecks,
    MonitorSmartphone, MousePointerClick,
    Network,
    Package,
    ReceiptText,
    ShieldCheck, Unlink,
    ShoppingCart,
    Tag as PriceTag,
    Truck,
    UserCog,
    Workflow,
} from "lucide-react";
import { ExampleLabel, Heading, Lead, Photo, Tag, ease, section, shadow } from "@/components/Services/DigitalEngineering/Common";
import offeringsPhoto from "@/assets/Services/WebApplications/offerings.webp";
import useAutoCycle from "@/components/Services/Hub/useAutoCycle";

// Web Application Development (playbook section 48). One example runs down the
// page: a customer order portal for a building materials distributor.

// ---------------------------------------------------------------------------
// Business challenges: the sales desk inbox beside the portal that answers it.
// Each email sits on the same row as the portal feature that makes it
// unnecessary. The pairs light up in turn; hovering a row holds it.
// ---------------------------------------------------------------------------

const PAIRS = [
    {
        from: "Al Noor Contracting",
        subject: "Where is order 7781? Site is waiting",
        tag: "Limited real-time access",
        TagIcon: Clock,
        Icon: Package,
        name: "Live order status",
        meta: "75% dispatched",
        bar: 75,
    },
    {
        from: "Gulf Build Co.",
        subject: "Re: Re: delivery time tomorrow?",
        tag: "Limited real-time access",
        TagIcon: Clock,
        Icon: MapPin,
        name: "Live delivery tracking",
        meta: "Tomorrow 08:30–10:00",
    },
    {
        from: "Al Noor Contracting",
        subject: "Please resend invoice 2210",
        tag: "Manual process",
        TagIcon: Hand,
        Icon: FileDown,
        name: "Invoice download",
        meta: "PDF ready",
        link: true,
    },
    {
        from: "Riyadh Interiors",
        subject: "Price for 40 bags of cement?",
        tag: "Manual process",
        TagIcon: Hand,
        Icon: ReceiptText,
        name: "Price list and quotes",
        meta: "Contract prices shown",
    },
    {
        from: "Gulf Build Co.",
        subject: "Can't log in to the invoice portal again",
        tag: "Disconnected portals",
        TagIcon: Unlink,
        Icon: KeyRound,
        name: "One login for every portal",
        meta: "Single sign-on",
    },
    {
        from: "Delta Projects",
        subject: "Order form keeps rejecting my item codes",
        tag: "Poor user experience",
        TagIcon: MousePointerClick,
        Icon: ClipboardCheck,
        name: "Order form with validated item codes",
        meta: "Instant validation",
    },
];

const PAIR_STEP_MS = 3000;

export function Challenges() {
    const { active, setActive, playing, bind } = useAutoCycle(PAIRS.length, PAIR_STEP_MS);
    const reduce = useReducedMotion();

    return (
        <section className={`${section} bg-white`}>
            <div className="flex flex-col gap-10 sm:gap-12">
                <div className="flex max-w-[760px] flex-col gap-3">
                    <Heading accent="Web Application" after=" Could Answer">Every Email Here Is a Question a </Heading>
                    <Lead>Manual processes, disconnected portals and limited real-time access all end up in someone&apos;s inbox.</Lead>
                </div>

                <figure className="flex flex-col gap-3">
                    <figcaption className="text-sm text-[#55595E]">Example: a building materials distributor, one morning</figcaption>

                    <div {...bind} className={`rounded-ui-lg border border-[#E2E6EC] bg-white p-3 sm:p-6 ${shadow}`}>
                        {/* Column headers (desktop) */}
                        <div className="hidden grid-cols-[minmax(0,1fr)_112px_minmax(0,1fr)] items-end pb-3 lg:grid">
                            <div className="flex items-center justify-between gap-3 border-b border-[#E2E7EC] pb-3">
                                <span className="flex items-center gap-2 text-lg font-medium text-[#2E3033]">
                                    <Mail aria-hidden strokeWidth={1.75} className="size-5 text-[#55595E]" />
                                    sales@ inbox
                                </span>
                                <span className="text-sm text-[#55595E]">6 unread before 9:00</span>
                            </div>
                            <span />
                            <div className="flex items-center justify-between gap-3 rounded-t-ui-sm bg-[#EEF2F7] px-4 py-3">
                                <span className="flex items-center gap-2 text-lg font-medium text-[#2E3033]">
                                    <LayoutGrid aria-hidden strokeWidth={1.75} className="size-5 text-[#55595E]" />
                                    Customer portal
                                </span>
                                <span className="text-sm text-[#55595E]">Illustrative</span>
                            </div>
                        </div>

                        <ul className="flex flex-col gap-4 lg:gap-0">
                            {PAIRS.map((p, i) => {
                                const on = i === active;
                                return (
                                    <li
                                        key={p.subject}
                                        onMouseEnter={() => setActive(i)}
                                        className="grid grid-cols-1 overflow-hidden rounded-ui-md border border-[#E2E7EC] lg:grid-cols-[minmax(0,1fr)_112px_minmax(0,1fr)] lg:overflow-visible lg:rounded-none lg:border-0"
                                    >
                                        {/* Email */}
                                        <div className={`flex flex-col items-start gap-2 px-4 py-3 transition-colors duration-300 sm:flex-row sm:items-center sm:justify-between sm:gap-3 lg:min-h-[64px] lg:border-b lg:border-[#EEF1F4] lg:px-0 lg:py-0 ${on ? "bg-[#F1F3F5] lg:bg-transparent" : ""}`}>
                                            <div className="min-w-0">
                                                <p className="text-sm font-medium text-[#2E3033]">{p.from}</p>
                                                <p className="text-sm text-[#55595E] sm:truncate">{p.subject}</p>
                                            </div>
                                            <span className={`inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-[4px] border px-2 py-0.5 text-xs font-medium transition-colors duration-300 ${on ? "border-[#C9D0D8] bg-[#F1F3F5] text-[#1A3454]" : "border-[#D3DAE2] bg-white text-[#55595E]"}`}>
                                                <p.TagIcon aria-hidden strokeWidth={1.75} className="size-3.5" />
                                                {p.tag}
                                            </span>
                                        </div>

                                        {/* Link: line on desktop, arrow on phones */}
                                        <div aria-hidden className="relative flex items-center justify-center bg-[#F8FAFC] py-1.5 lg:bg-transparent lg:px-3 lg:py-0">
                                            <ArrowDown strokeWidth={1.75} className={`size-4 transition-colors duration-300 lg:hidden ${on ? "text-[#0061AF]" : "text-[#A4A9B0]"}`} />
                                            <span className="relative hidden h-px w-full bg-[#C9D3DE] lg:block">
                                                <motion.span
                                                    key={on ? `on-${active}` : "off"}
                                                    initial={reduce ? false : { scaleX: 0 }}
                                                    animate={{ scaleX: on ? 1 : 0 }}
                                                    transition={{ duration: on ? 0.5 : 0.2, ease }}
                                                    className="absolute inset-0 origin-left bg-[#0061AF]"
                                                />
                                                <ChevronRight className={`absolute -right-1.5 top-1/2 size-3.5 -translate-y-1/2 transition-colors duration-300 ${on ? "text-[#0061AF]" : "text-[#A4B4C4]"}`} />
                                            </span>
                                        </div>

                                        {/* Portal answer */}
                                        <div className={`flex items-center gap-3 px-4 py-3 transition-colors duration-300 lg:min-h-[64px] lg:border-b lg:border-[#EEF1F4] lg:py-0 ${on ? "bg-[#EEF6FC]" : "bg-white"}`}>
                                            <span className={`grid size-9 shrink-0 place-items-center rounded-[8px] transition-colors duration-300 ${on ? "bg-[#0061AF] text-white" : "bg-[#ECF2F9] text-[#1C5F85]"}`}>
                                                <p.Icon aria-hidden strokeWidth={1.75} className="size-[18px]" />
                                            </span>
                                            <div className="flex min-w-0 flex-1 flex-col gap-1 sm:flex-row sm:items-center sm:justify-between sm:gap-3">
                                                <span className="min-w-0 text-[15px] font-medium leading-snug text-[#2E3033]">{p.name}</span>
                                                {p.bar ? (
                                                    <span className="flex shrink-0 items-center gap-2 text-xs text-[#55595E]">
                                                        <span className="block h-1.5 w-16 overflow-hidden rounded-full bg-[#E2E7EC]">
                                                            <motion.span
                                                                initial={reduce ? false : { width: 0 }}
                                                                whileInView={{ width: `${p.bar}%` }}
                                                                viewport={{ once: true }}
                                                                transition={{ duration: 0.9, ease }}
                                                                className="block h-full rounded-full bg-[#00794C]"
                                                                style={reduce ? { width: `${p.bar}%` } : undefined}
                                                            />
                                                        </span>
                                                        {p.meta}
                                                    </span>
                                                ) : (
                                                    <span className={`shrink-0 text-xs sm:text-right ${p.link ? "font-medium text-[#0061AF]" : "text-[#55595E]"}`}>{p.meta}</span>
                                                )}
                                            </div>
                                        </div>
                                    </li>
                                );
                            })}
                        </ul>
                        <span className="sr-only" aria-live={playing ? "off" : "polite"}>
                            {PAIRS[active].subject}: answered by {PAIRS[active].name}
                        </span>
                    </div>
                </figure>
            </div>
        </section>
    );
}

// ---------------------------------------------------------------------------
// Solution and capabilities: journeys, workflows, roles and integrations
// before architecture. The portal's map lights up per role.
// ---------------------------------------------------------------------------

const ROLES = [
    { name: "Customer buyer", journey: "Check prices, place and track orders, change a delivery." },
    { name: "Customer finance", journey: "Download invoices and statements, see what is due." },
    { name: "Sales rep", journey: "See every account, quote special prices, follow up late orders." },
    { name: "Warehouse", journey: "Pick lists by delivery slot, confirm what was loaded." },
];
const SCREENS = [
    { name: "Dashboard", Icon: LayoutDashboard, roles: [0, 1, 2, 3] },
    { name: "Price list", Icon: PriceTag, roles: [0, 2] },
    { name: "Place order", Icon: ShoppingCart, roles: [0, 2] },
    { name: "Orders and tracking", Icon: Truck, roles: [0, 2, 3] },
    { name: "Invoices and statements", Icon: ReceiptText, roles: [1, 2] },
    { name: "Accounts", Icon: UserCog, roles: [2] },
    { name: "Quotes", Icon: FileText, roles: [2] },
    { name: "Pick lists", Icon: ListChecks, roles: [3] },
];
const SYSTEMS = [
    { name: "SAP S/4HANA", what: "Prices, orders, invoices", roles: [0, 1, 2, 3] },
    { name: "Transport system", what: "Delivery status and ETA", roles: [0, 2, 3] },
    { name: "Payment gateway", what: "Online payment of invoices", roles: [1] },
];
const CAPS = ["Business portals", "Dashboards", "Workflow apps", "APIs", "Responsive interfaces", "Testing"];

export function Journeys() {
    const [role, setRole] = useState(0);
    return (
        <section id="journeys" className={`${section} scroll-mt-[68px] bg-[#F3F6F9]`}>
            <div className="flex flex-col gap-10 sm:gap-12">
                <div className="flex flex-col gap-3">
                    <Heading accent="Before the Technology" className="max-w-[560px]">Journeys and Roles </Heading>
                    <Lead className="max-w-[767px]">We define journeys, workflows, roles and integrations before selecting architecture and delivery scope. Pick a role to see the part of the portal built for it.</Lead>
                </div>

                <div className={`grid grid-cols-1 gap-8 rounded-ui-lg border border-[#D3DAE2] bg-white p-5 sm:p-8 lg:grid-cols-12 lg:gap-10 ${shadow}`}>
                    <div className="flex flex-col gap-4 lg:col-span-4">
                        {/* Role cards: the one under the pointer (or focus) lights up. */}
                        <div role="tablist" aria-label="Roles" className="flex flex-col gap-2">
                            {ROLES.map((r, i) => {
                                const on = i === role;
                                return (
                                    <button
                                        key={r.name}
                                        type="button"
                                        role="tab"
                                        aria-selected={on}
                                        onMouseEnter={() => setRole(i)}
                                        onFocus={() => setRole(i)}
                                        onClick={() => setRole(i)}
                                        className={`group flex min-h-14 items-center justify-between gap-4 rounded-ui-sm border px-4 text-left text-lg font-medium transition-[background-color,border-color,color,box-shadow] duration-300 ${on
                                                ? "border-[#1C5F85] bg-[#ECF2F9] text-[#00223D] shadow-[0_2px_8px_rgba(10,58,82,0.08)]"
                                                : "border-[#E2E7EC] bg-white text-[#2E3033] hover:border-[#9FB4C7]"
                                            }`}
                                    >
                                        {r.name}
                                        <ChevronRight
                                            aria-hidden
                                            strokeWidth={1.75}
                                            className={`size-5 shrink-0 transition-[translate,color] duration-300 ${on ? "translate-x-0.5 text-[#1C5F85]" : "text-[#8A9099]"}`}
                                        />
                                    </button>
                                );
                            })}
                        </div>
                        <AnimatePresence mode="wait" initial={false}>
                            <motion.p key={role} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.25, ease }} className="text-base leading-[1.6] text-[#55595E]">
                                <span className="text-[#2E3033]">Journey: </span>{ROLES[role].journey}
                            </motion.p>
                        </AnimatePresence>
                    </div>
                    {/* The portal map: every screen as an icon tile, lit for the role
                        under the pointer (or focus), then the systems behind it. */}
                    <div className="flex flex-col gap-5 rounded-ui-md border border-[#E2E7EC] bg-[#F8FAFC] p-4 sm:p-6 lg:col-span-8">
                        <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
                            <ExampleLabel>Example: the portal&apos;s screens and the systems behind them</ExampleLabel>
                            <Tag tone="blue">View: {ROLES[role].name}</Tag>
                        </div>

                        <ul className="grid grid-cols-2 gap-2 md:grid-cols-4">
                            {SCREENS.map(({ name, Icon, roles }, i) => {
                                const on = roles.includes(role);
                                return (
                                    <li
                                        key={name}
                                        style={{ transitionDelay: `${i * 30}ms` }}
                                        className={`flex min-h-[112px] flex-col items-center justify-center gap-3 rounded-ui-sm border px-3 py-4 text-center transition-[background-color,border-color,color,box-shadow] duration-300 ${on
                                                ? "border-[#1C5F85] bg-white text-[#00223D] shadow-[0_2px_8px_rgba(10,58,82,0.08)]"
                                                : "border-[#E6EAEE] bg-[#F3F6F9] text-[#A4A9B0]"
                                            }`}
                                    >
                                        <Icon
                                            aria-hidden
                                            strokeWidth={1.75}
                                            style={{ transitionDelay: `${i * 30}ms` }}
                                            className={`size-6 transition-colors duration-300 ${on ? "text-[#1C5F85]" : "text-[#B8BDC4]"}`}
                                        />
                                        <span data-no-typography className="text-sm font-medium leading-snug">{name}</span>
                                        <span className="sr-only">{on ? "(in this role's view)" : "(not in this role's view)"}</span>
                                    </li>
                                );
                            })}
                        </ul>

                        <div className="flex flex-col gap-3 border-t border-[#E2E7EC] pt-5">
                            <p className="flex items-center gap-2 text-sm font-medium uppercase tracking-[0.05em] text-[#5C7088]">
                                <Network aria-hidden strokeWidth={1.75} className="size-4 text-[#1C5F85]" />
                                Connected through APIs
                            </p>
                            <ul className="grid grid-cols-1 gap-2 sm:grid-cols-3">
                                {SYSTEMS.map((sys) => {
                                    const on = sys.roles.includes(role);
                                    return (
                                        <li
                                            key={sys.name}
                                            className={`flex flex-col gap-0.5 rounded-ui-sm border bg-white p-3 transition-[border-color,opacity] duration-300 ${on ? "border-[#2D8EC5]" : "border-[#E2E7EC] opacity-50"}`}
                                        >
                                            <span className="text-sm font-medium text-[#2E3033]">{sys.name}</span>
                                            <span className="text-sm text-[#55595E]">{sys.what}</span>
                                        </li>
                                    );
                                })}
                            </ul>
                        </div>
                    </div>
                </div>

                <div className="flex flex-col gap-3">
                    <p className="text-sm text-[#55595E]">What we build</p>
                    <ul className="flex flex-wrap gap-2">
                        {CAPS.map((c) => <li key={c} className="rounded-ui-sm border border-[#C9CFD6] bg-white px-4 py-2 text-base font-medium text-[#2E3033]">{c}</li>)}
                    </ul>
                </div>
            </div>
        </section>
    );
}

// ---------------------------------------------------------------------------
// Detailed service offerings, with a photograph of web work in progress.
// ---------------------------------------------------------------------------

const OFFERINGS = [
    { Icon: LayoutDashboard, name: "Business portals", text: "Customer, supplier and employee portals with one login and the right view for each." },
    { Icon: BarChart3, name: "Dashboards", text: "Live figures from the systems you run, for the people who act on them." },
    { Icon: Workflow, name: "Workflow applications", text: "Requests, approvals and hand-offs that run in the browser instead of email." },
    { Icon: Code2, name: "APIs", text: "Interfaces to SAP, payment, transport and other systems, documented and versioned." },
    { Icon: MonitorSmartphone, name: "Responsive interfaces", text: "One application that works on the office desktop, a tablet on site and a phone." },
    { Icon: ShieldCheck, name: "Testing", text: "Functional, browser, accessibility and security checks before every release." },
];

export function Offerings() {
    return (
        <section className={`${section} bg-white`}>
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-16">
                <div className="flex flex-col gap-6 lg:col-span-5">
                    <div className="flex flex-col gap-3">
                        <Heading accent="in the Browser">Web Applications That Do the Work </Heading>
                        <Lead>A web application should simplify a process, give users the right information and integrate with supporting systems.</Lead>
                    </div>
                    <Photo src={offeringsPhoto} alt="A web application layout open on a large monitor" className="aspect-[4/3] lg:sticky lg:top-[calc(var(--nav-offset,0px)+32px)]" />
                </div>
                <ul className="grid grid-cols-1 gap-x-8 sm:grid-cols-2 lg:col-span-7">
                    {OFFERINGS.map(({ Icon, name, text }) => (
                        <li key={name} className="group flex gap-4 border-t border-[#C9CFD6] py-6">
                            <span className="flex size-12 shrink-0 items-center justify-center rounded-[10px] bg-[#ECF2F9]"><Icon aria-hidden strokeWidth={1.75} className="size-6 text-[#1C5F85]" /></span>
                            <div className="flex flex-col gap-1">
                                <h3 className="text-lg font-medium text-[#0061AF]">{name}</h3>
                                <p className="text-base font-light leading-[1.5] text-[#55595E]">{text}</p>
                            </div>
                        </li>
                    ))}
                </ul>
            </div>
        </section>
    );
}

// ---------------------------------------------------------------------------
// Benefits and outcomes: real-time access, shown live. One order moves through
// its stages on its own; the visitor can pause it.
// ---------------------------------------------------------------------------

const STAGES = [
    { name: "Order placed", time: "08:12" },
    { name: "Confirmed in SAP", time: "08:13" },
    { name: "Picked and loaded", time: "11:40" },
    { name: "Out for delivery", time: "12:55" },
    { name: "Delivered to site", time: "14:28" },
];
const OUTCOMES = ["Fewer calls and emails asking for status", "Orders placed any time, without re-keying", "Customers and staff see the same live picture", "One login instead of several portals"];

export function LiveStatus() {
    const [step, setStep] = useState(3);
    const [playing, setPlaying] = useState(true);
    return (
        <section className={`${section} bg-[#F3F6F9]`}>
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-16">
                <div className="flex flex-col gap-6 lg:col-span-5">
                    <div className="flex flex-col gap-3">
                        <Heading accent="Instead of Asking">Customers See </Heading>
                        <Lead>Real-time access changes how a business is run: questions stop arriving, and people act on what they can see.</Lead>
                    </div>
                    <ul className="flex flex-col gap-3">
                        {OUTCOMES.map((t) => (
                            <li key={t} className="flex items-start gap-3 text-base text-[#2E3033] sm:text-lg"><Check aria-hidden className="mt-1 size-5 shrink-0 text-[#0061AF]" strokeWidth={2.25} />{t}</li>
                        ))}
                    </ul>
                </div>
                <div className="flex flex-col gap-3 lg:col-span-7">
                    <ExampleLabel>Example: order 7781 in the customer portal</ExampleLabel>
                    <Tracker step={step} setStep={setStep} playing={playing} setPlaying={setPlaying} />
                </div>
            </div>
        </section>
    );
}

function Tracker({ step, setStep, playing, setPlaying }) {
    // Auto-advance, looping, while playing.
    useAutoAdvance(playing, () => setStep((s) => (s + 1) % STAGES.length));
    return (
        <div className={`overflow-hidden rounded-ui-lg border border-[#D3DAE2] bg-white ${shadow}`}>
            <div className="flex items-center justify-between gap-4 border-b border-[#E2E7EC] px-5 py-4">
                <div>
                    <p className="font-medium text-[#2E3033]">Order 7781</p>
                    <p className="text-sm text-[#55595E]">120 bags cement 50 kg, 40 steel bars 12 mm</p>
                </div>
                <Tag tone={step === STAGES.length - 1 ? "green" : "blue"}>{STAGES[step].name}</Tag>
            </div>
            <ol className="flex flex-col gap-0 px-5 py-5">
                {STAGES.map((s, i) => {
                    const done = i <= step;
                    return (
                        <li key={s.name} className="relative flex items-center gap-4 pb-5 last:pb-0">
                            {i < STAGES.length - 1 && (
                                <span aria-hidden className="absolute left-[11px] top-6 h-[calc(100%-16px)] w-px bg-[#E2E7EC]">
                                    <span className={`absolute inset-x-0 top-0 bg-[#2D8EC5] transition-[height] duration-700 ${i < step ? "h-full" : "h-0"}`} />
                                </span>
                            )}
                            <span className={`relative z-10 grid size-6 shrink-0 place-items-center rounded-[6px] border-2 transition-colors duration-500 ${done ? "border-[#2D8EC5] bg-[#2D8EC5] text-white" : "border-[#D3DAE2] bg-white"}`}>
                                {done && <Check className="size-3.5" strokeWidth={3} />}
                            </span>
                            <span className={`flex-1 text-base ${done ? "text-[#2E3033]" : "text-[#A4A9B0]"} ${i === step ? "font-medium" : ""}`}>{s.name}</span>
                            <span className={`text-sm tabular-nums ${done ? "text-[#55595E]" : "text-[#C9CFD6]"}`}>{done ? s.time : "–"}</span>
                        </li>
                    );
                })}
            </ol>
            <div className="flex items-center justify-between gap-4 border-t border-[#E2E7EC] bg-[#F8FAFC] px-5 py-3">
                <span className="text-sm text-[#55595E]">Updates from SAP and the transport system</span>
                <button type="button" onClick={() => setPlaying((p) => !p)} className="min-h-10 rounded-ui-sm border border-[#C9CFD6] px-4 text-sm font-medium text-[#2E3033] transition-colors hover:border-[#0061AF] hover:text-[#0061AF]">
                    {playing ? "Pause" : "Play"}
                </button>
            </div>
        </div>
    );
}

function useAutoAdvance(playing, tick) {
    const ref = useRef(tick);
    ref.current = tick;
    useEffect(() => {
        if (!playing) return undefined;
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;
        const id = setInterval(() => ref.current(), 2800);
        return () => clearInterval(id);
    }, [playing]);
}
