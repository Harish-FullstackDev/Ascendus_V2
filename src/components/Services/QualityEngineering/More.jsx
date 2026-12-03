"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Heading, Lead, Photo, ease, section, shadow } from "@/components/Services/DigitalEngineering/Common";
import teamPhoto from "@/assets/Services/SapAms/benefits.webp";
import manufacturing from "@/assets/HomePage/Industries/manufacturing.webp";
import retail from "@/assets/HomePage/Industries/retail_consumer.webp";
import banking from "@/assets/HomePage/Industries/banking_financial_services.webp";
import healthcare from "@/assets/HomePage/Industries/healthcare_life_sciences.webp";
import logistics from "@/assets/HomePage/Industries/transportation_logistics.webp";
import government from "@/assets/HomePage/Industries/government_public_sector.webp";
import useAutoCycle from "@/components/Services/Hub/useAutoCycle";

// ---------------------------------------------------------------------------
// Technologies and platforms: the test automation pyramid, with the tools we
// use at each layer. The switch shows the shape many teams start from.
// ---------------------------------------------------------------------------

const LAYERS = [
    { name: "End-to-end journeys", what: "A few full journeys through the user interface, across systems.", tools: "Playwright, Selenium, Tricentis Tosca for SAP" },
    { name: "API and integration", what: "Interfaces and integrations checked directly, fast and stable.", tools: "Postman, REST Assured, SAP Cloud Integration test tools" },
    { name: "Unit and component", what: "Small, fast checks written with the code, run on every build.", tools: "JUnit, Jest, ABAP Unit" },
];

export function Automation() {
    const { active: coneStep, setActive: setConeStep, bind } = useAutoCycle(2, 4000);
    const cone = coneStep === 0;
    const setCone = (v) => setConeStep(v ? 0 : 1);
    const [sel, setSel] = useState(1);
    // Widths as a share of the drawing, top to bottom.
    const pyramid = [34, 64, 94];
    const iceCream = [94, 46, 20];
    const widths = cone ? iceCream : pyramid;
    return (
        <section {...bind} className={`${section} bg-white`}>
            <div className="flex flex-col gap-10 sm:gap-12">
                <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between lg:gap-16">
                    <div className="flex max-w-[680px] flex-col gap-3">
                        <Heading accent="at the Right Layer">Automation </Heading>
                        <Lead>Most checks belong low in the stack, where they are fast and stable. Many teams start the other way up, with mostly manual testing through the screen. Switch to compare.</Lead>
                    </div>
                    <div role="group" aria-label="Test shape" className="inline-flex w-fit rounded-ui-sm border border-[#C9CFD6] bg-white p-1">
                        {[[true, "Where many start"], [false, "What we build"]].map(([v, l]) => (
                            <button key={l} type="button" aria-pressed={cone === v} onClick={() => setCone(v)} onMouseEnter={() => setCone(v)} onFocus={() => setCone(v)} className={`min-h-10 rounded-[6px] px-4 text-sm font-medium transition-colors sm:text-base ${cone === v ? "bg-[#00223D] text-white" : "cursor-pointer text-[#55595E] hover:bg-[#F1F3F5] hover:text-[#00223D]"}`}>{l}</button>
                        ))}
                    </div>
                </div>

                <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-16">
                    <div className="flex flex-col items-center gap-2 rounded-ui-lg bg-[#F3F6F9] p-6 sm:p-10 lg:col-span-7">
                        {LAYERS.map((l, i) => (
                            <motion.button
                                key={l.name}
                                type="button"
                                onClick={() => setSel(i)}
                                onMouseEnter={() => setSel(i)}
                                aria-pressed={i === sel}
                                initial={false}
                                animate={{ width: `${widths[i]}%` }}
                                transition={{ duration: 0.6, ease }}
                                className={`flex min-h-[76px] items-center justify-center rounded-[6px] px-3 text-center text-sm font-medium transition-colors sm:text-base ${i === sel ? "bg-[#004174] text-white" : cone && i === 0 ? "bg-[#C9D0D8] text-[#1A3454]" : "bg-white text-[#2E3033] hover:bg-[#ECF2F9]"}`}
                            >
                                {cone && i === 0 ? "Manual testing through the screen" : l.name}
                            </motion.button>
                        ))}
                        <p className="mt-4 text-center text-sm text-[#55595E]">{cone ? "Slow to run, easy to break, hard to repeat for every release." : "Fast feedback on every build, with a few journeys proving the whole."}</p>
                    </div>
                    <div className="flex flex-col gap-6 lg:col-span-5">
                        <AnimatePresence mode="wait" initial={false}>
                            <motion.div key={sel} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.25, ease }} className={`flex flex-col gap-4 rounded-ui-lg border border-[#D3DAE2] bg-white p-6 ${shadow}`}>
                                <p className="text-sm text-[#55595E]">Layer {3 - sel} of 3</p>
                                <h3 className="text-2xl font-medium text-[#2E3033]">{LAYERS[sel].name}</h3>
                                <p className="text-base font-light leading-[1.6] text-[#55595E] sm:text-lg">{LAYERS[sel].what}</p>
                                <p className="border-t border-[#E2E7EC] pt-4 text-base text-[#2E3033]"><span className="text-[#55595E]">Typical tools, chosen to fit your stack: </span>{LAYERS[sel].tools}</p>
                            </motion.div>
                        </AnimatePresence>
                        <dl className="flex flex-col border-t border-[#E2E7EC]">
                            {[["Performance", "JMeter, k6"], ["Test and defect management", "Jira, Azure DevOps, SAP Cloud ALM"], ["Pipelines", "GitHub Actions, Azure Pipelines"]].map(([k, v]) => (
                                <div key={k} className="grid grid-cols-1 gap-1 border-b border-[#E2E7EC] py-3.5 sm:grid-cols-[200px_1fr] sm:gap-6">
                                    <dt className="text-sm text-[#55595E]">{k}</dt>
                                    <dd className="text-base font-medium text-[#2E3033]">{v}</dd>
                                </div>
                            ))}
                        </dl>
                    </div>
                </div>
            </div>
        </section>
    );
}

// ---------------------------------------------------------------------------
// Industry applications: the journey we would test hardest in each industry.
// ---------------------------------------------------------------------------

const INDUSTRIES = [
    { name: "Manufacturing", photo: manufacturing, alt: "A worker on a factory floor", test: "Production orders through to goods receipt and costing." },
    { name: "Retail and distribution", photo: retail, alt: "A retail store interior", test: "Promotions and pricing at checkout, across every channel." },
    { name: "Banking and financial services", photo: banking, alt: "A banking district at dusk", test: "Payments and reconciliations, with every exception path." },
    { name: "Healthcare", photo: healthcare, alt: "A clinician in a laboratory", test: "Patient records and orders moving between systems intact." },
    { name: "Transportation and logistics", photo: logistics, alt: "A container port with a truck", test: "Shipment status updates from carrier to customer." },
    { name: "Government and public sector", photo: government, alt: "A government building", test: "Citizen requests in Arabic and English, end to end." },
];

// Prop-driven so other pages can reuse the card grid; the defaults are
// this page's own content. `label` prefixes each card's text.
const INDUSTRIES_TITLE = { text: "In Every Industry, the Journey ", accent: "We Would Test First" };
const INDUSTRIES_LEAD = "Each industry has a journey where a defect costs more than anywhere else. That is where test scope starts.";

export function Industries({ items = INDUSTRIES, title = INDUSTRIES_TITLE, lead = INDUSTRIES_LEAD, label = "Test first", bg = "bg-[#F3F6F9]" }) {
    return (
        <section className={`${section} ${bg}`}>
            <div className="flex flex-col gap-10">
                <div className="flex flex-col gap-3">
                    <Heading accent={title.accent} className="max-w-[560px]">{title.text}</Heading>
                    <Lead className="max-w-[767px]">{lead}</Lead>
                </div>
                <ul className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                    {items.map((x) => (
                        <li key={x.name} className="group flex flex-col overflow-hidden rounded-ui-lg border border-[#D3DAE2] bg-white">
                            <Photo src={x.photo} alt={x.alt} className="aspect-[16/9]" rounded="rounded-none" sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 100vw" />
                            <div className="flex flex-col gap-2 p-5">
                                <h3 className="text-lg font-medium text-[#2E3033]">{x.name}</h3>
                                <p className="text-base font-light leading-[1.5] text-[#55595E]"><span className="text-[#8A9099]">{label}: </span>{x.text ?? x.test}</p>
                            </div>
                        </li>
                    ))}
                </ul>
            </div>
        </section>
    );
}

// ---------------------------------------------------------------------------
// Delivery methodology: quality activities running alongside each delivery
// phase, not queued after it. Two aligned rows with the hand-offs between.
// ---------------------------------------------------------------------------

const FLOW = [
    { phase: "Plan", qa: "Acceptance criteria and test strategy agreed" },
    { phase: "Build", qa: "Unit and API checks written with the code" },
    { phase: "Integrate", qa: "Integration and regression packs run on every build" },
    { phase: "Accept", qa: "UAT with business users, defects triaged daily" },
    { phase: "Release", qa: "Go-live decision against the readiness board" },
    { phase: "Run", qa: "Smoke checks, monitoring, regression pack kept current" },
];

export function Methodology() {
    const [sel, setSel] = useState(2);
    return (
        <section className={`${section} bg-white`}>
            <div className="flex flex-col gap-10 sm:gap-12">
                <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-16">
                    <div className="flex flex-col justify-center gap-3 lg:col-span-5">
                        <Heading accent="Not After It">Testing Inside Delivery, </Heading>
                        <Lead>Testing should be integrated into delivery and validate business workflows, integrations and performance. Each delivery phase has its quality work running beside it.</Lead>
                    </div>
                    <Photo src={teamPhoto} alt="A delivery team reviewing a plan together" className="aspect-[16/9] lg:col-span-7 lg:aspect-[21/9]" />
                </div>

                <div className="overflow-x-auto pb-2">
                    <div className="grid min-w-[760px] grid-cols-6 gap-3">
                        {FLOW.map((f, i) => (
                            <button key={f.phase} type="button" onClick={() => setSel(i)} onMouseEnter={() => setSel(i)} aria-pressed={i === sel} className="group flex flex-col gap-3 text-left">
                                <span className={`flex min-h-12 items-center rounded-[6px] px-4 text-base font-medium transition-colors ${i === sel ? "bg-[#004174] text-white" : "bg-[#F3F6F9] text-[#2E3033] group-hover:bg-[#ECF2F9]"}`}>{f.phase}</span>
                                <span aria-hidden className={`mx-4 h-6 w-px transition-colors ${i === sel ? "bg-[#5189C5]" : "bg-[#C9CFD6]"}`} />
                                <span className={`min-h-[96px] rounded-[6px] border p-4 text-sm leading-[1.5] transition-colors ${i === sel ? "border-[#5189C5] bg-[#ECF2F9] text-[#2E3033]" : "border-[#D3DAE2] bg-white text-[#55595E]"}`}>{f.qa}</span>
                            </button>
                        ))}
                    </div>
                    <div className="mt-4 flex min-w-[760px] justify-between text-sm text-[#55595E]">
                        <span>Delivery</span>
                        <span>Quality engineering runs alongside every phase</span>
                    </div>
                </div>
            </div>
        </section>
    );
}

// ---------------------------------------------------------------------------
// Related services and FAQ content.
// ---------------------------------------------------------------------------

export const RELATED = [
    { name: "Custom Software Development", text: "Software built with tests from the first sprint.", href: "/services/digital-engineering/custom-software" },
    { name: "SAP Application Management Services", text: "Regression testing as part of ongoing SAP support.", href: "/services/sap/application-management" },
    { name: "E-Invoicing Implementation", text: "Integration testing for ZATCA and UAE e-invoicing.", href: "/services/e-invoicing/implementation" },
    { name: "UI/UX Design", text: "Usability testing before the build begins.", href: "/services/digital-engineering/ui-ux-design" },
];

export const FAQ = [
    { q: "Can you test software another vendor built?", a: "Yes. We start from the business journeys and acceptance criteria, then plan testing around the system as it is, whoever built it." },
    { q: "Do you test SAP?", a: "Yes, including integrations between SAP and the systems around it, regression testing after changes, and coordinating user acceptance testing with your teams." },
    { q: "Should we automate all our testing?", a: "No. We look for checks that run often and stay stable, and automate those. Rare or highly varied scenarios are usually better tested by people." },
    { q: "Who writes the acceptance criteria?", a: "Your process owners decide what done means; we help write it down in a way that can be tested and signed off." },
    { q: "Can you support our users through UAT?", a: "Yes. We prepare scripts and data, schedule sessions, triage defects daily and report progress until formal sign-off." },
    { q: "Do you provide testing as an ongoing service?", a: "Subject to scope, testing can be part of a project, a set of releases, or an ongoing arrangement agreed contractually." },
];
