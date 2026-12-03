import manufacturing from "@/assets/HomePage/Industries/manufacturing.webp";
import retail from "@/assets/HomePage/Industries/retail_consumer.webp";
import banking from "@/assets/HomePage/Industries/banking_financial_services.webp";
import government from "@/assets/HomePage/Industries/government_public_sector.webp";
import logistics from "@/assets/HomePage/Industries/transportation_logistics.webp";
import healthcare from "@/assets/HomePage/Industries/healthcare_life_sciences.webp";

// Content for the AI & Intelligent Automation page (playbook section 58).
// One illustrative example runs down the page: supplier documents arriving
// by email and reaching SAP. Everything in it is labelled as an example.

// Verified against PwC Middle East's GCC CIO report, November 2026.
export const STATS = {
    rows: [
        { value: "93%", text: "of surveyed GCC technology leaders with visibility of AI budgets expect AI spending to increase." },
        { value: "21%", text: "say enterprise transformation is being scaled or fully embedded across business operations." },
        { value: "5%", text: "manage AI costs directly against validated business value." },
    ],
    source: { label: "PwC Middle East, GCC CIO report, November 2026", href: "https://www.pwc.com/m1/en/publications/gcc-cio-survey-2026.html" },
};

export const PROBLEMS = ["Pilots without scale paths", "Unclear ROI", "Fragmented data", "Legacy integration", "Governance concerns"];

export const CRITERIA = ["Business value", "Data readiness", "Integration effort", "Risk exposure"];
// Columns where a lower score is the better result.
export const INVERSE = [false, false, true, true];

export const USE_CASES = [
    { name: "Supplier document intake", scores: ["High", "High", "Medium", "Low"], chosen: true },
    { name: "Purchase request routing", scores: ["High", "Medium", "Medium", "Low"] },
    { name: "Customer email triage", scores: ["Medium", "Medium", "Low", "Medium"] },
    { name: "Contract clause review", scores: ["Medium", "Low", "Medium", "High"] },
    { name: "Demand forecasting", scores: ["High", "Low", "High", "Medium"] },
    { name: "Employee query assistant", scores: ["Low", "Medium", "Low", "Medium"] },
];

export const SOURCES = ["Supplier master", "Purchase order history", "Scanned documents"];

// `null` passes; a string names the gap.
export const READINESS = [
    { name: "Fields complete", checks: [null, null, null] },
    { name: "Formats consistent", checks: [null, "Dates differ by system", "Layouts vary by supplier"] },
    { name: "Access agreed", checks: [null, null, "Archive access not agreed"] },
    { name: "Owner named", checks: [null, null, "No owner"] },
    { name: "Quality checked", checks: ["Duplicate suppliers", null, "Low-resolution scans"] },
];

export const LAYERS = [
    {
        name: "Orchestrate",
        text: "Runs the workflow and the approvals around it.",
        items: [{ name: "Power Automate", logo: "/logos/tech/power-automate.svg" }, { name: "RPA platforms", icon: "bot" }],
    },
    {
        name: "Understand",
        text: "Reads documents and decides how sure it is.",
        items: [{ name: "Azure AI Services", logo: "/logos/tech/azure-ai-services.svg" }, { name: "Document intelligence", icon: "scan" }],
    },
    {
        name: "Integrate",
        text: "Puts the result where the business works.",
        items: [{ name: "SAP BTP", logo: "/logos/tech/sap.svg", wide: true, suffix: "BTP" }, { name: "Microsoft 365", logo: "/logos/tech/microsoft-365.svg" }],
    },
];

export const PHASES = [
    { name: "Discover", exit: "Use case, owner and measure agreed." },
    { name: "Prove", exit: "Sample documents read at an agreed accuracy." },
    { name: "Pilot", exit: "Review queue and audit log working with real users." },
    { name: "Scale", exit: "Support owner and monitoring in place.", target: true },
];

export const INDUSTRIES = {
    title: { text: "Where Each Industry ", accent: "Usually Starts" },
    lead: "The first use case is rarely the most ambitious one. It is the process with the most repetition and the cleanest data.",
    items: [
        { name: "Manufacturing", photo: manufacturing, alt: "A worker on a factory floor", app: "Reading supplier certificates and delivery notes, with anything unclear sent to quality for review." },
        { name: "Retail", photo: retail, alt: "A retail store interior", app: "Sorting customer emails by intent and drafting replies that an agent approves." },
        { name: "Banking", photo: banking, alt: "A close-up of banknotes", app: "Extracting data from onboarding documents, with every low-confidence field checked by a person." },
        { name: "Government", photo: government, alt: "A government building", app: "Routing citizen requests to the right department, with the decision kept with a named officer." },
        { name: "Logistics", photo: logistics, alt: "A container port with a truck", app: "Reading shipping documents and proofs of delivery so billing starts without re-keying." },
        { name: "Healthcare", photo: healthcare, alt: "A clinician in a laboratory", app: "Reading supplier invoices for medical stock, with exceptions sent to procurement." },
    ],
};

export const RELATED = [
    { name: "Business Process Optimisation", text: "Remove the friction before any of it is automated.", href: "/services/digital-transformation/business-process-optimisation" },
    { name: "Data & Analytics", text: "Get the data ready that AI and automation depend on.", href: "/services/digital-transformation/data-analytics" },
    { name: "Cybersecurity", text: "Protect the data, models and access around automation.", href: "/services/digital-transformation/cybersecurity" },
    { name: "Microsoft Azure", text: "The cloud platform the AI services run on.", href: "/services/microsoft/azure" },
];

export const FAQ = [
    { q: "Do we need a large data programme before we start?", a: "No. We start with one process and the data it already uses. The readiness check shows what needs fixing first, so investment follows results." },
    { q: "Can the data stay in Saudi Arabia?", a: "Where it must, we plan processing, models and logs for in-Kingdom cloud regions or your own infrastructure. This is agreed in discovery, before anything is built." },
    { q: "What happens when the software is unsure about a document?", a: "Any document or field below the agreed confidence level goes to a person in the review queue, with the uncertain fields marked, before anything reaches SAP." },
    { q: "Can automation work with older or custom systems?", a: "Yes. Where there is no modern interface, we combine RPA with governed connectors, and we say plainly where that is fragile." },
    { q: "Who looks after it once it is live?", a: "Your teams own the production workflow, with runbooks, monitoring and a clear escalation path agreed before go-live." },
];
