"use client";

import { useLayoutEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import {
    BadgeCheck,
    Check,
    ClipboardList,
    CornerRightDown,
    FilePlus2,
    FileSpreadsheet,
    Keyboard,
    Mail,
    MoveHorizontal,
    PackageCheck,
    ReceiptText,
    RefreshCw,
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
// 2. The workaround, annotated. The tracker the team really runs on, with four
// review pins for the four problems the playbook names. Dragging the divider
// uncovers the same requests in an application; the pins live on the sheet
// layer, so they slide away with it.
// ---------------------------------------------------------------------------

const PROBLEMS = [
    {
        title: "Spreadsheet-dependent work",
        text: "The real status lives in a shared file, and whoever saved last decides what is true.",
        fixed: "One record per request, with its full history.",
    },
    {
        title: "Manual tasks",
        text: "Someone recolours cells, totals columns and chases approvers by hand every morning.",
        fixed: "Each request routes itself to the next approver.",
    },
    {
        title: "Disconnected systems",
        text: "PO numbers are typed across from SAP, so the sheet and the ERP drift apart.",
        fixed: "The purchase order is created in SAP and its number comes back.",
    },
    {
        title: "Rigid tools",
        text: "The package can't hold the GM approval rule, so the rule lives in a cell comment.",
        fixed: "The SAR 50,000 rule is part of the workflow.",
    },
];

const ROWS = [
    { id: "PR-1184", item: "Forklift batteries (4)", amount: "38,400", by: "Warehouse", status: "Approved", tone: "ok", po: "4500018231", sapPo: "4500018231", app: "PO created", next: "Procurement" },
    { id: "PR-1185", item: "Cold room repair", amount: "61,900", by: "Facilities", status: "Waiting??", tone: "warn", po: "", app: "With GM", next: "General manager" },
    { id: "PR-1186", item: "Label printers (6)", amount: "14,250", by: "Warehouse", status: "Approved", tone: "ok", po: "450001823", sapPo: "4500018232", app: "PO created", next: "Procurement" },
    { id: "PR-1187", item: "Safety boots (40)", amount: "9,800", by: "HSE", status: "Rejected?", tone: "bad", po: "", app: "Back to requester", next: "HSE" },
    { id: "PR-1188", item: "Racking extension", amount: "112,000", by: "Operations", status: "Pending", tone: "warn", po: "", app: "Budget checked", next: "Department head" },
];

const SHEET_TONE = { ok: "bg-[#DDF0DF]", warn: "bg-[#FFF1C2]", bad: "bg-[#F9D9D6]" };

function Pin({ n, active, className }) {
    return (
        <span
            aria-hidden
            className={`absolute z-10 grid size-6 place-items-center rounded-[4px] text-xs font-medium tabular-nums text-white shadow-[0_2px_6px_rgba(0,0,0,0.2)] transition-[transform,background-color] duration-300 ${active ? "scale-125 bg-[#0061AF]" : "bg-[#B26A00]"} ${className}`}
        >
            {n}
        </span>
    );
}

// Both views share one row grid (44px bar, 33px header row, 37px rows), so a
// request reads straight across the divider from the sheet to the app.
const BAR = "flex h-11 items-center gap-2 border-b px-4";
const HEAD_ROW = "h-[33px]";
const ROW = "h-[37px]";

function SheetView({ active, poRef }) {
    const cell = "border border-[#E3E6EA] px-2";
    return (
        <div className="flex h-full flex-col bg-white text-[13px] text-[#1F2328]">
            <div className={`${BAR} border-[#D9DDE2] bg-[#F3F4F6]`}>
                <FileSpreadsheet aria-hidden strokeWidth={1.75} className="size-4 shrink-0 text-[#1D7044]" />
                <span className="truncate font-medium">PR_tracker_FINAL_v7 (2).xlsx</span>
                <span className="relative size-6 shrink-0">
                    <Pin n={1} active={active === 0} className="inset-0" />
                </span>
                <span className="ml-auto hidden whitespace-nowrap text-xs text-[#6B7280] sm:inline">Edited by 3 people</span>
            </div>
            <div className="relative flex-1 overflow-hidden">
                <table className="w-full table-fixed border-collapse">
                    <thead>
                        <tr className={`${HEAD_ROW} bg-[#F8F9FA] text-left text-[#6B7280]`}>
                            <th className={`${cell} w-7 font-normal sm:w-8`} />
                            <th className={`${cell} hidden w-[76px] font-normal sm:table-cell`}>PR</th>
                            <th className={`${cell} w-[96px] font-normal sm:w-[156px]`}>Item</th>
                            <th className={`${cell} hidden w-[72px] font-normal sm:table-cell`}>SAR</th>
                            <th className={`${cell} w-[92px] font-normal sm:w-[96px]`}>Status</th>
                            <th ref={poRef} className={`${cell} w-[100px] font-normal sm:w-[104px]`}>PO no.</th>
                            <th className={cell} />
                        </tr>
                    </thead>
                    <tbody>
                        {ROWS.map((r, i) => (
                            <tr key={r.id} className={ROW}>
                                <td className={`${cell} bg-[#F8F9FA] text-center text-[#9CA3AF]`}>{i + 2}</td>
                                <td className={`${cell} hidden tabular-nums sm:table-cell`}>{r.id}</td>
                                <td className={`${cell} relative`}>
                                    <span className="line-clamp-1">{r.item}</span>
                                    {i === 1 && (
                                        <span aria-hidden className="absolute right-0 top-0 size-0 border-l-[7px] border-t-[7px] border-l-transparent border-t-[#E8833A]" />
                                    )}
                                </td>
                                <td className={`${cell} hidden text-right tabular-nums sm:table-cell`}>{r.amount}</td>
                                <td className={`${cell} relative ${SHEET_TONE[r.tone]}`}>
                                    {r.status}
                                    {i === 0 && <Pin n={2} active={active === 1} className="right-1 top-1.5" />}
                                </td>
                                <td className={`${cell} relative tabular-nums`}>
                                    {r.po || <span className="text-[#B91C1C]">#N/A</span>}
                                    {i === 2 && <Pin n={3} active={active === 2} className="right-1 top-1.5" />}
                                </td>
                                <td className={cell} />
                            </tr>
                        ))}
                        {[7, 8, 9].map((n) => (
                            <tr key={n} className={ROW}>
                                <td className={`${cell} bg-[#F8F9FA] text-center text-[#9CA3AF]`}>{n}</td>
                                {Array.from({ length: 6 }, (_, c) => (
                                    <td key={c} className={`${cell} ${c === 0 || c === 2 ? "hidden sm:table-cell" : ""}`} />
                                ))}
                            </tr>
                        ))}
                    </tbody>
                </table>

                {/* The cell comment holding the approval rule */}
                <div className="absolute left-[36px] top-[150px] w-[172px] rounded-[2px] border border-[#E2C88F] bg-[#FFF8DC] p-2.5 text-xs leading-snug text-[#5B4A1F] shadow-[0_3px_10px_rgba(0,0,0,0.12)] sm:left-[190px] sm:w-[220px]">
                    <span className="font-medium">Faisal:</span> anything over 50k needs GM sign-off. Email him, he doesn&apos;t check the sheet.
                    <Pin n={4} active={active === 3} className="-left-2 -top-2" />
                </div>
            </div>
        </div>
    );
}

const APP_TONE = {
    "PO created": "text-[#1C7A4A] bg-[#E7F4EC]",
    "With GM": "text-[#0061AF] bg-[#E8F1FA]",
    "Budget checked": "text-[#0061AF] bg-[#E8F1FA]",
    "Back to requester": "text-[#55595E] bg-[#EEF0F3]",
};

// The application on the sheet's row grid. Its SAP PO column starts exactly
// where the sheet's PO column does (`seam`, measured), which is also where the
// divider rests, so the typed-in "#N/A" sits beside the PO number SAP returned
// and nothing is cut in half at the seam.
function AppView({ seam }) {
    const last = { width: `${100 - seam}%` };
    return (
        <div className="flex h-full flex-col bg-white text-[13px] text-[#2E3033]">
            <div className={`${BAR} border-[#00223D] bg-[#00223D] text-white`}>
                <span className="font-medium">Purchase requests</span>
                <span className="ml-auto flex items-center gap-1.5 pl-2 text-xs text-white/75" style={last}>
                    <RefreshCw aria-hidden className="size-3.5 shrink-0" />
                    <span className="hidden truncate sm:inline">Synced with SAP</span>
                </span>
            </div>
            <table className="w-full table-fixed border-collapse">
                <thead>
                    <tr className={`${HEAD_ROW} border-b border-[#E2E7EC] text-left text-xs text-[#55595E]`}>
                        <th className="px-4 font-normal">Request</th>
                        <th className="hidden w-[80px] px-2 text-right font-normal sm:table-cell">SAR</th>
                        <th className="w-[38%] px-2 font-normal sm:w-[150px]">Stage</th>
                        <th className="hidden w-[130px] px-2 font-normal md:table-cell">Next action</th>
                        <th className="px-2 font-normal" style={last}>SAP PO</th>
                    </tr>
                </thead>
                <tbody>
                    {ROWS.map((r) => (
                        <tr key={r.id} className={`${ROW} border-b border-[#EEF1F4]`}>
                            <td className="px-4">
                                <span className="line-clamp-1 font-medium">{r.item}</span>
                            </td>
                            <td className="hidden px-2 text-right tabular-nums sm:table-cell">{r.amount}</td>
                            <td className="px-2">
                                <span className={`inline-block whitespace-nowrap rounded-[4px] px-2 py-0.5 text-xs font-medium ${APP_TONE[r.app]}`}>{r.app}</span>
                            </td>
                            <td className="hidden truncate px-2 text-[#55595E] md:table-cell">{r.next}</td>
                            <td className="px-2 tabular-nums text-[#55595E]">{r.sapPo ?? "–"}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}

export function Workaround() {
    const [active, setActive] = useState(-1);
    const [split, setSplit] = useState(74);
    const [seam, setSeam] = useState(74);
    const frame = useRef(null);
    const poRef = useRef(null);

    // Rest the divider on the sheet's PO column edge at every width.
    useLayoutEffect(() => {
        const measure = () => {
            const f = frame.current?.getBoundingClientRect();
            const th = poRef.current?.getBoundingClientRect();
            if (!f || !th || !f.width) return;
            const pct = ((th.left - f.left) / f.width) * 100;
            setSeam(pct);
            setSplit(pct);
        };
        measure();
        window.addEventListener("resize", measure);
        return () => window.removeEventListener("resize", measure);
    }, []);
    const dragging = useRef(false);

    const moveTo = (clientX) => {
        const rect = frame.current?.getBoundingClientRect();
        if (!rect) return;
        setSplit(Math.min(100, Math.max(0, ((clientX - rect.left) / rect.width) * 100)));
    };

    const showApp = split < 50;

    return (
        <section className={`w-full bg-[#F3F6F9] ${pad} py-16 sm:py-20`}>
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-16">
                <div className="flex flex-col gap-8 lg:col-span-5">
                    <div className="flex flex-col gap-3">
                        <Heading accent="Outgrown Its Tools">Four Signs a Process Has </Heading>
                        <Lead>
                            Spreadsheets, manual steps, disconnected systems and rigid tools. Drag the divider to see the
                            same requests in an application built for the process.
                        </Lead>
                    </div>
                    <ol className="flex flex-col border-t border-[#C9CFD6]">
                        {PROBLEMS.map((p, i) => (
                            <li
                                key={p.title}
                                onMouseEnter={() => setActive(i)}
                                onMouseLeave={() => setActive(-1)}
                                className="flex gap-4 border-b border-[#C9CFD6] py-4"
                            >
                                <span
                                    aria-hidden
                                    className={`mt-0.5 grid size-6 shrink-0 place-items-center rounded-[4px] text-xs font-medium tabular-nums text-white transition-colors duration-300 ${showApp ? "bg-[#1C7A4A]" : active === i ? "bg-[#0061AF]" : "bg-[#B26A00]"}`}
                                >
                                    {i + 1}
                                </span>
                                <div className="flex flex-col gap-1">
                                    <h3 className="text-lg font-medium text-[#2E3033]">{p.title}</h3>
                                    <p className="text-base font-light leading-[1.5] text-[#55595E]">
                                        {showApp ? p.fixed : p.text}
                                    </p>
                                </div>
                            </li>
                        ))}
                    </ol>
                </div>

                <div className="flex flex-col gap-3 lg:col-span-7 lg:pt-2">
                    <div className="flex justify-between text-sm text-[#55595E]">
                        <span className={showApp ? "" : "font-medium text-[#2E3033]"}>Example: the shared tracker</span>
                        <span className={showApp ? "font-medium text-[#2E3033]" : ""}>Built for the process</span>
                    </div>
                    <div
                        ref={frame}
                        onPointerDown={(e) => {
                            dragging.current = true;
                            e.currentTarget.setPointerCapture(e.pointerId);
                            moveTo(e.clientX);
                        }}
                        onPointerMove={(e) => dragging.current && moveTo(e.clientX)}
                        onPointerUp={() => (dragging.current = false)}
                        onPointerCancel={() => (dragging.current = false)}
                        className="relative h-[330px] cursor-ew-resize touch-pan-y select-none overflow-hidden rounded-ui-lg border border-[#D3DAE2] bg-white shadow-[0px_10px_28px_rgba(10,58,82,0.10)] sm:h-[336px]"
                    >
                        <div className="absolute inset-0">
                            <AppView seam={seam} />
                        </div>
                        <div className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - split}% 0 0)` }}>
                            <SheetView active={active} poRef={poRef} />
                        </div>

                        {/* Divider and handle; the range input carries keyboard and screen-reader use. */}
                        <div aria-hidden className="pointer-events-none absolute inset-y-0 w-px bg-[#0061AF]" style={{ left: `${split}%` }}>
                            <span className="absolute left-1/2 top-[299px] grid size-10 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-ui-sm bg-[#0061AF] text-white shadow-[0_4px_12px_rgba(0,34,61,0.3)]">
                                <MoveHorizontal className="size-5" />
                            </span>
                        </div>
                        <input
                            type="range"
                            min={0}
                            max={100}
                            value={Math.round(split)}
                            onChange={(e) => setSplit(Number(e.target.value))}
                            aria-label="Compare the spreadsheet with the application"
                            className="peer absolute inset-x-0 bottom-0 h-1 w-full cursor-ew-resize opacity-0"
                        />
                        <span aria-hidden className="pointer-events-none absolute inset-0 rounded-ui-lg ring-2 ring-[#0061AF] ring-offset-2 opacity-0 transition-opacity peer-focus-visible:opacity-100" />
                    </div>
                </div>
            </div>
        </section>
    );
}
