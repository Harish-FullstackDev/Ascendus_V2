"use client";

import { Fragment, useState } from "react";
import Image from "next/image";
import { ArrowRight, Check } from "lucide-react";
import { Intro, Panel, section } from "@/components/Services/DigitalEngineering/Common";
import retail from "@/assets/HomePage/Industries/retail_consumer.webp";
import manufacturing from "@/assets/HomePage/Industries/manufacturing.webp";
import logistics from "@/assets/HomePage/Industries/transportation_logistics.webp";
import healthcare from "@/assets/HomePage/Industries/healthcare_life_sciences.webp";
import construction from "@/assets/HomePage/Industries/engineering_construction.webp";
import energy from "@/assets/HomePage/Industries/energy_utilities.webp";

// Sections for the E-Commerce Development page (ref/e_commerce_development.html).
// Backgrounds alternate white / #F3F6F9 down the page.

const grey = `${section} bg-[#F3F6F9]`;
const white = `${section} bg-white`;
const box = "rounded-ui-sm border bg-white px-4 py-3 text-center text-sm transition-colors duration-300";
const note = "rounded-[4px] border border-[#C9D0D8] bg-[#E9EDF2] px-3 py-1.5 text-center text-xs leading-[1.4] text-[#2E3033]";
const label = "text-xs font-medium uppercase tracking-[0.05em] text-[#55595E]";

// ---------------------------------------------------------------------------
// One online order, and the point where the store and the warehouse disagree.
// ---------------------------------------------------------------------------

// `gap`: note on the broken link before this step. `issue`: note under the step.
const ORDER = [
    { name: "Customer orders" },
    { name: "Store confirms" },
    { name: "Stock check", sub: "Stock updated nightly", gap: "Store shows stock the warehouse no longer has" },
    { name: "Warehouse", issue: "Order picked by hand from an emailed list" },
    { name: "Invoice", issue: "Invoice created later, keyed again", last: true },
];
const FRICTION = [
    ["Disconnected inventory and orders", "Online stock levels lag behind actual warehouse movements."],
    ["Manual fulfilment", "Orders are re-keyed or emailed between store and warehouse."],
    ["Poor product information", "Missing specifications and Arabic copy slow down buying decisions."],
    ["Integration gaps", "Invoices, taxes and customer prices sit outside the ERP."],
];

export function SoldOnline() {
    return (
        <section id="sold-online" className={`${white} scroll-mt-[68px]`}>
            <div className="flex flex-col gap-10">
                <Intro title="Sold Online, " accent="Out of Stock in the Warehouse" lead="The customer sees stock. The warehouse has none. The order is accepted anyway and someone fixes it by hand." />
                <Panel note="Illustrative example: one online order at a Saudi distributor.">
                    <ol className="flex flex-col items-center lg:flex-row lg:items-start lg:pb-16 lg:pt-2">
                        {ORDER.map(({ name, sub, gap, issue, last }, i) => (
                            <Fragment key={name}>
                                {i > 0 && (
                                    <li className="relative flex flex-col items-center lg:h-[50px] lg:flex-1 lg:flex-row">
                                        {gap ? (
                                            <>
                                                {/* Broken link: the store and the warehouse stop agreeing here. */}
                                                <span aria-hidden className="flex flex-col items-center lg:w-full lg:flex-row">
                                                    <span className="h-3 w-px bg-[#55595E] lg:h-px lg:w-auto lg:flex-1" />
                                                    <span className="h-px w-3 bg-[#2E3033] lg:h-3 lg:w-px" />
                                                    <span className="h-3 lg:h-auto lg:w-4" />
                                                    <span className="h-px w-3 bg-[#2E3033] lg:h-3 lg:w-px" />
                                                    <span className="h-3 w-px bg-[#55595E] lg:h-px lg:w-auto lg:flex-1" />
                                                </span>
                                                <span className="my-2 flex flex-col items-center lg:absolute lg:left-1/2 lg:top-1/2 lg:my-0 lg:w-[180px] lg:-translate-x-1/2">
                                                    <span aria-hidden className="hidden h-12 border-l border-dashed border-[#55595E] lg:block" />
                                                    <span className={`${note} w-full max-lg:max-w-[260px]`}>{gap}</span>
                                                </span>
                                            </>
                                        ) : <span aria-hidden className="h-6 w-px bg-[#55595E] lg:h-px lg:w-full" />}
                                    </li>
                                )}
                                <li className="flex w-full max-w-[260px] flex-col items-center lg:w-[150px] lg:max-w-none lg:shrink-0">
                                    <span className={`flex h-[50px] w-full flex-col items-center justify-center ${box} ${sub ? "border-[#1A3454] !bg-[#1A3454] !px-2 font-medium text-white" : "border-[#D3DAE2] text-[#2E3033] hover:border-[#5189C5]"}`}>
                                        {name}
                                        {sub && <span className="whitespace-nowrap text-xs font-normal text-white/80">{sub}</span>}
                                    </span>
                                    {issue && (
                                        <span className="flex w-full flex-col items-center lg:w-[170px]">
                                            <span aria-hidden className="h-6 border-l border-dashed border-[#55595E]" />
                                            <span className={`${note} w-full ${last ? "!border-[#1A3454]" : ""}`}>{issue}</span>
                                        </span>
                                    )}
                                </li>
                            </Fragment>
                        ))}
                    </ol>
                </Panel>
                <ul className="grid grid-cols-1 border-y border-[#E4E7EB] sm:grid-cols-2 lg:grid-cols-4">
                    {FRICTION.map(([k, v]) => (
                        <li key={k} className="flex flex-col gap-1.5 border-[#E4E7EB] py-4 sm:px-4 sm:[&:nth-child(even)]:border-l lg:border-l lg:first:border-l-0 lg:first:pl-0">
                            <h3 className="text-sm font-medium text-[#2E3033]">{k}</h3>
                            <p className="text-sm leading-[1.5] text-[#55595E]">{v}</p>
                        </li>
                    ))}
                </ul>
            </div>
        </section>
    );
}

// ---------------------------------------------------------------------------
// Storefront, product data, payments and orders, all wired to the ERP.
// ---------------------------------------------------------------------------

// Fixed 640 x 284 layout: [label, x, y, width, height]. Lines join centres.
const BP = {
    store: ["Storefront", 160, 0, 320, 36],
    middle: [["Product information", 0], ["Payments", 232], ["Order management", 464]].map(([n, x]) => [n, x, 70, 176, 36]),
    sap: [null, 200, 140, 240, 48],
    bottom: [["Warehouse", 40, 222, 220, 40], ["E-invoicing platform", 360, 222, 240, 40]],
};
const BP_LINES = [
    "M320 36 V53 M88 53 H552 M88 53 V70 M320 53 V70 M552 53 V70", // storefront to middle row
    "M88 106 V123 M320 106 V123 M552 106 V123 M88 123 H552 M320 123 V140", // middle row to SAP
    "M320 188 V205 M150 205 H480 M150 205 V222 M480 205 V222", // SAP to warehouse and e-invoicing
    "M468 262 H492", // between the ZATCA and FATOORA tags
];

export function Blueprint() {
    const node = `absolute flex items-center justify-center ${box} border-[#D3DAE2] text-[#2E3033] hover:border-[#5189C5] hover:text-[#0061AF]`;
    const at = ([, x, y, w, h]) => ({ left: x, top: y, width: w, height: h });
    return (
        <section className={grey}>
            <div className="flex flex-col gap-10">
                <Intro title="Store, Stock and Finance " accent="on One Blueprint" lead="We agree how the storefront, product data, payments and orders connect to the ERP before anything is built." />
                <Panel note="Illustrative example. Ascendus supports readiness and integration and does not claim accreditation.">
                    <div className="overflow-x-auto">
                        <div className="relative mx-auto h-[284px] w-[640px]">
                            <svg aria-hidden className="absolute inset-0" width="640" height="284" viewBox="0 0 640 284">
                                {BP_LINES.map((d) => <path key={d} d={d} fill="none" stroke="#55595E" strokeWidth="1" />)}
                            </svg>
                            <p className={node} style={at(BP.store)}>{BP.store[0]}</p>
                            {BP.middle.map((m) => <p key={m[0]} className={node} style={at(m)}>{m[0]}</p>)}
                            <p className="absolute flex items-center justify-center gap-1.5 rounded-ui-sm bg-[#D5E2F2] text-sm font-medium text-[#0061AF]" style={at(BP.sap)}>
                                <Image src="/logos/tech/sap.svg" alt="SAP" width={34} height={18} style={{ width: 34 }} className="h-[18px] object-contain" />
                                S/4HANA
                            </p>
                            <p className={node} style={at(BP.bottom[0])}>{BP.bottom[0][0]}</p>
                            <div className={`${node} !items-start pt-2.5`} style={at(BP.bottom[1])}>
                                {BP.bottom[1][0]}
                                <span className="absolute -bottom-[11px] left-1/2 flex -translate-x-1/2 gap-6">
                                    {["ZATCA", "FATOORA"].map((t) => <span key={t} className="rounded-[4px] border border-[#D3DAE2] bg-white px-3 py-0.5 text-[11px] text-[#55595E]">{t}</span>)}
                                </span>
                            </div>
                        </div>
                    </div>
                </Panel>
            </div>
        </section>
    );
}

// ---------------------------------------------------------------------------
// One product record: what is complete and what still blocks the sale.
// ---------------------------------------------------------------------------

// [field, filled %, status, ok]
const FIELDS = [
    ["Title", 82, "Complete", true],
    ["Images", 52, "2 of 5 added", false],
    ["Attributes", 58, "Missing size and pack count", false],
    ["Arabic text", 0, "Not written", false],
    ["English text", 86, "Complete", true],
    ["Price", 34, "Complete", true],
    ["Stock", 36, "Linked to warehouse", true],
    ["VAT category", 26, "Complete", true],
];

export function ProductRecord() {
    return (
        <section className={white}>
            <div className="flex flex-col gap-10">
                <Intro title="A Product Record " accent="That Sells" lead="A buyer cannot choose what they cannot understand. Complete product data is the first part of the sale." />
                <Panel note="Illustrative example: one product in a distributor's catalogue." className="mx-auto w-full max-w-[880px]">
                    <ul className="flex flex-col gap-2">
                        {FIELDS.map(([name, fill, status, ok]) => {
                            const arabic = name === "Arabic text";
                            return (
                                <li key={name} className={`grid grid-cols-[110px_1fr] items-center gap-x-4 gap-y-2 rounded-ui-sm border px-4 py-3 text-sm transition-colors duration-300 sm:grid-cols-[120px_1fr_auto] ${arabic ? "border-[#0061AF] bg-white" : "border-transparent bg-[#F3F6F9] hover:border-[#AFC9E6]"}`}>
                                    <span className={arabic ? "font-medium text-[#0061AF]" : "text-[#2E3033]"}>{name}</span>
                                    {arabic ? (
                                        <span className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                                            <span className="rounded-[4px] border border-[#D3DAE2] bg-[#F3F6F9] px-3 py-1.5 text-[#2E3033]">Industrial control valve</span>
                                            <span dir="rtl" lang="ar" className="rounded-[4px] border border-[#D3DAE2] px-3 py-1.5 text-[#55595E]">صمام تحكم صناعي</span>
                                        </span>
                                    ) : (
                                        <span aria-hidden className="h-2 rounded-full bg-[#E4E7EB]"><span className="block h-full rounded-full bg-[#D3DAE2]" style={{ width: `${fill}%` }} /></span>
                                    )}
                                    <span className={`col-start-2 w-fit rounded-[4px] px-2 py-0.5 text-xs sm:col-start-auto ${ok ? "bg-[#E6F4EA] text-[#1E7B34]" : "bg-[#E4E7EB] text-[#2E3033]"}`}>{status}</span>
                                </li>
                            );
                        })}
                    </ul>
                </Panel>
            </div>
        </section>
    );
}

// ---------------------------------------------------------------------------
// One order through four systems. Hover a state to light its steps.
// ---------------------------------------------------------------------------

const STATES = ["Order placed", "Stock reserved", "Picked and packed", "Invoice issued", "Invoice cleared"];
const LANES = ["Store", "SAP", "Warehouse", "E-invoicing"];
// In order: [step, lane, x (in state columns), state it belongs to].
// Each step is joined to the next by a line down its lane, then across.
const STEPS = [
    ["Order received", 0, 0, 0],
    ["Order created", 1, 0, 0],
    ["Stock reserved", 1, 1, 1],
    ["Pick list", 2, 1.7, 2],
    ["Dispatched", 2, 2.4, 2],
    ["Invoice submitted", 3, 3, 3],
    ["Cleared", 3, 4, 4],
];
const LANE_H = 52;
const LANE_GAP = 6;
const laneY = (l) => l * (LANE_H + LANE_GAP) + LANE_H / 2;
const stateX = (x) => ((x + 0.5) / STATES.length) * 100;

export function OneOrder() {
    const [sel, setSel] = useState(4);
    const height = LANES.length * (LANE_H + LANE_GAP) - LANE_GAP;
    return (
        <section className={grey}>
            <div className="flex flex-col gap-10">
                <Intro title="One Order, " accent="Every System, In Order" lead="A single order passes through four systems. We map each state change so nothing waits for a person to notice it." />
                <Panel note="Illustrative example. States and steps are agreed in discovery.">
                    <div className="overflow-x-auto">
                        <div className="min-w-[900px]" onMouseLeave={() => setSel(4)}>
                            {/* States along the top, on one line. */}
                            <div className="grid grid-cols-[150px_1fr] pb-3">
                                <span />
                                <div className="relative h-10">
                                    <span aria-hidden className="absolute inset-x-0 bottom-[3px] h-px bg-[#D3DAE2]" />
                                    {STATES.map((s, i) => (
                                        <button key={s} type="button" onMouseEnter={() => setSel(i)} onFocus={() => setSel(i)} style={{ left: `${stateX(i)}%` }} className={`absolute bottom-0 flex -translate-x-1/2 flex-col items-center gap-2.5 whitespace-nowrap text-xs transition-colors duration-300 ${sel === i ? "font-medium text-[#0061AF]" : "text-[#2E3033]"}`}>
                                            {s}
                                            <span className={`size-[7px] rounded-full transition-colors duration-300 ${sel === i ? "bg-[#0061AF]" : "bg-[#55595E]"}`} />
                                        </button>
                                    ))}
                                </div>
                            </div>
                            {/* Swimlanes, with the steps and their joins drawn over them. */}
                            <div className="relative" style={{ height }}>
                                <ul className="flex flex-col" style={{ gap: LANE_GAP }}>
                                    {LANES.map((lane, r) => (
                                        <li key={lane} className={`flex items-center rounded-[4px] border border-[#E4E7EB] px-3 text-xs font-medium text-[#2E3033] ${r % 2 ? "bg-white" : "bg-[#F3F6F9]"}`} style={{ height: LANE_H }}>{lane}</li>
                                    ))}
                                </ul>
                                <div className="absolute inset-y-0 left-[150px] right-0">
                                    <svg aria-hidden className="absolute inset-0 h-full w-full" viewBox={`0 0 100 ${height}`} preserveAspectRatio="none">
                                        {STEPS.slice(1).map(([name, lane, x], i) => {
                                            const [, pl, px] = STEPS[i];
                                            return <path key={name} d={`M${stateX(px)} ${laneY(pl)} V${laneY(lane)} H${stateX(x)}`} fill="none" stroke="#55595E" strokeWidth="1" vectorEffect="non-scaling-stroke" />;
                                        })}
                                    </svg>
                                    {STEPS.map(([name, lane, x, state]) => (
                                        <span
                                            key={name}
                                            onMouseEnter={() => setSel(state)}
                                            style={{ left: `${stateX(x)}%`, top: laneY(lane) }}
                                            className={`absolute flex h-[30px] w-[104px] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-[4px] border text-xs transition-colors duration-300 ${sel === state ? "border-[#0061AF] bg-[#0061AF] font-medium text-white" : "border-[#C9D0D8] bg-white text-[#2E3033]"}`}
                                        >
                                            {name}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                </Panel>
            </div>
        </section>
    );
}

// ---------------------------------------------------------------------------
// A checkout that asks only for what each step needs.
// ---------------------------------------------------------------------------

const CHECKOUT = [
    ["Cart", ["Items", "Quantity", "Delivery city"]],
    ["Details", ["Name", "Mobile number", "Company VAT number"], ["Create an account", "Removed: guest checkout"]],
    ["Delivery", ["Address", "Delivery slot"]],
    ["Payment", ["Payment method"]],
    ["Confirmation", ["Order number", "Invoice by email"]],
];

export function Checkout() {
    return (
        <section className={white}>
            <div className="flex flex-col gap-10">
                <Intro title="A Checkout " accent="With Nothing Extra" lead="Each step asks only for what it needs. Extra fields cost orders." />
                <Panel note="Illustrative example. Real steps and fields are agreed with you.">
                    <ol className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5">
                        {CHECKOUT.map(([step, fields, removed], i) => {
                            const Icon = i === CHECKOUT.length - 1 ? Check : ArrowRight;
                            return (
                                <li key={step} className="group flex flex-col gap-2 rounded-ui-sm border border-[#E4E7EB] bg-[#F3F6F9] p-3 transition-colors duration-300 hover:border-[#8BB0DA]">
                                    <p className="flex items-center justify-between pb-1 text-sm font-medium text-[#2E3033]">
                                        {step}
                                        <Icon aria-hidden strokeWidth={1.75} className="size-4 text-[#55595E] transition-colors duration-300 group-hover:text-[#0061AF]" />
                                    </p>
                                    {fields.map((f) => <span key={f} className="rounded-[4px] border border-[#D3DAE2] bg-white px-2.5 py-1.5 text-xs text-[#2E3033]">{f}</span>)}
                                    {removed && (
                                        <span className="flex flex-col gap-1.5 rounded-[4px] border border-[#D3DAE2] bg-white px-2.5 py-2 text-xs">
                                            <s className="text-[#55595E]">{removed[0]}</s>
                                            <span className="w-fit rounded-[4px] bg-[#E4E7EB] px-1.5 py-0.5 text-[#2E3033]">{removed[1]}</span>
                                        </span>
                                    )}
                                </li>
                            );
                        })}
                    </ol>
                </Panel>
            </div>
        </section>
    );
}

// ---------------------------------------------------------------------------
// Funnel: which step loses the most buyers. Hover a row to compare.
// ---------------------------------------------------------------------------

const FUNNEL = [["Sessions", 10000], ["Product views", 5200], ["Added to cart", 1400], ["Started checkout", 820], ["Entered payment", 410], ["Purchased", 290]];
const DROP = 4;

export function BuyersDrop() {
    const [sel, setSel] = useState(DROP);
    return (
        <section className={grey}>
            <div className="flex flex-col gap-10">
                <Intro title="Where Buyers " accent="Drop" lead="Analytics shows which step loses the most buyers, so effort goes where it counts." />
                <Panel note="Illustrative example. Real figures come from your analytics.">
                    <ul className="mx-auto flex max-w-[760px] flex-col gap-3" onMouseLeave={() => setSel(DROP)}>
                        {FUNNEL.map(([step, n], i) => {
                            const on = i === sel;
                            const prev = FUNNEL[i - 1]?.[1];
                            return (
                                <li key={step} onMouseEnter={() => setSel(i)} className="grid grid-cols-[96px_1fr_56px] items-center gap-3 text-sm sm:grid-cols-[130px_1fr_64px] sm:gap-4">
                                    <span className={on ? "text-[#0061AF]" : "text-[#2E3033]"}>{step}</span>
                                    <span className="relative flex h-7 items-center justify-center">
                                        <span className={`h-full rounded-[3px] transition-colors duration-300 ${on ? "bg-[#00223D]" : "bg-[#E1EBF6]"}`} style={{ width: `${Math.max((n / FUNNEL[0][1]) * 100, 6)}%` }} />
                                        {on && prev && (
                                            <span className="absolute left-[calc(50%+40px)] whitespace-nowrap rounded-[4px] border border-[#C9D0D8] bg-[#E9EDF2] px-2 py-0.5 text-xs text-[#2E3033]">
                                                {i === DROP ? "Largest drop at checkout" : `${Math.round((1 - n / prev) * 100)}% drop`}
                                            </span>
                                        )}
                                    </span>
                                    <span className={`text-right tabular-nums ${on ? "text-[#0061AF]" : "text-[#2E3033]"}`}>{n.toLocaleString("en-US")}</span>
                                </li>
                            );
                        })}
                    </ul>
                </Panel>
            </div>
        </section>
    );
}

// ---------------------------------------------------------------------------
// Platforms we work with. Hover moves the highlight.
// ---------------------------------------------------------------------------

const PLATFORMS = [
    { name: "SAP S/4HANA", logo: "/logos/tech/sap.svg", w: 34, text: "S/4HANA" },
    { name: "Azure", logo: "/logos/tech/azure.svg", w: 18 },
    { name: "Power BI", logo: "/logos/tech/power-bi.svg", w: 18 },
    { name: "Google Analytics 4" },
    { name: "Commerce platform" },
    { name: "Payment gateway" },
];

export function Platforms() {
    const [sel, setSel] = useState(0);
    return (
        <section className={white}>
            <div className="flex flex-col gap-10">
                <Intro title="Platforms " accent="We Work With" lead="Chosen to fit the ERP you already run." />
                <Panel>
                    <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
                        {PLATFORMS.map((p, i) => (
                            <li key={p.name} onMouseEnter={() => setSel(i)} className={`flex min-h-14 items-center justify-center gap-2 rounded-ui-sm border px-3 text-center text-sm transition-colors duration-300 ${sel === i ? "border-[#0061AF] bg-[#ECF2F9] text-[#0061AF]" : "border-[#D3DAE2] bg-white text-[#2E3033]"}`}>
                                {p.logo && <Image src={p.logo} alt="" width={p.w} height={20} style={{ width: p.w }} className="h-5 object-contain" />}
                                {p.text ?? p.name}
                            </li>
                        ))}
                    </ul>
                    <p className="mt-6 border-t border-[#E4E7EB] pt-5 text-xs leading-[1.5] text-[#55595E]">Names describe platforms we work with. They do not imply a vendor partnership, accreditation or certification. Logos are trademarks of their owners.</p>
                </Panel>
            </div>
        </section>
    );
}

// ---------------------------------------------------------------------------
// Page content for the shared sections.
// ---------------------------------------------------------------------------

export const INDUSTRIES = {
    title: { text: "Where Each Industry ", accent: "Loses the Order" },
    lead: "Every sector has one point where the store and the back office stop agreeing. That is where integration pays back first.",
    labels: ["Today", "After"],
    items: [
        { name: "Retail", photo: retail, alt: "A retail store interior", today: "Online stock lags behind store and warehouse sales", after: "One stock figure shared by store and site" },
        { name: "Manufacturing", photo: manufacturing, alt: "A worker on a factory floor", today: "Dealer orders arrive by email and are keyed into SAP", after: "Dealers order online at their own contract prices" },
        { name: "Logistics & Distribution", photo: logistics, alt: "A container port with a truck", today: "Pick lists printed from emailed orders", after: "Orders reach the warehouse as they are placed" },
        { name: "Healthcare", photo: healthcare, alt: "A clinician in a laboratory", today: "Batch and expiry details missing from product pages", after: "Product records carry batch, expiry and stock" },
        { name: "Construction", photo: construction, alt: "An engineer on a construction site", today: "Bulk orders quoted by phone, invoiced weeks later", after: "Quotes, orders and invoices in one flow" },
        { name: "Energy & Utilities", photo: energy, alt: "Power lines against the sky", today: "Spare parts ordered without live stock or lead times", after: "Parts ordered against real stock and lead times" },
    ],
};

export const RELATED = [
    { name: "Enterprise Website Development", text: "Sites built to convert and to scale.", href: "/services/digital-transformation/website-development" },
    { name: "SAP Integration & Optimization", text: "Connect the store to SAP.", href: "/services/sap/integration" },
    { name: "E-Invoicing", text: "ZATCA-ready invoices for every order.", href: "/services/e-invoicing" },
    { name: "Data & Analytics", text: "Know where buyers drop and why.", href: "/services/digital-transformation/data-analytics" },
];

export const FAQ = [
    { q: "Do we need to replace our ERP to sell online?", a: "No. We review how the ERP holds stock, prices and orders today, then connect the storefront to it. A new ERP is a separate decision." },
    { q: "Can the store connect to our existing SAP system?", a: "Yes. We integrate storefront orders, customer pricing, and warehouse stock levels directly with SAP S/4HANA or SAP ECC via governed APIs." },
    { q: "How do you handle e-invoicing for online orders?", a: "Orders flow into the ERP to generate compliant invoices that are submitted and cleared automatically through your ZATCA / Fatoora e-invoicing integration." },
    { q: "Can the store work in Arabic and English?", a: "Yes. Both storefront layouts (RTL Arabic and LTR English) and the underlying product catalogue fields are structured for bilingual operations from day one." },
    { q: "What do you need from us to scope a project?", a: "A short walkthrough of your current catalogue, ERP/warehouse setup, payment methods, and where orders currently require manual intervention." },
];
