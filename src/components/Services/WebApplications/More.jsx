"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { CalendarClock, CreditCard, FileDown, Flag, KeyRound, Layers, ListChecks, MapPin, Monitor, Presentation, ReceiptText, Repeat, Rocket, Smartphone, Tablet } from "lucide-react";
import { ExampleLabel, Heading, Lead, Tag, ease, section, shadow } from "@/components/Services/DigitalEngineering/Common";
import distribution from "@/assets/Solutions/Procurement/overview.webp";
import healthcare from "@/assets/HomePage/Industries/healthcare_life_sciences.webp";
import banking from "@/assets/HomePage/Industries/banking_financial_services.webp";
import education from "@/assets/HomePage/Industries/education_research.webp";
import government from "@/assets/HomePage/Industries/government_public_sector.webp";
import useAutoCycle from "@/components/Services/Hub/useAutoCycle";

// ---------------------------------------------------------------------------
// Technologies and platforms: one portal screen at three widths. The layout
// changes with the device; the technology list sits beside it.
// ---------------------------------------------------------------------------

const DEVICES = [
    { id: "desktop", name: "Desktop", Icon: Monitor, width: "100%" },
    { id: "tablet", name: "Tablet", Icon: Tablet, width: "560px" },
    { id: "phone", name: "Phone", Icon: Smartphone, width: "300px" },
];
const ORDERS = [
    ["7781", "Out for delivery", "14:30", "blue"],
    ["7790", "Confirmed", "Tomorrow", "grey"],
    ["7764", "Delivered", "Yesterday", "green"],
];
const STACK = [
    ["Front end", "React, Next.js, Angular"],
    ["Back end", ".NET, Node.js, Java"],
    ["Data", "PostgreSQL, SQL Server"],
    ["Hosting", "Azure, AWS or your data centre"],
    ["Integration", "SAP APIs and OData, REST"],
];

export function Responsive() {
    const { active: d, setActive: setD, bind } = useAutoCycle(DEVICES.length, 4000);
    const dev = DEVICES[d];
    return (
        <section {...bind} className={`${section} bg-white`}>
            <div className="flex flex-col gap-10 sm:gap-12">
                <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between lg:gap-16">
                    <div className="flex max-w-[680px] flex-col gap-3">
                        <Heading accent="and Every Screen Size">Built for Your Platforms </Heading>
                        <Lead>Responsive interfaces mean one application for the office, the site and the road. Switch the device to see the same screen adapt.</Lead>
                    </div>
                    <div role="group" aria-label="Device" className="inline-flex w-fit rounded-ui-sm border border-[#C9CFD6] bg-white p-1">
                        {DEVICES.map((x, i) => (
                            <button key={x.id} type="button" aria-pressed={i === d} onClick={() => setD(i)} onMouseEnter={() => setD(i)} onFocus={() => setD(i)} className={`inline-flex min-h-10 items-center gap-2 rounded-[6px] px-4 text-sm font-medium transition-colors ${i === d ? "bg-[#00223D] text-white" : "cursor-pointer text-[#55595E] hover:bg-[#F1F3F5] hover:text-[#00223D]"}`}>
                                <x.Icon aria-hidden className="size-4" />{x.name}
                            </button>
                        ))}
                    </div>
                </div>

                <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
                    <div className="flex flex-col gap-3 lg:col-span-8">
                        <ExampleLabel>Example: the orders screen of the customer portal</ExampleLabel>
                        <div className="flex min-h-[380px] items-start justify-center overflow-hidden rounded-ui-lg bg-[#F3F6F9] p-4 sm:p-8">
                            <motion.div initial={false} animate={{ width: dev.width }} transition={{ duration: 0.6, ease }} className={`max-w-full overflow-hidden rounded-[10px] border border-[#D3DAE2] bg-white ${shadow}`}>
                                <div className="flex items-center justify-between bg-[#00223D] px-4 py-2.5 text-sm text-white">
                                    <span className="font-medium">Orders</span>
                                    <span className="text-white/70">Al Noor Contracting</span>
                                </div>
                                <AnimatePresence mode="wait" initial={false}>
                                    <motion.div key={dev.id} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.25, delay: 0.2 }}>
                                        {dev.id === "desktop" ? (
                                            <table className="w-full text-sm">
                                                <thead><tr className="text-left text-xs text-[#55595E]"><th className="px-4 py-2.5 font-normal">Order</th><th className="px-4 py-2.5 font-normal">Status</th><th className="px-4 py-2.5 font-normal">Delivery</th><th className="px-4 py-2.5 font-normal" /></tr></thead>
                                                <tbody>
                                                    {ORDERS.map(([n, st, t, tone]) => (
                                                        <tr key={n} className="border-t border-[#EEF1F4]">
                                                            <td className="px-4 py-3 font-medium text-[#2E3033]">{n}</td>
                                                            <td className="px-4 py-3"><Tag tone={tone}>{st}</Tag></td>
                                                            <td className="px-4 py-3 text-[#55595E]">{t}</td>
                                                            <td className="px-4 py-3 text-right text-[#0061AF]">Reorder</td>
                                                        </tr>
                                                    ))}
                                                </tbody>
                                            </table>
                                        ) : (
                                            <ul className={`grid gap-3 p-3 ${dev.id === "tablet" ? "grid-cols-2" : "grid-cols-1"}`}>
                                                {ORDERS.map(([n, st, t, tone]) => (
                                                    <li key={n} className="flex flex-col gap-2 rounded-[8px] border border-[#E2E7EC] p-3 text-sm">
                                                        <span className="flex items-center justify-between"><span className="font-medium text-[#2E3033]">Order {n}</span><Tag tone={tone}>{st}</Tag></span>
                                                        <span className="text-[#55595E]">Delivery: {t}</span>
                                                        <span className="flex min-h-10 items-center justify-center rounded-[6px] bg-[#0061AF] text-white">Reorder</span>
                                                    </li>
                                                ))}
                                            </ul>
                                        )}
                                    </motion.div>
                                </AnimatePresence>
                            </motion.div>
                        </div>
                    </div>
                    <dl className="flex flex-col border-t border-[#E2E7EC] lg:col-span-4">
                        <p className="py-3 text-sm text-[#55595E]">Typical technology, chosen for your environment</p>
                        {STACK.map(([k, v]) => (
                            <div key={k} className="flex flex-col gap-0.5 border-t border-[#E2E7EC] py-3.5">
                                <dt className="text-sm text-[#55595E]">{k}</dt>
                                <dd className="text-base font-medium text-[#2E3033]">{v}</dd>
                            </div>
                        ))}
                    </dl>
                </div>
            </div>
        </section>
    );
}

// ---------------------------------------------------------------------------
// Industry applications: a photographic grid, one web application per industry.
// ---------------------------------------------------------------------------

const INDUSTRIES = [
    { name: "Distribution", photo: distribution, alt: "Warehouse staff scanning a parcel at a packing desk", app: "Customer ordering and delivery tracking portals" },
    { name: "Healthcare", photo: healthcare, alt: "A clinician in a laboratory", app: "Appointment, referral and results portals" },
    { name: "Banking", photo: banking, alt: "A banking district at dusk", app: "Service requests for business customers" },
    { name: "Education", photo: education, alt: "Students in a lecture hall", app: "Admissions and student service portals" },
    { name: "Government", photo: government, alt: "A government building", app: "Licence and permit applications online" },
];

export function Industries() {
    return (
        <section className={`${section} bg-[#F3F6F9]`}>
            <div className="flex flex-col gap-10">
                <div className="flex flex-col gap-3">
                    <Heading accent="in Every Industry" className="max-w-[560px]">Web Applications at Work </Heading>
                    <Lead className="max-w-[767px]">Wherever customers, partners or staff wait for an answer, a web application can give it to them directly.</Lead>
                </div>
                <ul className="grid auto-rows-[220px] grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                    {INDUSTRIES.map((x, i) => (
                        <li key={x.name} className={`group relative overflow-hidden rounded-ui-lg bg-[#565656] ${i === 0 ? "sm:col-span-2 sm:row-span-2" : ""}`}>
                            <Image src={x.photo} alt={x.alt} fill sizes={i === 0 ? "(min-width: 1024px) 50vw, 100vw" : "(min-width: 1024px) 25vw, 50vw"} className="object-cover transition-transform duration-700 group-hover:scale-[1.03]" />
                            <span aria-hidden className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent" />
                            <div className="absolute inset-x-0 bottom-0 flex flex-col gap-1 p-5 text-white">
                                <h3 className={`font-medium ${i === 0 ? "text-2xl" : "text-lg"}`}>{x.name}</h3>
                                <p className="text-sm leading-snug text-white/90 sm:text-base">{x.app}</p>
                            </div>
                        </li>
                    ))}
                </ul>
            </div>
        </section>
    );
}

// ---------------------------------------------------------------------------
// Delivery methodology: four two-week sprints side by side. Each sprint opens
// with its demo and decision, then lists what the portal can do at that point:
// what went live earlier in green, what this sprint added in blue. Fully
// readable at rest; the columns rise in once.
// ---------------------------------------------------------------------------

const FEATURES = [
    { name: "Sign-in with company accounts", Icon: KeyRound },
    { name: "Order list", Icon: ListChecks },
    { name: "Live delivery status", Icon: MapPin },
    { name: "Invoice download", Icon: FileDown },
    { name: "Price list", Icon: ReceiptText },
    { name: "Reorder", Icon: Repeat },
    { name: "Change a delivery", Icon: CalendarClock },
    { name: "Online payment", Icon: CreditCard },
];
// How many features exist after each sprint (in FEATURES order), and the sprint's icon.
const SPRINTS = [
    { upTo: 3, Icon: Flag },
    { upTo: 5, Icon: Layers },
    { upTo: 7, Icon: Layers },
    { upTo: 8, Icon: Rocket },
];

const swatch = "inline-block size-3 shrink-0 rounded-[3px] border";
// Timeline geometry for the lg four-column grid (gap-5 = 20px, three gaps).
const COL_CENTRE = "(100% - 60px) / 8";
const COL_STEP = "(100% - 60px) / 4 + 20px";

export function Sprints() {
    const reduce = useReducedMotion();
    return (
        <section className={`${section} bg-white`}>
            <div className="flex flex-col gap-10 sm:gap-12">
                <div className="flex flex-col gap-3">
                    <Heading accent="Every Two Weeks" className="max-w-[560px]">Working Software </Heading>
                    <Lead className="max-w-[767px]">We deliver in short sprints and show the portal working at the end of each one, so priorities change while change is still cheap.</Lead>
                </div>

                <div className={`flex flex-col gap-6 rounded-ui-lg border border-[#D3DAE2] bg-white p-5 sm:p-8 ${shadow}`}>
                    <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3">
                        <ExampleLabel>Example: the customer portal, sprint by sprint</ExampleLabel>
                        <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-[#55595E]">
                            <span className="flex items-center gap-2"><span aria-hidden className={`${swatch} border-[#0061AF] bg-[#ECF2F9]`} />New this sprint</span>
                            <span className="flex items-center gap-2"><span aria-hidden className={`${swatch} border-[#00794C] bg-[#EEF6F1]`} />Already live</span>
                        </div>
                    </div>

                    {/* Desktop: one timeline over the four columns, a tick at each
                        column's centre, "2 weeks" over the first interval. */}
                    <div aria-hidden className="relative hidden h-9 lg:block">
                        <span className="absolute top-0 -translate-x-1/2 text-xs text-[#55595E]" style={{ left: `calc(${COL_CENTRE} + (${COL_STEP}) / 2)` }}>2 weeks</span>
                        <span className="absolute bottom-[5px] h-[1.5px] bg-[#0061AF]" style={{ left: `calc(${COL_CENTRE})`, right: `calc(${COL_CENTRE})` }} />
                        {SPRINTS.map((_, i) => (
                            <span key={i} className="absolute bottom-0 h-3 w-[1.5px] -translate-x-1/2 bg-[#0061AF]" style={{ left: `calc(${COL_CENTRE} + ${i} * (${COL_STEP}))` }} />
                        ))}
                    </div>

                    <ol className="grid grid-cols-1 items-start gap-8 md:grid-cols-2 lg:-mt-3 lg:grid-cols-4 lg:gap-5">
                        {SPRINTS.map(({ upTo, Icon }, si) => {
                            const before = si ? SPRINTS[si - 1].upTo : 0;
                            return (
                                <motion.li
                                    key={si}
                                    initial={{ opacity: 0, y: 16 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true, amount: 0.2 }}
                                    transition={reduce ? { duration: 0 } : { duration: 0.5, ease, delay: si * 0.08 }}
                                    className="flex flex-col gap-2.5"
                                >
                                    <h3 className="mb-1 flex items-center justify-center gap-2 text-base font-medium text-[#2E3033]">
                                        <Icon aria-hidden strokeWidth={1.75} className="size-4 text-[#005192]" />
                                        Sprint {si + 1}
                                    </h3>
                                    <div className="flex min-h-11 items-center justify-center gap-2 rounded-ui-sm border border-[#0061AF] bg-white px-3 text-sm font-medium text-[#0061AF]">
                                        <Presentation aria-hidden strokeWidth={1.75} className="size-4" />
                                        Demo and decision
                                    </div>
                                    <ul className="flex flex-col gap-2">
                                        {FEATURES.slice(0, upTo).map(({ name, Icon: FIcon }, fi) => {
                                            const isNew = fi >= before;
                                            return (
                                                <li
                                                    key={name}
                                                    className={`flex min-h-12 items-center gap-3 rounded-ui-sm border bg-white py-2 pl-2.5 pr-3 ${isNew ? "border-[#0061AF]" : "border-[#B7D8C4]"}`}
                                                >
                                                    <span aria-hidden className={`grid size-8 shrink-0 place-items-center rounded-[8px] ${isNew ? "bg-[#ECF2F9] text-[#005192]" : "bg-[#EEF6F1] text-[#00794C]"}`}>
                                                        <FIcon strokeWidth={1.75} className="size-[18px]" />
                                                    </span>
                                                    <span className="text-sm leading-snug text-[#2E3033]">{name}</span>
                                                    <span className="sr-only">{isNew ? "(new this sprint)" : "(already live)"}</span>
                                                </li>
                                            );
                                        })}
                                    </ul>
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
// Related services and FAQ content.
// ---------------------------------------------------------------------------

export const RELATED = [
    { name: "UI/UX Design", text: "Journeys and screens designed before the build.", href: "/services/digital-engineering/ui-ux-design" },
    { name: "Mobile Application Development", text: "The same workflows as native or cross-platform apps.", href: "/services/digital-engineering/mobile-applications" },
    { name: "API Development & Integration", text: "Connections to SAP and the systems behind the portal.", href: "/services/digital-engineering/api-integration" },
    { name: "Enterprise Application Development", text: "Applications for processes that cross departments.", href: "/services/digital-engineering/enterprise-applications" },
];

export const FAQ = [
    { q: "Can the portal connect to our SAP system?", a: "Yes. Prices, orders, invoices and other data can be read from and written to SAP through its APIs, so nothing is typed twice." },
    { q: "Will it work on phones?", a: "Yes. We build responsive interfaces that work on desktops, tablets and phones from one codebase, and test on the devices your users carry." },
    { q: "Do we need a mobile app as well?", a: "Often not. A responsive web application covers many needs; a mobile app makes sense when users need offline work, the camera or push notifications." },
    { q: "How do you keep it secure?", a: "Sign-in through your identity provider where possible, role-based access, security testing before release and hosting that meets your requirements." },
    { q: "How soon can we see something working?", a: "We work in short sprints and show working screens at the end of each one, so you see progress early and steer it." },
    { q: "Can it be in Arabic and English?", a: "Yes. We design and build bilingual applications with right-to-left layouts for Arabic." },
];
