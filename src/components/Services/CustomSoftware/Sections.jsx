"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import {
    ArrowRight,
    BadgeCheck,
    Check,
    ClipboardList,
    Clock,
    CornerRightDown,
    FilePlus2,
    FileSpreadsheet,
    Keyboard,
    Mail,
    MessageSquareText,
    MoveHorizontal,
    PackageCheck,
    ReceiptText,
    RefreshCw,
    Sheet,
    Unlink,
    UserCheck,
    Wallet,
} from "lucide-react";
import heroBg from "@/assets/Services/SoftwareDevelopment/hero.webp";

// Custom Software Development page. The page follows one example the whole
// way down: a purchase request process that has outgrown its tools. Copy is
// from playbook section 44, with sections 9 to 11 for delivery and governance.

const pad = "px-8 sm:px-[64px]";
const ease = [0.16, 1, 0.3, 1];

export function Heading({ children, accent, className = "" }) {
    return (
        <h2 className={`text-2xl font-medium leading-tight text-[#2E3033] sm:text-[32px] ${className}`}>
            {children}
            <span className="text-[#2D8EC5]">{accent}</span>
        </h2>
    );
}

export function Lead({ children, className = "" }) {
    return <p className={`text-base font-light leading-[1.5] text-[#55595E] sm:text-lg ${className}`}>{children}</p>;
}

// ---------------------------------------------------------------------------
// Hero
// ---------------------------------------------------------------------------

export function HeroBackground() {
    return (
        <div className="relative h-full w-full overflow-hidden bg-black">
            <Image src={heroBg} alt="" fill priority sizes="100vw" className="object-cover object-[60%_50%]" />
            <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/55 to-black/25" />
        </div>
    );
}

const button =
    "inline-flex min-h-12 items-center justify-center gap-2 rounded-ui-sm px-6 py-2.5 text-center text-lg leading-snug font-normal transition-[background-color,color,transform] duration-300 hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98]";

export function HeroText() {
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
                    <Link href="/services/digital-engineering/" className="hover:text-white">Digital Engineering</Link>
                    <span aria-hidden className="px-2 text-white/40">/</span>
                    <span aria-current="page" className="text-white">Custom Software Development</span>
                </nav>
                <div className="mt-3 h-px w-full bg-white/40" />
                <h1 className="mt-6 text-[28px] font-medium capitalize leading-tight text-white sm:text-4xl lg:text-5xl">
                    Replace Workarounds with Software <span className="text-[#68C2F2]">Designed for Your Business</span>.
                </h1>
                <p className="mt-6 max-w-[680px] text-base font-normal leading-relaxed text-white/90 sm:text-xl">
                    When generic software does not fit the process or the systems around it, a custom application can.
                    We define the problem, the users and the workflow first, then build what fits.
                </p>
                <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:gap-4">
                    <Link href="/contact/" className={`${button} bg-[#0061AF] text-white hover:bg-[#004174]`}>
                        Scope your requirement
                    </Link>
                    <a href="#blueprint" className={`${button} border border-white/60 text-white hover:bg-white hover:text-[#00223D]`}>
                        See how we scope a build
                    </a>
                </div>
            </motion.div>
        </div>
    );
}

// ---------------------------------------------------------------------------
// 1. Where packaged software stops: the example process drawn as a row of step
// cards on one line. Cards the package covers close on a navy foot; the ones it
// doesn't break the line with an amber dashed foot and drop down to the
// workaround that handles them today. Everything reads at rest; the cards,
// feet and drops draw in once.
// ---------------------------------------------------------------------------

const PROCESS = [
    { step: "Raise a request", covered: true, StepIcon: FilePlus2 },
    { step: "Check the budget", StepIcon: Wallet, covered: false, via: "Tracked in a spreadsheet", cost: "Whoever saved last decides the balance.", Icon: FileSpreadsheet },
    { step: "Department approval", covered: true, StepIcon: UserCheck },
    { step: "GM approval above SAR 50,000", StepIcon: BadgeCheck, covered: false, via: "Chased by email", cost: "The rule lives in a cell comment.", Icon: Mail },
    { step: "Create the purchase order", StepIcon: ClipboardList, covered: false, via: "Re-keyed into SAP", cost: "PO numbers are typed across by hand.", Icon: Keyboard },
    { step: "Receive the goods", covered: true, StepIcon: PackageCheck },
    { step: "Match the invoice", covered: true, StepIcon: ReceiptText },
];

// Legend swatches mirror the card feet exactly.
const FOOT_IN = "h-1 bg-[#004174]";
const FOOT_OUT = "h-1 bg-[repeating-linear-gradient(90deg,#B26A00_0_6px,transparent_6px_10px)]";
const STEM = "w-[2px] bg-[repeating-linear-gradient(180deg,#B26A00_0_4px,transparent_4px_7px)]";

export function PackageGap() {
    const reduce = useReducedMotion();
    // Same props on server and client (reduced motion is only known after
    // hydration); reduced motion just snaps to the end state.
    // Each step is one in-view trigger (its li); the card, its foot, the stem
    // and the workaround all follow it, so no piece misses its own trigger.
    const motionProps = (from, to, duration) => (delay) => ({
        variants: {
            hidden: from,
            shown: { ...to, transition: reduce ? { duration: 0 } : { duration, ease, delay } },
        },
    });
    const rise = motionProps({ opacity: 0, y: 16 }, { opacity: 1, y: 0 }, 0.6);
    const draw = motionProps({ scaleX: 0 }, { scaleX: 1 }, 0.5);
    const drop = motionProps({ opacity: 0, y: -8 }, { opacity: 1, y: 0 }, 0.5);
    const stem = motionProps({ scaleY: 0 }, { scaleY: 1 }, 0.3);

    return (
        <section className={`w-full bg-white ${pad} py-16 sm:py-20`}>
            <div className="flex flex-col gap-10 sm:gap-14">
                <div className="flex flex-col gap-3">
                    <Heading accent="Workarounds Start" className="max-w-[560px]">
                        Where Packaged Software Stops,{" "}
                    </Heading>
                    <Lead className="max-w-[767px]">
                        Most packages handle the common path well. The trouble is in the steps they were never designed
                        for: an approval rule, a budget check, a hand-off to another system. Those steps get handled
                        somewhere else.
                    </Lead>
                </div>

                <div className="flex flex-col gap-6 lg:gap-8">
                    <div className="border-b border-[#E2E7EC] pb-5">
                        <div className="flex flex-col gap-3">
                            <span className="text-sm font-medium uppercase tracking-[0.05em] text-[#5C7088]">
                                Example: a purchase request
                            </span>
                            <div className="flex flex-wrap items-center gap-x-8 gap-y-2 text-sm text-[#55595E]">
                                <span className="flex items-center gap-2">
                                    <span aria-hidden className={`w-6 ${FOOT_IN}`} />
                                    Handled by the package
                                </span>
                                <span className="flex items-center gap-2">
                                    <span aria-hidden className={`w-6 ${FOOT_OUT}`} />
                                    Handled outside it
                                </span>
                            </div>
                        </div>
                    </div>

                    {/* Desktop: seven cards on one connecting line, workarounds hanging
                        below. Phones and tablets: a rail of cards, workarounds indented. */}
                    <ol className="relative grid w-full max-w-[720px] grid-cols-1 gap-3 xl:max-w-none xl:grid-cols-7">
                        {/* The line that runs behind the cards (desktop) or down the rail (phones). */}
                        <span aria-hidden className="absolute bottom-6 left-[15px] top-6 w-px bg-[#D3DAE2] xl:hidden" />
                        <span aria-hidden className="absolute inset-x-0 top-[66px] hidden h-px bg-[#D3DAE2] xl:block" />

                        {PROCESS.map((p, i) => {
                            const t = i * 0.07;
                            return (
                                <motion.li
                                    key={p.step}
                                    initial="hidden"
                                    whileInView="shown"
                                    viewport={{ once: true, amount: 0.3 }}
                                    className="relative flex flex-col gap-0 pl-10 xl:pl-0"
                                >
                                    {/* Phone rail marker */}
                                    <span
                                        aria-hidden
                                        className={`absolute left-[8px] top-[29px] grid size-[15px] place-items-center rounded-[3px] border xl:hidden ${p.covered ? "border-[#004174] bg-[#004174]" : "border-dashed border-[#B26A00] bg-white"}`}
                                    />

                                    <motion.div
                                        {...rise(t)}
                                        className={`relative flex flex-col overflow-hidden rounded-ui-sm border bg-white shadow-[0_2px_8px_rgba(0,0,0,0.06)] xl:h-[132px] ${p.covered ? "border-[#D3DAE2]" : "border-[#E8D3B5]"}`}
                                    >
                                        <div className="flex flex-1 flex-col gap-3 p-4 xl:gap-0 xl:justify-between">
                                            <div className="flex items-start justify-between gap-2">
                                                {/* Step icon on the site's pale tile (Contact page style). */}
                                                <span
                                                    aria-hidden
                                                    className={`grid size-10 shrink-0 place-items-center rounded-[10px] ${p.covered ? "bg-[#ECF2F9] text-[#1C5F85]" : "bg-[#FBF0E1] text-[#B26A00]"}`}
                                                >
                                                    <p.StepIcon strokeWidth={1.75} className="size-5" />
                                                </span>
                                                {p.covered ? (
                                                    <Check aria-hidden strokeWidth={2} className="size-4 text-[#004174]" />
                                                ) : (
                                                    <CornerRightDown aria-hidden strokeWidth={2} className="size-4 text-[#B26A00]" />
                                                )}
                                            </div>
                                            <span className="text-base font-medium leading-snug text-[#2E3033]">{p.step}</span>
                                            <span className="sr-only">{p.covered ? "Handled by the package" : `Handled outside it: ${p.via}`}</span>
                                        </div>
                                        <motion.span {...draw(0.35 + t)} aria-hidden className={`block origin-left ${p.covered ? FOOT_IN : FOOT_OUT}`} />
                                    </motion.div>

                                    {!p.covered && (
                                        <div aria-hidden className="flex flex-col items-start xl:items-center">
                                            <motion.span
                                                {...stem(0.75 + t)}
                                                className={`ml-6 h-4 origin-top xl:ml-0 ${STEM}`}
                                            />
                                            <motion.div
                                                {...drop(0.9 + t)}
                                                className="flex w-full flex-col gap-1.5 rounded-ui-sm border border-[#E8D3B5] bg-[#FDF8F1] p-3"
                                            >
                                                <span className="flex items-center gap-2 text-sm font-medium leading-snug text-[#6B4A1A]">
                                                    <p.Icon strokeWidth={1.75} className="size-4 shrink-0 text-[#B26A00]" />
                                                    {p.via}
                                                </span>
                                                <span className="text-[13px] font-light leading-snug text-[#6B4A1A]/85">{p.cost}</span>
                                            </motion.div>
                                        </div>
                                    )}
                                </motion.li>
                            );
                        })}
                    </ol>
                </div>
            </div>
        </section>
    );
}

// ---------------------------------------------------------------------------
// 2. Four signs a process has outgrown its tools. A before and after pair:
// each sign on the left reads straight across to what the application does
// instead. Rows share one height so the pairs line up, and fade in once.
// ---------------------------------------------------------------------------

const SIGNS = [
    {
        title: "Spreadsheet-dependent work",
        text: "Whoever saved last decides what is true.",
        fixed: "One live status for every request.",
        Icon: Sheet,
    },
    {
        title: "Manual tasks",
        text: "Someone chases approvers by hand every morning.",
        fixed: "Approvals route automatically.",
        Icon: Clock,
    },
    {
        title: "Disconnected systems",
        text: "PO numbers are retyped from SAP.",
        fixed: "PO numbers sync with SAP.",
        Icon: Unlink,
    },
    {
        title: "Rigid tools",
        text: "The GM approval rule lives in a cell comment.",
        fixed: "The approval rule is built in.",
        Icon: MessageSquareText,
    },
];

const signRow = "flex min-h-[86px] items-center gap-3.5 border-b border-[#EEF1F5] px-5 py-4 transition-colors duration-200 last:border-b-0 sm:px-6 md:min-h-[94px] lg:min-h-[86px]";

export function Workaround() {
    const reduce = useReducedMotion();
    const rise = (i) =>
        reduce
            ? {}
            : {
                initial: { opacity: 0, y: 8 },
                whileInView: { opacity: 1, y: 0 },
                viewport: { once: true, amount: 0.3 },
                transition: { duration: 0.4, ease, delay: i * 0.08 },
            };

    return (
        <section className={`w-full bg-[#F3F6F9] ${pad} py-16 sm:py-20`}>
            <div className="flex flex-col gap-10 sm:gap-11">
                <div className="flex max-w-[760px] flex-col gap-3">
                    <Heading accent="Outgrown Its Tools">Four Signs a Process Has </Heading>
                    <Lead>If you recognise these, the process needs software built around it.</Lead>
                </div>

                <div className="flex flex-col gap-4">
                    <div className="grid grid-cols-1 items-stretch gap-3 sm:grid-cols-[minmax(0,1fr)_32px_minmax(0,1fr)] sm:gap-0 lg:grid-cols-[minmax(0,1fr)_48px_minmax(0,1fr)]">
                        {/* Today */}
                        <div className="flex flex-col overflow-hidden rounded-ui-lg border border-[#E2E6EC] border-t-[3px] border-t-[#B26A00] bg-white shadow-[0_1px_2px_rgba(15,23,42,0.04),0_4px_12px_rgba(15,23,42,0.025)]">
                            <div className="flex items-center border-b border-[#EEF1F5] px-5 py-4 sm:min-h-16 sm:px-6">
                                <span className="inline-flex items-center gap-2 rounded-full border border-[#F1D9A8] bg-[#FDF6E9] px-3 py-1 text-[13px] font-medium text-[#7A4A08]">
                                    <span aria-hidden className="size-[7px] shrink-0 rounded-full bg-[#B26A00]" />
                                    Today
                                </span>
                            </div>
                            <ul className="flex flex-1 flex-col">
                                {SIGNS.map((s, i) => (
                                    <motion.li key={s.title} {...rise(i)} className={`${signRow} hover:bg-[#FFFCF5]`}>
                                        <s.Icon aria-hidden strokeWidth={1.5} className="size-[18px] shrink-0 text-[#B26A00]" />
                                        <div className="flex flex-col gap-0.5">
                                            <h3 className="text-[15px] font-medium leading-snug text-[#2E3033]">{s.title}</h3>
                                            <p className="text-sm font-light leading-[1.45] text-[#55595E]">{s.text}</p>
                                        </div>
                                    </motion.li>
                                ))}
                            </ul>
                        </div>

                        <div aria-hidden className="flex items-center justify-center py-1 text-[#0061AF] sm:py-0">
                            <ArrowRight strokeWidth={1.75} className="size-5 rotate-90 sm:rotate-0 lg:size-6" />
                        </div>

                        {/* In the application */}
                        <div className="flex flex-col overflow-hidden rounded-ui-lg border border-[#E2E6EC] border-t-[3px] border-t-[#1C7A4A] bg-white shadow-[0_1px_2px_rgba(15,23,42,0.04),0_4px_12px_rgba(15,23,42,0.025)] transition-[transform,box-shadow,border-color] duration-[240ms] ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-[3px] hover:border-[#B7E0C6] hover:border-t-[#1C7A4A] hover:shadow-[0_8px_22px_rgba(15,23,42,0.07),0_2px_6px_rgba(15,23,42,0.04)] motion-reduce:transition-none motion-reduce:hover:translate-y-0">
                            <div className="flex items-center border-b border-[#EEF1F5] px-5 py-4 sm:min-h-16 sm:px-6">
                                <span className="inline-flex items-center gap-2 rounded-full border border-[#B7E0C6] bg-[#E7F4EC] px-3 py-1 text-[13px] font-medium text-[#14583A]">
                                    <span aria-hidden className="size-[7px] shrink-0 rounded-full bg-[#1C7A4A]" />
                                    In an application built for the process
                                </span>
                            </div>
                            <ul className="flex flex-1 flex-col">
                                {SIGNS.map((s, i) => (
                                    <motion.li key={s.title} {...rise(i)} className={`${signRow} hover:bg-[#F6FBF8]`}>
                                        <Check aria-hidden strokeWidth={1.75} className="size-[18px] shrink-0 text-[#1C7A4A]" />
                                        <p className="text-[15px] font-normal leading-snug text-[#2E3033]">
                                            <span className="sr-only">{s.title}: </span>
                                            {s.fixed}
                                        </p>
                                    </motion.li>
                                ))}
                            </ul>
                        </div>
                    </div>

                    <p className="text-left text-[13px] text-[#55595E] sm:text-center">Example: a purchase request tracker</p>
                </div>
            </div>
        </section>
    );
}
