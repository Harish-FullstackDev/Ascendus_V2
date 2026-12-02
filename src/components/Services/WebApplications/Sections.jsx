"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
    BarChart3,
    Check,
    ChevronRight,
    Code2,
    FileDown,
    FileText,
    Inbox,
    LayoutDashboard,
    ListChecks,
    MonitorSmartphone,
    Network,
    Package,
    ReceiptText,
    RefreshCw,
    ShieldCheck,
    ShoppingCart,
    Tag as PriceTag,
    Truck,
    UserCog,
    Workflow,
} from "lucide-react";
import { ExampleLabel, Heading, Lead, Photo, Tag, ease, section, shadow } from "@/components/Services/DigitalEngineering/Common";
import offeringsPhoto from "@/assets/Services/WebApplications/offerings.webp";

// Web Application Development (playbook section 48). One example runs down the
// page: a customer order portal for a building materials distributor.

// ---------------------------------------------------------------------------
// Business challenges: the sales desk inbox, then the portal that answers the
// same questions. Each email is tagged with the problem behind it.
// ---------------------------------------------------------------------------

const EMAILS = [
    { from: "Al Noor Contracting", subject: "Where is order 7781? Site is waiting", tag: "Limited real-time access", ans: 0 },
    { from: "Gulf Build Co.", subject: "Re: Re: delivery time tomorrow?", tag: "Limited real-time access", ans: 0 },
    { from: "Al Noor Contracting", subject: "Please resend invoice 2210", tag: "Manual process", ans: 1 },
    { from: "Riyadh Interiors", subject: "Price for 40 bags of cement?", tag: "Manual process", ans: 2 },
    { from: "Gulf Build Co.", subject: "Can't log in to the invoice portal again", tag: "Disconnected portals", ans: 1 },
    { from: "Delta Projects", subject: "Order form keeps rejecting my item codes", tag: "Poor user experience", ans: 3 },
];

const PORTAL = [
    { Icon: Package, name: "Orders, with live status", text: "Order 7781: out for delivery, arriving 14:30" },
    { Icon: FileDown, name: "Invoices and statements", text: "Download invoice 2210, same login as orders" },
    { Icon: BarChart3, name: "Your prices", text: "Cement 50 kg: contract price shown before ordering" },
    { Icon: RefreshCw, name: "Reorder in two taps", text: "Last month's site order, ready to repeat" },
];

export function Challenges() {
    const [portal, setPortal] = useState(false);
    return (
        <section className={`${section} bg-white`}>
            <div className="flex flex-col gap-10 sm:gap-12">
                <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between lg:gap-16">
                    <div className="flex max-w-[700px] flex-col gap-3">
                        <Heading accent="a Web Application Could Answer">Every Email Here Is a Question </Heading>
                        <Lead>Manual processes, disconnected portals, poor user experience and limited real-time access all end up in someone&apos;s inbox.</Lead>
                    </div>
                    <div role="group" aria-label="View" className="inline-flex w-fit rounded-ui-sm border border-[#C9CFD6] bg-white p-1">
                        {[[false, "The sales inbox"], [true, "The portal"]].map(([v, l]) => (
                            <button key={l} type="button" aria-pressed={portal === v} onClick={() => setPortal(v)} className={`min-h-10 rounded-[6px] px-4 text-sm font-medium transition-colors sm:text-base ${portal === v ? "bg-[#00223D] text-white" : "text-[#55595E] hover:text-[#2E3033]"}`}>{l}</button>
                        ))}
                    </div>
                </div>

                <div className="flex flex-col gap-4">
                    <ExampleLabel>Example: a building materials distributor, one morning</ExampleLabel>
                    <div className={`overflow-hidden rounded-ui-lg border border-[#D3DAE2] bg-white ${shadow}`}>
                        <AnimatePresence mode="wait" initial={false}>
                            {!portal ? (
                                <motion.div key="inbox" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.3 }}>
                                    <div className="flex items-center gap-2 border-b border-[#E2E7EC] bg-[#F8FAFC] px-5 py-3 text-sm">
                                        <Inbox aria-hidden className="size-4 text-[#55595E]" />
                                        <span className="font-medium text-[#2E3033]">sales@ inbox</span>
                                        <span className="ml-auto text-[#55595E]">6 unread before 9:00</span>
                                    </div>
                                    <ul>
                                        {EMAILS.map((e) => (
                                            <li key={e.subject} className="grid grid-cols-1 gap-1 border-b border-[#EEF1F4] px-5 py-3 last:border-0 sm:grid-cols-[200px_1fr_auto] sm:items-center sm:gap-6">
                                                <span className="text-sm font-medium text-[#2E3033]">{e.from}</span>
                                                <span className="text-sm text-[#55595E]">{e.subject}</span>
                                                <span className="w-fit rounded-[4px] border border-[#E8D3B5] bg-[#FDF8F1] px-2 py-0.5 text-xs font-medium text-[#8A5300]">{e.tag}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </motion.div>
                            ) : (
                                <motion.div key="portal" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.3 }}>
                                    <div className="flex items-center justify-between gap-2 bg-[#00223D] px-5 py-3 text-sm text-white">
                                        <span className="font-medium">Customer portal</span>
                                        <span className="text-white/70">Al Noor Contracting</span>
                                    </div>
                                    <ul className="grid grid-cols-1 sm:grid-cols-2">
                                        {PORTAL.map(({ Icon, name, text }, i) => (
                                            <li key={name} className="flex gap-4 border-b border-[#EEF1F4] p-5 sm:[&:nth-child(odd)]:border-r">
                                                <span className="flex size-11 shrink-0 items-center justify-center rounded-[10px] bg-[#ECF2F9]"><Icon aria-hidden strokeWidth={1.75} className="size-5 text-[#1C5F85]" /></span>
                                                <div className="flex flex-col gap-1">
                                                    <span className="font-medium text-[#2E3033]">{name}</span>
                                                    <span className="text-sm text-[#55595E]">{text}</span>
                                                    <span className="mt-1 text-xs text-[#1C7A4A]">Answers {EMAILS.filter((e) => e.ans === i).length} of the 6 emails</span>
                                                </div>
                                            </li>
                                        ))}
                                    </ul>
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </div>
                    <dl className="grid grid-cols-3 gap-px overflow-hidden rounded-ui-md border border-[#E2E7EC] bg-[#E2E7EC]">
                        {[["Questions answered without asking", "0 of 6", "6 of 6"], ["Logins a customer needs", "2", "1"], ["Order status known", "On request", "Live"]].map(([k, b, a]) => (
                            <div key={k} className="flex flex-col gap-1 bg-white p-3 sm:p-4">
                                <dt className="text-xs text-[#55595E] sm:text-sm">{k}</dt>
                                <dd className={`text-xl font-medium tabular-nums transition-colors ${portal ? "text-[#1C7A4A]" : "text-[#8A5300]"}`}>{portal ? a : b}</dd>
                            </div>
                        ))}
                    </dl>
                </div>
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
                                        className={`group flex min-h-14 items-center justify-between gap-4 rounded-ui-sm border px-4 text-left text-lg font-medium transition-[background-color,border-color,color,box-shadow] duration-300 ${
                                            on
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
                                        className={`flex min-h-[112px] flex-col items-center justify-center gap-3 rounded-ui-sm border px-3 py-4 text-center transition-[background-color,border-color,color,box-shadow] duration-300 ${
                                            on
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
