"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, BarChart3, Briefcase, Database, FileText, UserRound } from "lucide-react";
import { ExampleLabel, Heading, Lead, ease, section } from "@/components/Services/DigitalEngineering/Common";
import engagementPhoto from "@/assets/Services/PowerBi/engagement.webp";
import manufacturing from "@/assets/HomePage/Industries/manufacturing.webp";
import energy from "@/assets/HomePage/Industries/energy_utilities.webp";
import banking from "@/assets/HomePage/Industries/banking_financial_services.webp";
import healthcare from "@/assets/HomePage/Industries/healthcare_life_sciences.webp";
import retail from "@/assets/HomePage/Industries/retail_consumer.webp";
import government from "@/assets/HomePage/Industries/government_public_sector.webp";

// ---------------------------------------------------------------------------
// 5/6. What we agree for every KPI: five things, left to right, each shown
// with the running example (gross margin) so the agreement reads concretely.
// ---------------------------------------------------------------------------

const AGREE = [
    { Icon: Briefcase, title: "Business question", text: "What does the leader need to decide?", example: "Are we pricing profitably?" },
    { Icon: BarChart3, title: "KPI", text: "One agreed definition", example: "Gross margin, after rebates" },
    { Icon: UserRound, title: "Owner", text: "A named person", example: "Finance controller" },
    { Icon: Database, title: "Data source", text: "Where the figure comes from", example: "SAP billing and cost" },
    { Icon: FileText, title: "Report", text: "Where leaders see it", example: "Monthly performance dashboard" },
];

export function KpiAgreement() {
    const reduce = useReducedMotion();
    const reveal = (from, to, duration, delay) => ({
        initial: from,
        whileInView: to,
        viewport: { once: true, amount: 0.3 },
        transition: reduce ? { duration: 0 } : { duration, ease, delay },
    });
    return (
        <section className={`${section} bg-white`}>
            <div className="flex flex-col gap-10 sm:gap-12">
                <div className="flex flex-col items-center gap-3 text-center">
                    <Heading accent="for Every KPI" className="max-w-[640px]">What We Agree </Heading>
                    <Lead className="max-w-[767px]">Before anything is built, each measure gets a question, a definition, an owner, a source and a home. That is what stops three answers.</Lead>
                </div>
                <div className="flex flex-col gap-4">
                    <ExampleLabel>Example: gross margin, agreed once</ExampleLabel>
                    <ol className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-[1fr_auto_1fr_auto_1fr_auto_1fr_auto_1fr] lg:gap-2">
                        {AGREE.map(({ Icon, title, text, example }, i) => (
                            <li key={title} className="contents">
                                <motion.div
                                    {...reveal({ opacity: 0, y: 14 }, { opacity: 1, y: 0 }, 0.5, i * 0.08)}
                                    className="flex flex-col overflow-hidden rounded-ui-md border border-[#D3DAE2] bg-white"
                                >
                                    <div className="flex flex-1 flex-col gap-2 p-4">
                                        <span aria-hidden className="grid size-10 place-items-center rounded-[10px] bg-[#ECF2F9]">
                                            <Icon strokeWidth={1.75} className="size-5 text-[#1C5F85]" />
                                        </span>
                                        <h3 className="mt-1 text-base font-medium text-[#2E3033]">{title}</h3>
                                        <p className="text-sm leading-snug text-[#55595E]">{text}</p>
                                    </div>
                                    <p className="flex min-h-[64px] items-center border-t border-[#E2E7EC] bg-[#F8FAFC] px-4 py-3 text-sm font-medium leading-snug text-[#004174]">{example}</p>
                                </motion.div>
                                {i < AGREE.length - 1 && (
                                    <motion.span
                                        aria-hidden
                                        {...reveal({ opacity: 0, x: -6 }, { opacity: 1, x: 0 }, 0.4, 0.12 + i * 0.08)}
                                        className="hidden items-center justify-center text-[#0061AF] lg:flex"
                                    >
                                        <ArrowRight strokeWidth={1.75} className="size-5" />
                                    </motion.span>
                                )}
                            </li>
                        ))}
                    </ol>
                </div>
            </div>
        </section>
    );
}

// ---------------------------------------------------------------------------
// Delivery methodology (shared Lifecycle loop) and industry panels (shared
// Industries) take this page's content below.
// ---------------------------------------------------------------------------

export const ENGAGEMENT = {
    title: { text: "How an ", accent: "Engagement Runs" },
    lead: "Understand and Assess come first on a reporting project: the questions and the sources decide what gets built.",
    photo: engagementPhoto,
    photoAlt: "A finance lead reviewing figures on a laptop in an office",
    steps: [
        { name: "Understand", text: "Define the business questions and who owns each KPI." },
        { name: "Assess", text: "Review the data sources, their quality and how often they refresh." },
        { name: "Strategise", text: "Agree the model, the report set and the order to build them in." },
        { name: "Implement", text: "Build the model and dashboards, then test the figures against today's packs." },
        { name: "Optimise", text: "Tune performance and refresh, and retire the spreadsheets the reports replace." },
        { name: "Support", text: "Keep definitions current and add the questions leaders ask next." },
    ],
};

export const INDUSTRY_VIEWS = {
    title: { text: "The View Each Industry ", accent: "Asks For First" },
    lead: "The first dashboard we usually build, industry by industry.",
    items: [
        { name: "Manufacturing", photo: manufacturing, alt: "A worker on a factory floor", app: "Plant performance: output, scrap and margin per line, from SAP production and cost data." },
        { name: "Energy and utilities", photo: energy, alt: "Engineers checking solar panels with a tablet", app: "Asset availability and maintenance backlog across sites, in one view for operations." },
        { name: "Banking", photo: banking, alt: "A banking district at dusk", app: "Portfolio and branch performance with one definition of every ratio the board sees." },
        { name: "Healthcare", photo: healthcare, alt: "A clinician in a laboratory", app: "Bed occupancy, waiting times and supply use, refreshed through the day." },
        { name: "Retail", photo: retail, alt: "A retail store interior", app: "Store and category margin, stock cover and promotions, by region." },
        { name: "Government", photo: government, alt: "A government building", app: "Service request volumes and turnaround times per department, published to leaders weekly." },
    ],
};

export const RELATED = [
    { name: "Microsoft Azure", text: "The cloud platform for your data, models and integrations.", href: "/services/microsoft/azure" },
    { name: "Microsoft 365", text: "Sign-in, sharing and Teams, where the reports are read.", href: "/services/microsoft/microsoft-365" },
    { name: "Microsoft Dynamics 365", text: "Finance and operations data that feeds the model.", href: "/services/microsoft/dynamics-365" },
    { name: "Application Management", text: "Ongoing support for the reports and the systems behind them.", href: "/services/microsoft/application-management" },
];

export const FAQ = [
    { q: "Where does a Power BI project start?", a: "With the business questions. We define the questions, KPI ownership and data sources, then shape reporting for finance and operations." },
    { q: "Is this only about dashboards?", a: "No. Most of the value is in agreeing definitions and building one model; the dashboards are what leaders see on top of it." },
    { q: "Can reports use our SAP data?", a: "Yes. SAP is usually the main source for finance and operations figures, connected so margin and cost come from the system of record." },
    { q: "Who owns each KPI?", a: "A named person in the business, agreed during discovery. They approve the definition and any change to it." },
    { q: "How do people start using the reports?", a: "We set access by role, publish reports where teams already work, such as Microsoft Teams, and run short sessions for each group of users." },
    { q: "How do we begin?", a: "Book a consultation. We start with your reporting priorities and the packs leaders rely on today." },
];
