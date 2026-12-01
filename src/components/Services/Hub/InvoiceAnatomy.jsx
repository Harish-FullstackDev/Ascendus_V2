"use client";

import { createContext, useCallback, useContext, useLayoutEffect, useRef, useState } from "react";
import Link from "next/link";
import { m as motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Heading, Lead, pad } from "./Sections";

// "Know which invoice you issue": the mandatory fields of a Saudi standard
// tax invoice (B2B) and simplified tax invoice (B2C), drawn on an
// illustrative invoice. One toggle switches the invoice type; everything
// else is visible at rest.
//
// The field labels sit faded around the invoice, joined to it by hairline
// leaders. Pointing at a label, or at its field on the invoice, lifts that
// label to full strength, traces its leader in #0061AF into the field and
// outlines the field, while the rest fade further. Labels are colour-coded
// by phase (core, Phase 1, Phase 2), with the legend on the left.
//
// From md the leaders are measured from the real layout (ResizeObserver),
// so they follow any reflow. Below md there is no room for side labels, so
// the fields carry numbers and the labels form a numbered list under the
// invoice.

const PHASES = {
    core: {
        name: "Core fields",
        box: "border-[#C9CFD6] bg-white text-[#2E3033]",
        swatch: "border border-[#9AA5B1] bg-white",
    },
    p1: {
        name: "Phase 1 additions",
        box: "border-[#0061AF] bg-[#0061AF] text-white",
        swatch: "bg-[#0061AF]",
    },
    p2: {
        name: "Phase 2 additions",
        box: "border-[#9CC7E4] bg-[#D3E7F4] text-[#00223D]",
        swatch: "border border-[#9CC7E4] bg-[#D3E7F4]",
    },
};

const MODES = {
    standard: {
        tab: "Standard (B2B)",
        left: [
            { id: "qr", label: "QR code", phase: "p2" },
            { id: "date", label: "Date and time of issue", phase: "core" },
            { id: "cr", label: "Additional seller ID, such as the CR number", phase: "p2" },
            { id: "buyer", label: "Buyer information", phase: "core" },
            { id: "lines", label: "Line subtotals, excluding and including VAT", phase: "p2" },
        ],
        right: [
            { id: "type", label: "Invoice type", phase: "p1" },
            { id: "ref", label: "Invoice reference number", phase: "p1" },
            { id: "seller", label: "Seller information", phase: "core" },
            { id: "taxable", label: "Invoice taxable amount", phase: "p2" },
        ],
    },
    simplified: {
        tab: "Simplified (B2C)",
        left: [
            { id: "ref", label: "Invoice reference number", phase: "p1" },
            { id: "address", label: "Seller address", phase: "core" },
            { id: "vat", label: "Seller VAT number", phase: "core" },
            { id: "total", label: "VAT amount or invoice total, including VAT", phase: "core" },
            { id: "lines", label: "Line subtotals, including VAT", phase: "p2" },
        ],
        right: [
            { id: "type", label: "Invoice type", phase: "p1" },
            { id: "date", label: "Date and time of issue", phase: "core" },
            { id: "name", label: "Seller name", phase: "core" },
            { id: "qr", label: "QR code", phase: "p1" },
        ],
    },
};

const allFields = (mode) => [...MODES[mode].left, ...MODES[mode].right];

/* ------------------------------------------------------------ context -- */

const Trace = createContext(null);

// A traced field on the invoice. Registers its box for the leaders and
// carries its list number for phones.
function F({ id, className = "", children }) {
    const { active, setActive, fieldRef, numberOf } = useContext(Trace);
    const on = active === id;
    const dim = active !== null && !on;
    return (
        <div
            ref={fieldRef(id)}
            onPointerEnter={() => setActive(id)}
            onPointerLeave={() => setActive(null)}
            className={`relative rounded-[6px] border transition-[border-color,background-color,opacity,box-shadow] duration-300 ${on ? "border-[#0061AF] bg-[#EAF4FB] shadow-[0_4px_14px_rgba(0,97,175,0.18)]" : "border-[#E1E6EB] bg-white"} ${dim ? "opacity-55" : "opacity-100"} ${className}`}
        >
            <span aria-hidden className="absolute -left-2.5 -top-2.5 flex size-5 items-center justify-center rounded-full bg-[#00223D] text-[10px] font-medium text-white md:hidden">
                {numberOf(id)}
            </span>
            {children}
        </div>
    );
}

/* ----------------------------------------------------------------- qr -- */

// A drawn stand-in for a QR code: three finder squares and a fixed module
// pattern. Not scannable, on purpose.
function Qr({ className = "" }) {
    const n = 21;
    const finder = (x, y) => x < 7 && y < 7;
    const inFinder = (x, y) => finder(x, y) || finder(n - 1 - x, y) || finder(x, n - 1 - y);
    const cells = [];
    let seed = 7;
    for (let y = 0; y < n; y++) {
        for (let x = 0; x < n; x++) {
            seed = (seed * 9301 + 49297) % 233280;
            if (!inFinder(x, y) && seed / 233280 > 0.52) cells.push(<rect key={`${x}-${y}`} x={x} y={y} width="1" height="1" />);
        }
    }
    const Finder = ({ x, y }) => (
        <g>
            <rect x={x} y={y} width="7" height="7" />
            <rect x={x + 1} y={y + 1} width="5" height="5" fill="#fff" />
            <rect x={x + 2} y={y + 2} width="3" height="3" />
        </g>
    );
    return (
        <svg viewBox={`-1 -1 ${n + 2} ${n + 2}`} className={className} fill="#00223D" shapeRendering="crispEdges" aria-hidden>
            <rect x="-1" y="-1" width={n + 2} height={n + 2} fill="#fff" />
            <Finder x={0} y={0} />
            <Finder x={n - 7} y={0} />
            <Finder x={0} y={n - 7} />
            {cells}
        </svg>
    );
}

/* ----------------------------------------------------------- invoices -- */

const tornEdge = {
    WebkitMask:
        "linear-gradient(#000 0 0) top / 100% calc(100% - 7px) no-repeat, radial-gradient(circle at 50% 0, #000 5px, transparent 5.5px) bottom / 13px 7px repeat-x",
    mask: "linear-gradient(#000 0 0) top / 100% calc(100% - 7px) no-repeat, radial-gradient(circle at 50% 0, #000 5px, transparent 5.5px) bottom / 13px 7px repeat-x",
};

const Small = ({ children }) => <span className="block text-[10px] uppercase tracking-[0.04em] text-[#7A828C]">{children}</span>;

function StandardInvoice({ docRef }) {
    return (
        <div ref={docRef} className="relative w-full max-w-[400px] drop-shadow-[0_10px_24px_rgba(0,34,61,0.14)]">
            <div className="flex flex-col gap-3 bg-white p-4 pb-7 text-[12px] leading-[1.4] text-[#2E3033] sm:p-5 sm:pb-8" style={tornEdge}>
                <div className="flex items-start justify-between gap-3">
                    <F id="qr" className="p-1.5">
                        <Qr className="size-14 sm:size-16" />
                    </F>
                    <F id="type" className="px-3 py-2 text-right">
                        <span className="block text-[15px] font-medium text-[#00223D]">Tax Invoice</span>
                        <span className="block text-[13px] text-[#55595E]" lang="ar" dir="rtl">فاتورة ضريبية</span>
                    </F>
                </div>
                <div className="grid grid-cols-2 gap-2">
                    <F id="date" className="px-2.5 py-1.5">
                        <Small>Issued</Small>15 Nov 2026, 10:30
                    </F>
                    <F id="ref" className="px-2.5 py-1.5 text-right">
                        <Small>Invoice no.</Small>INV-2026-0418
                    </F>
                </div>
                <div className="grid grid-cols-[minmax(0,2fr)_minmax(0,3fr)] gap-2">
                    <F id="cr" className="px-2.5 py-1.5">
                        <Small>CR no.</Small>1010123456
                    </F>
                    <F id="seller" className="px-2.5 py-1.5">
                        <Small>Seller</Small>
                        Example Trading Co.
                        <span className="block text-[#55595E]">Riyadh · VAT 3001234567 00003</span>
                    </F>
                </div>
                <F id="buyer" className="px-2.5 py-1.5">
                    <Small>Buyer</Small>
                    Example Buyer Ltd. <span className="text-[#55595E]">· Jeddah · VAT 3009876543 00003</span>
                </F>
                <div className="grid grid-cols-[minmax(0,1.3fr)_minmax(0,0.5fr)_minmax(0,2fr)] items-stretch gap-1.5 text-[11px]">
                    <div className="flex flex-col gap-1 rounded-[6px] border border-transparent px-1.5 py-1">
                        <Small>Item</Small>
                        <span>Licence</span>
                        <span>Setup</span>
                    </div>
                    <div className="flex flex-col gap-1 px-1 py-1 text-right">
                        <Small>Qty</Small>
                        <span>3</span>
                        <span>2</span>
                    </div>
                    <F id="lines" className="grid grid-cols-2 gap-x-2 gap-y-1 px-1.5 py-1 text-right">
                        <Small>Excl. VAT</Small>
                        <Small>Incl. VAT</Small>
                        <span>180.00</span>
                        <span>207.00</span>
                        <span>80.00</span>
                        <span>92.00</span>
                    </F>
                </div>
                <div className="flex justify-end">
                    <F id="taxable" className="flex w-[64%] flex-col gap-0.5 px-2.5 py-1.5">
                        <span className="flex justify-between"><span className="text-[#55595E]">Taxable amount</span>SAR 260.00</span>
                        <span className="flex justify-between"><span className="text-[#55595E]">VAT 15%</span>SAR 39.00</span>
                        <span className="flex justify-between font-medium text-[#00223D]"><span>Total</span>SAR 299.00</span>
                    </F>
                </div>
            </div>
        </div>
    );
}

function SimplifiedInvoice({ docRef }) {
    return (
        <div ref={docRef} className="relative flex w-full max-w-[290px] flex-col items-center">
            {/* The printer slot the receipt feeds out of. */}
            <div aria-hidden className="relative z-10 h-3 w-[calc(100%+28px)] rounded-full bg-[#2E3033] shadow-[0_3px_6px_rgba(0,0,0,0.25)]" />
            <div className="-mt-1.5 w-full drop-shadow-[0_10px_24px_rgba(0,34,61,0.14)]">
                <div className="flex flex-col items-stretch gap-2 bg-white px-4 pb-7 pt-5 text-center text-[12px] leading-[1.4] text-[#2E3033]" style={tornEdge}>
                    <F id="type" className="px-2 py-1.5">
                        <span className="block text-[14px] font-medium text-[#00223D]">Simplified Tax Invoice</span>
                        <span className="block text-[12px] text-[#55595E]" lang="ar" dir="rtl">فاتورة ضريبية مبسطة</span>
                    </F>
                    <F id="ref" className="px-2 py-1">Invoice no. INV10111</F>
                    <F id="name" className="px-2 py-1 font-medium">Example Store</F>
                    <F id="address" className="px-2 py-1 text-[#55595E]">King Fahd Road, Riyadh</F>
                    <div className="grid grid-cols-1 gap-2 text-left">
                        <F id="date" className="px-2 py-1">12 Dec 2026, 18:42</F>
                        <F id="vat" className="px-2 py-1">VAT no. 3001234567 00003</F>
                    </div>
                    <div className="grid grid-cols-[minmax(0,1fr)_auto] gap-1.5 text-left text-[11px]">
                        <div className="flex flex-col gap-1 px-1 py-1">
                            <Small>Item</Small>
                            <span>Item 1 × 1</span>
                            <span>Item 2 × 1</span>
                            <span>Item 3 × 1</span>
                        </div>
                        <F id="lines" className="flex flex-col gap-1 px-2 py-1 text-right">
                            <Small>Incl. VAT</Small>
                            <span>57.50</span>
                            <span>80.50</span>
                            <span>115.00</span>
                        </F>
                    </div>
                    <F id="total" className="flex flex-col gap-0.5 px-2 py-1.5 text-left">
                        <span className="flex justify-between"><span className="text-[#55595E]">Taxable amount</span>220.00</span>
                        <span className="flex justify-between"><span className="text-[#55595E]">VAT 15%</span>33.00</span>
                        <span className="flex justify-between font-medium text-[#00223D]"><span>Total incl. VAT</span>SAR 253.00</span>
                    </F>
                    <div className="flex justify-center pt-1">
                        <F id="qr" className="p-1.5">
                            <Qr className="size-16" />
                        </F>
                    </div>
                </div>
            </div>
        </div>
    );
}

/* -------------------------------------------------------------- label -- */

function Label({ field, side }) {
    const { active, setActive, labelRef } = useContext(Trace);
    const on = active === field.id;
    const dim = active !== null && !on;
    return (
        <li
            ref={labelRef(field.id)}
            tabIndex={0}
            onPointerEnter={() => setActive(field.id)}
            onPointerLeave={() => setActive(null)}
            onFocus={() => setActive(field.id)}
            onBlur={() => setActive(null)}
            className={`rounded-ui-sm border px-3 py-2.5 text-sm font-medium leading-snug outline-none transition-[opacity,transform,box-shadow] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] focus-visible:ring-2 focus-visible:ring-[#2D8EC5] focus-visible:ring-offset-2 ${PHASES[field.phase].box} ${on ? `scale-[1.04] opacity-100 shadow-[0_10px_24px_rgba(0,34,61,0.18)] ${side === "left" ? "origin-right" : "origin-left"}` : dim ? "opacity-35" : "opacity-60"}`}
        >
            {field.label}
        </li>
    );
}

/* ------------------------------------------------------------ leaders -- */

// Elbow leaders from each label to the paper's edge (at rest) and on into
// its field (when traced). Vertical runs are staggered across the gap so
// they never sit on top of each other.
function measure(wrap, doc, labels, fields, mode) {
    if (!wrap || !doc) return [];
    const box = wrap.getBoundingClientRect();
    const rel = (el) => {
        const r = el.getBoundingClientRect();
        return { l: r.left - box.left, r: r.right - box.left, t: r.top - box.top, b: r.bottom - box.top, m: (r.top + r.bottom) / 2 - box.top };
    };
    const d = rel(doc);
    const out = [];
    for (const side of ["left", "right"]) {
        const list = MODES[mode][side].filter((f) => labels[f.id] && fields[f.id]);
        const ls = list.map((f) => rel(labels[f.id]));
        if (!ls.length) continue;
        const edge = side === "left" ? Math.max(...ls.map((x) => x.r)) : Math.min(...ls.map((x) => x.l));
        const gap = side === "left" ? d.l - edge : edge - d.r;
        list.forEach((f, k) => {
            const L = ls[k];
            const Fd = rel(fields[f.id]);
            const x1 = side === "left" ? L.r : L.l;
            const xm = side === "left" ? edge + (gap * (k + 1)) / (list.length + 1) : edge - (gap * (k + 1)) / (list.length + 1);
            const xEdge = side === "left" ? d.l : d.r;
            const x2 = side === "left" ? Fd.l : Fd.r;
            const head = `M${x1},${L.m} H${xm} V${Fd.m}`;
            out.push({ id: f.id, rest: `${head} H${xEdge}`, full: `${head} H${x2}`, end: [x2, Fd.m] });
        });
    }
    return out;
}

/* ------------------------------------------------------------ section -- */

export default function InvoiceAnatomy({ title, lead, caption, cta, bg }) {
    const [mode, setMode] = useState("standard");
    const [active, setActive] = useState(null);
    const [paths, setPaths] = useState([]);
    const wrap = useRef(null);
    const doc = useRef(null);
    const labels = useRef({});
    const fields = useRef({});

    const labelRef = useCallback((id) => (el) => { labels.current[id] = el; }, []);
    const fieldRef = useCallback((id) => (el) => { fields.current[id] = el; }, []);
    const numberOf = (id) => allFields(mode).findIndex((f) => f.id === id) + 1;

    useLayoutEffect(() => {
        const run = () => setPaths(measure(wrap.current, doc.current, labels.current, fields.current, mode));
        run();
        const ro = new ResizeObserver(run);
        if (wrap.current) ro.observe(wrap.current);
        document.fonts?.ready.then(run);
        return () => ro.disconnect();
    }, [mode]);

    const switchTo = (m) => {
        labels.current = {};
        fields.current = {};
        setActive(null);
        setMode(m);
    };

    const panelBg = bg === "bg-white" ? "bg-[#F3F6F9]" : "bg-white";
    const Invoice = mode === "standard" ? StandardInvoice : SimplifiedInvoice;
    const { left, right } = MODES[mode];

    return (
        <section className={`w-full ${bg} ${pad} py-16 sm:py-20`}>
            <div className="grid grid-cols-1 gap-10 xl:grid-cols-12 xl:items-center xl:gap-12">
                <div className="flex flex-col gap-8 xl:col-span-4">
                    <div className="flex flex-col gap-4">
                        <Heading accent={title.accent} after={title.after}>{title.text}</Heading>
                        <Lead className="max-w-[767px]">{lead}</Lead>
                    </div>
                    <div role="group" aria-label="Invoice type" className="inline-flex w-fit rounded-ui-sm border border-[#C9CFD6] bg-white p-1">
                        {Object.entries(MODES).map(([key, m]) => (
                            <button
                                key={key}
                                type="button"
                                aria-pressed={mode === key}
                                onClick={() => switchTo(key)}
                                className={`min-h-10 rounded-[6px] px-4 text-sm font-medium transition-colors sm:text-base ${mode === key ? "bg-[#00223D] text-white" : "text-[#55595E] hover:text-[#2E3033]"}`}
                            >
                                {m.tab}
                            </button>
                        ))}
                    </div>
                    <ul className="flex flex-wrap gap-x-6 gap-y-3" aria-label="Legend">
                        {Object.values(PHASES).map((p) => (
                            <li key={p.name} className="flex items-center gap-2 text-sm text-[#55595E]">
                                <span aria-hidden className={`size-4 rounded-[4px] ${p.swatch}`} />
                                {p.name}
                            </li>
                        ))}
                    </ul>
                    {cta && (
                        <Link href={cta.href} className="group inline-flex min-h-11 items-center gap-2 self-start text-base font-medium text-[#0061AF] hover:text-[#00223D]">
                            {cta.label}
                            <ArrowRight aria-hidden strokeWidth={1.75} className="size-5 transition-transform duration-300 group-hover:translate-x-1" />
                        </Link>
                    )}
                </div>

                <Trace.Provider value={{ active, setActive, labelRef, fieldRef, numberOf }}>
                    <figure className={`flex flex-col gap-4 rounded-ui-lg border border-[#D5DBE1] ${panelBg} p-5 sm:p-8 xl:col-span-8`}>
                        <p className="self-center rounded-ui-sm border border-[#C9CFD6] bg-white px-3 py-1 text-sm font-medium text-[#1C5F85]">Example, illustrative</p>

                        <div ref={wrap} className="relative grid grid-cols-1 items-center gap-6 md:grid-cols-[minmax(0,1fr)_minmax(0,1.7fr)_minmax(0,1fr)] md:gap-10">
                            <ol className="relative z-10 hidden flex-col justify-around gap-4 self-stretch md:flex">
                                {left.map((f) => <Label key={f.id} field={f} side="left" />)}
                            </ol>

                            <motion.div key={mode} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.4, ease: "easeOut" }} className="relative z-10 flex justify-center">
                                <Invoice docRef={doc} />
                            </motion.div>

                            <ol className="relative z-10 hidden flex-col justify-around gap-4 self-stretch md:flex">
                                {right.map((f) => <Label key={f.id} field={f} side="right" />)}
                            </ol>

                            {/* Leaders, above the paper so a traced line reaches its field. */}
                            <svg aria-hidden className="pointer-events-none absolute inset-0 z-20 hidden h-full w-full overflow-visible md:block">
                                {paths.map((p) => {
                                    const on = active === p.id;
                                    return (
                                        <g key={`${mode}-${p.id}`} className="transition-opacity duration-300" style={{ opacity: active === null ? 0.9 : on ? 1 : 0.3 }}>
                                            <path d={on ? p.full : p.rest} fill="none" stroke={on ? "#0061AF" : "#9FB4C7"} strokeWidth={on ? 1.75 : 1} />
                                            {on && <circle cx={p.end[0]} cy={p.end[1]} r="3.5" fill="#0061AF" />}
                                        </g>
                                    );
                                })}
                            </svg>

                            {/* Phones: the labels as a numbered list. */}
                            <ol className="grid grid-cols-1 gap-2 sm:grid-cols-2 md:hidden">
                                {allFields(mode).map((f, i) => (
                                    <li key={f.id} className="flex items-start gap-3 text-sm text-[#2E3033]">
                                        <span aria-hidden className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-[#00223D] text-[10px] font-medium text-white">{i + 1}</span>
                                        <span className="flex-1">{f.label}</span>
                                        <span aria-label={PHASES[f.phase].name} className={`mt-0.5 size-4 shrink-0 rounded-[4px] ${PHASES[f.phase].swatch}`} />
                                    </li>
                                ))}
                            </ol>
                        </div>

                        <figcaption className="text-center text-sm leading-[1.6] text-[#55595E]">{caption}</figcaption>
                    </figure>
                </Trace.Provider>
            </div>
        </section>
    );
}
