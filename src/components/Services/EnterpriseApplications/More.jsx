"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { Heading, Lead, Photo, ease, section, shadow } from "@/components/Services/DigitalEngineering/Common";
import lifecyclePhoto from "@/assets/Services/Azure/at-a-glance-1.webp";
import manufacturing from "@/assets/HomePage/Industries/manufacturing.webp";
import energy from "@/assets/HomePage/Industries/energy_utilities.webp";
import banking from "@/assets/HomePage/Industries/banking_financial_services.webp";
import healthcare from "@/assets/HomePage/Industries/healthcare_life_sciences.webp";
import construction from "@/assets/HomePage/Industries/engineering_construction.webp";
import government from "@/assets/HomePage/Industries/government_public_sector.webp";

// ---------------------------------------------------------------------------
// Technologies and platforms: the application drawn in four layers, from the
// screens people use down to the systems of record. Picking a layer lists what
// it is built with.
// ---------------------------------------------------------------------------

const LAYERS = [
    { name: "Experience", items: ["Employee portal", "Microsoft Teams app", "Mobile"], tech: "React, Next.js, Microsoft Teams, Power Apps", note: "Where people work: a portal, inside Teams, or on the phone." },
    { name: "Application and workflow", items: ["Onboarding workflow", "Approvals", "Rules and roles"], tech: ".NET, Java, Node.js, SAP Build", note: "The process itself: who does what, in which order, with which rights." },
    { name: "Integration", items: ["APIs", "Events", "Scheduled data interfaces"], tech: "REST APIs, SAP Integration Suite, Azure Integration Services", note: "How data moves between the application and every system it touches." },
    { name: "Systems of record", items: ["SAP SuccessFactors", "SAP S/4HANA", "Microsoft Entra ID", "IT service desk"], tech: "Connected as they are, not replaced", note: "The systems that own the data. The application reads and updates them." },
];

export function Architecture() {
    const [sel, setSel] = useState(1);
    return (
        <section className={`${section} bg-white`}>
            <div className="flex flex-col gap-10 sm:gap-12">
                <div className="flex flex-col gap-3">
                    <Heading accent="on the Systems You Run" className="max-w-[560px]">Four Layers, Built </Heading>
                    <Lead className="max-w-[767px]">Architecture decides how the application fits your landscape, scales and stays secure. We keep your systems of record and build the layers above them.</Lead>
                </div>
                <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">
                    <div className="flex flex-col gap-2 rounded-ui-lg bg-[#F3F6F9] p-4 sm:p-6 lg:col-span-7">
                        {LAYERS.map((l, i) => (
                            <div key={l.name} className="flex flex-col">
                                <button
                                    type="button"
                                    onClick={() => setSel(i)}
                                    onMouseEnter={() => setSel(i)}
                                    aria-pressed={i === sel}
                                    className={`flex flex-col gap-3 rounded-[8px] border p-4 text-left transition-colors sm:flex-row sm:items-center sm:justify-between ${i === sel ? "border-[#004174] bg-[#004174] text-white" : "border-[#D3DAE2] bg-white text-[#2E3033] hover:border-[#5189C5]"}`}
                                >
                                    <span className="text-base font-medium sm:w-[180px] sm:shrink-0">{l.name}</span>
                                    <span className="flex flex-wrap gap-2 sm:justify-end">
                                        {l.items.map((it) => (
                                            <span key={it} className={`rounded-[4px] px-2.5 py-1 text-xs sm:text-sm ${i === sel ? "bg-white/12 text-white" : "bg-[#F3F6F9] text-[#2E3033]"}`}>{it}</span>
                                        ))}
                                    </span>
                                </button>
                                {i < LAYERS.length - 1 && <span aria-hidden className="mx-auto h-3 w-px bg-[#AFC9E6]" />}
                            </div>
                        ))}
                    </div>
                    <AnimatePresence mode="wait" initial={false}>
                        <motion.div key={sel} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.25, ease }} className={`flex flex-col gap-4 self-start rounded-ui-lg border border-[#D3DAE2] bg-white p-6 lg:col-span-5 ${shadow}`}>
                            <p className="text-sm text-[#55595E]">Layer {sel + 1} of 4</p>
                            <h3 className="text-2xl font-medium text-[#2E3033]">{LAYERS[sel].name}</h3>
                            <p className="text-base font-light leading-[1.6] text-[#55595E] sm:text-lg">{LAYERS[sel].note}</p>
                            <p className="border-t border-[#E2E7EC] pt-4 text-base text-[#2E3033]"><span className="text-[#55595E]">Typical technology: </span>{LAYERS[sel].tech}</p>
                        </motion.div>
                    </AnimatePresence>
                </div>
            </div>
        </section>
    );
}

// ---------------------------------------------------------------------------
// Industry applications: photograph panels that widen on hover to show the
// cross-department process each industry most often builds an application for.
// ---------------------------------------------------------------------------

const INDUSTRIES = [
    { name: "Manufacturing", photo: manufacturing, alt: "A worker on a factory floor", app: "Quality incidents from the line to engineering, purchasing and the supplier." },
    { name: "Energy and utilities", photo: energy, alt: "Engineers checking solar panels with a tablet", app: "Permits to work across operations, safety and contractors." },
    { name: "Banking", photo: banking, alt: "A banking district at dusk", app: "Customer onboarding across sales, compliance and operations." },
    { name: "Healthcare", photo: healthcare, alt: "A clinician in a laboratory", app: "Staff credentialing across HR, medical affairs and scheduling." },
    { name: "Construction", photo: construction, alt: "Cranes over a construction site", app: "Variation orders between site, commercial and the client." },
    { name: "Government", photo: government, alt: "A government building", app: "Case management shared between departments with clear ownership." },
];

// Props (all optional; defaults are this page's content, other service pages
// pass their own): `items` ({ name, photo, alt, app }), `title` ({ text,
// accent }), `lead`, `bg`.
const INDUSTRIES_TITLE = { text: "Every Industry Has a Process ", accent: "Nobody Owns End to End" };
const INDUSTRIES_LEAD = "These are the cross-department processes we see most often turned into enterprise applications.";

export function Industries({ items = INDUSTRIES, title = INDUSTRIES_TITLE, lead = INDUSTRIES_LEAD, bg = "bg-[#F3F6F9]" }) {
    const [open, setOpen] = useState(0);
    return (
        <section className={`${section} ${bg}`}>
            <div className="flex flex-col gap-10">
                <div className="flex flex-col gap-3">
                    <Heading accent={title.accent} className="max-w-[560px]">{title.text}</Heading>
                    <Lead className="max-w-[767px]">{lead}</Lead>
                </div>

                {/* Desktop: panels widen on hover */}
                <ul data-industry-panels className="hidden h-[440px] gap-3 lg:flex">
                    {items.map((x, i) => {
                        const on = i === open;
                        return (
                            <li key={x.name} onMouseEnter={() => setOpen(i)} className="relative overflow-hidden rounded-ui-lg transition-[flex-grow] duration-700 ease-[cubic-bezier(.16,1,.3,1)] motion-reduce:transition-none" style={{ flexGrow: on ? 4 : 1, flexBasis: 0 }}>
                                <button type="button" onFocus={() => setOpen(i)} onClick={() => setOpen(i)} aria-expanded={on} className="absolute inset-0 text-left">
                                    <Image src={x.photo} alt={x.alt} fill sizes="40vw" className="object-cover" />
                                    <span aria-hidden className={`absolute inset-0 bg-gradient-to-t from-black/75 via-black/25 to-transparent transition-opacity duration-500 ${on ? "opacity-100" : "opacity-80"}`} />
                                    {/* Collapsed: the name reads up the panel. It only fades,
                                        never rotates, and returns once the panel has narrowed. */}
                                    <span
                                        aria-hidden={on}
                                        className={`absolute bottom-5 left-5 rotate-180 text-base font-medium text-white transition-opacity [writing-mode:vertical-rl] ${on ? "opacity-0 duration-150" : "opacity-100 duration-300 delay-[320ms]"}`}
                                    >
                                        {x.name}
                                    </span>
                                    {/* Open: the title rises out of a line mask, a hairline
                                        draws under it, then the text unmasks top-down. Entrances
                                        wait for the panel to widen; exits are quick and undelayed. */}
                                    <span aria-hidden={!on} className="absolute inset-x-0 bottom-0 flex max-w-[460px] flex-col p-5 text-white">
                                        <span className="block overflow-hidden pb-0.5">
                                            <span className={`block text-xl font-medium transition-[translate,opacity] ease-[cubic-bezier(.16,1,.3,1)] motion-reduce:translate-y-0 ${on ? "translate-y-0 opacity-100 duration-[550ms] delay-[160ms]" : "translate-y-full opacity-0 duration-150 motion-reduce:duration-0"}`}>
                                                {x.name}
                                            </span>
                                        </span>
                                        <span className={`mt-2.5 block h-px w-12 origin-left bg-[#2D8EC5] transition-[scale,opacity] ease-[cubic-bezier(.16,1,.3,1)] motion-reduce:scale-x-100 ${on ? "scale-x-100 opacity-100 duration-[450ms] delay-[300ms]" : "scale-x-0 opacity-0 duration-150 motion-reduce:duration-0"}`} />
                                        <span className={`mt-3 block text-base leading-[1.5] text-white/90 transition-[clip-path,opacity] ease-[cubic-bezier(.16,1,.3,1)] motion-reduce:[clip-path:inset(0)] ${on ? "opacity-100 duration-[600ms] delay-[340ms] [clip-path:inset(0_0_0_0)]" : "opacity-0 duration-150 motion-reduce:duration-0 [clip-path:inset(0_0_100%_0)]"}`}>
                                            {x.app}
                                        </span>
                                    </span>
                                </button>
                            </li>
                        );
                    })}
                </ul>

                {/* Phones and tablets: stacked */}
                <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:hidden">
                    {items.map((x) => (
                        <li key={x.name} className="overflow-hidden rounded-ui-lg border border-[#D3DAE2] bg-white">
                            <Photo src={x.photo} alt={x.alt} className="aspect-[16/9]" rounded="rounded-none" />
                            <div className="flex flex-col gap-1 p-5">
                                <h3 className="text-lg font-medium text-[#2E3033]">{x.name}</h3>
                                <p className="text-base font-light leading-[1.5] text-[#55595E]">{x.app}</p>
                            </div>
                        </li>
                    ))}
                </ul>
            </div>
        </section>
    );
}

// ---------------------------------------------------------------------------
// Delivery methodology: the application lifecycle as a loop, because enterprise
// applications are supported for years after the first release.
// ---------------------------------------------------------------------------

const LOOP = [
    { name: "Discover", text: "Map the process across departments, the data each owns and the systems involved." },
    { name: "Design", text: "Roles, screens, data ownership and integration points, agreed with every team." },
    { name: "Build", text: "The application in short increments, shown to the business as it grows." },
    { name: "Integrate", text: "Connections to the systems of record, tested with real data volumes." },
    { name: "Test", text: "Functional, integration and access testing, then acceptance by each department." },
    { name: "Deploy", text: "Release with your IT team, data migrated, users trained." },
    { name: "Support", text: "Fixes, changes and new needs feed straight back into discovery." },
];

// Props (all optional; defaults are this page's content): `steps` ({ name,
// text }; the first four run along the top), `title` ({ text, accent }),
// `lead`, `photo` + `photoAlt`, `bg`, `numbered` (stage numbers, on by default).
const LIFECYCLE_TITLE = { text: "A Lifecycle, ", accent: "Not a One-Off Project" };
const LIFECYCLE_LEAD = "Enterprise applications live for years. Support is part of the plan from the first workshop, and what users ask for flows back into the next round.";

export function Lifecycle({ steps = LOOP, title = LIFECYCLE_TITLE, lead = LIFECYCLE_LEAD, photo = lifecyclePhoto, photoAlt = "A colleague reviewing plans on a laptop in an office", bg = "bg-white", numbered = true }) {
    const [sel, setSel] = useState(0);
    const top = steps.slice(0, 4);
    const bottom = steps.slice(4);
    const Node = ({ s }) => {
        const i = steps.indexOf(s);
        const on = i === sel;
        return (
            <button type="button" onClick={() => setSel(i)} onMouseEnter={() => setSel(i)} aria-pressed={on} className={`relative z-10 flex min-h-14 flex-1 items-center gap-3 rounded-[8px] border px-4 text-base font-medium transition-colors ${numbered ? "text-left" : "justify-center text-center"} ${on ? "border-[#004174] bg-[#004174] text-white" : "border-[#D3DAE2] bg-white text-[#2E3033] hover:border-[#5189C5]"}`}>
                {numbered && <span className={`text-sm tabular-nums ${on ? "text-white/70" : "text-[#8A9099]"}`}>{i + 1}</span>}
                {s.name}
            </button>
        );
    };
    return (
        <section className={`${section} ${bg}`}>
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-16">
                <div className="flex flex-col gap-8 lg:col-span-8">
                    <div className="flex flex-col gap-3">
                        <Heading accent={title.accent}>{title.text}</Heading>
                        <Lead>{lead}</Lead>
                    </div>
                    <div className="relative flex flex-col gap-6 rounded-ui-lg bg-[#F3F6F9] p-5 sm:p-8">
                        {/* the loop track */}
                        <span aria-hidden className="absolute inset-x-12 bottom-[52px] top-[52px] hidden rounded-[10px] border-2 border-dashed border-[#AFC9E6] sm:block" />
                        <div className="grid grid-cols-2 gap-3 sm:flex">{top.map((s) => <Node key={s.name} s={s} />)}</div>
                        <div className="grid grid-cols-2 gap-3 sm:flex sm:flex-row-reverse sm:px-[12%]">{bottom.map((s) => <Node key={s.name} s={s} />)}</div>
                    </div>
                    <AnimatePresence mode="wait" initial={false}>
                        <motion.p key={sel} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.25, ease }} className="text-lg leading-[1.6] text-[#2E3033]">
                            <span className="font-medium">{steps[sel].name}. </span>
                            <span className="font-light text-[#55595E]">{steps[sel].text}</span>
                        </motion.p>
                    </AnimatePresence>
                </div>
                <Photo src={photo} alt={photoAlt} className="hidden aspect-[3/4] sm:block lg:col-span-4 lg:aspect-auto" position="object-[50%_30%]" />
            </div>
        </section>
    );
}

// ---------------------------------------------------------------------------
// Related services and FAQ content.
// ---------------------------------------------------------------------------

export const RELATED = [
    { name: "Web Application Development", text: "Portals and workflow apps for customers and partners.", href: "/services/digital-engineering/web-applications" },
    { name: "API Development & Integration", text: "The interfaces that connect your enterprise systems.", href: "/services/digital-engineering/api-integration" },
    { name: "SAP Integration", text: "Connections between SAP and the rest of the landscape.", href: "/services/sap/integration" },
    { name: "Quality Engineering & Testing", text: "Integration and access testing before go-live.", href: "/services/digital-engineering/quality-engineering" },
];

export const FAQ = [
    { q: "Should this be custom or a configured platform like SAP or Microsoft?", a: "We start from the process and the systems you already own. Where a platform covers the need well we say so; where it does not, a purpose-built application sits beside it." },
    { q: "Do you replace our existing systems?", a: "Usually not. Systems of record stay where they are; the application connects them and carries the process across departments." },
    { q: "How do you handle security and access?", a: "Roles and permissions are designed with each department, sign-in uses your identity provider, and access changes are logged." },
    { q: "Who owns the code?", a: "Ownership, licensing and handover are agreed in the contract before the project starts." },
    { q: "Can you take over an application another team built?", a: "Yes. We review the architecture, code and documentation first, then agree how we support and improve it." },
    { q: "Where can the application be hosted?", a: "In your cloud tenant or data centre, including regional hosting where data residency rules apply." },
];
