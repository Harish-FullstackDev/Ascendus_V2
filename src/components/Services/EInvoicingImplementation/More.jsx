import ownership from "@/assets/Services/SapAms/overview.webp";
import requirements from "@/assets/Services/EInvoicing/overview.webp";
import testing from "@/assets/Services/EInvoicingImplementation/testing.webp";
import data from "@/assets/Services/BigData/advantages.webp";
import users from "@/assets/Careers/collaborative-teams.webp";
import manufacturing from "@/assets/HomePage/Industries/manufacturing.webp";
import energy from "@/assets/HomePage/Industries/energy_utilities.webp";
import banking from "@/assets/HomePage/Industries/banking_financial_services.webp";
import healthcare from "@/assets/HomePage/Industries/healthcare_life_sciences.webp";
import construction from "@/assets/HomePage/Industries/engineering_construction.webp";
import government from "@/assets/HomePage/Industries/government_public_sector.webp";

// Content for the E-Invoicing Implementation page (playbook section 33).

export const BLOCKERS = [
    {
        blocker: "Unclear ownership",
        outcome: "Agreed RACI", icon: "users",
        title: "Owners agreed with client and providers",
        text: "Clear boundaries across your finance team, ERP and Microsoft engineers, and the accredited service provider before any configuration begins.",
        photo: ownership,
        alt: "A team around a meeting table, seen from above",
    },
    {
        blocker: "Incomplete requirements",
        outcome: "Confirmed scope", icon: "scope",
        title: "Scope confirmed in discovery",
        text: "Every invoice type, credit note and tax case is mapped to local rules at the start, so nothing surprises you mid-build.",
        photo: requirements,
        alt: "Two people reviewing invoices with a calculator",
    },
    {
        blocker: "Limited testing",
        outcome: "Verified cutover", icon: "prove",
        title: "Tested before cutover",
        text: "End-to-end sandbox runs confirm that invoices leave your ERP, pass validation by the service provider and clear the tax platform without manual fixes.",
        photo: testing,
        alt: "A person working on a laptop",
    },
    {
        blocker: "Data quality issues",
        outcome: "Clean master data", icon: "data",
        title: "Data reviewed and ready",
        text: "Missing tax registration numbers, VAT codes and customer addresses are fixed early, so submissions are not rejected on day one.",
        photo: data,
        alt: "Two colleagues reviewing charts on paper and a laptop",
    },
    {
        blocker: "Unprepared users",
        outcome: "Confident teams", icon: "training",
        title: "Users ready for go-live",
        text: "Finance and billing teams know how to handle exceptions, cancellations and daily reconciliation before switch-on.",
        photo: users,
        alt: "A team working together on laptops",
    },
];

// `logos`: shown at the foot of the card. `key`: the part Ascendus builds.
export const FLOW = [
    {
        stage: "Create",
        name: "Finance & ERP",
        text: "Invoices start in the billing tools you already use.",
        logos: [
            { name: "Dynamics 365", logo: "/logos/tech/microsoft.svg" },
            { name: "Power Automate", logo: "/logos/tech/power-automate.svg" },
            { name: "Power BI", logo: "/logos/tech/power-bi.svg" },
            { name: "SAP", logo: "/logos/tech/sap.svg", wide: true },
        ],
        status: "Invoice drafted",
    },
    { stage: "Prepare", name: "Ascendus integration layer", text: "Checks tax fields, applies local rules and runs on Microsoft Azure.", foot: { label: "Runs on Microsoft Azure", logo: "/logos/tech/azure.svg" }, status: "Schema validated", key: true },
    { stage: "Validate", name: "Accredited service provider", text: "Applies the digital signature, formats compliant XML and routes it securely.", foot: { label: "Signed and routed", icon: "shield" }, status: "Signed and transmitted" },
    { stage: "Clear", name: "Tax authority", text: "Clearance and QR code returned to the record in your ERP.", foot: { label: "ZATCA or FTA", icon: "check" }, status: "Cleared and archived" },
];

export const CHECKS = [
    "Alerts in Teams when an invoice needs attention",
    "Daily Power BI reconciliation against tax authority records",
    "XML archive linked to each ERP entry for audit",
];

export const KPIS = [
    { name: "Clearance rate", value: "99.8%", text: "Cleared on first submission" },
    { name: "Average clearance", value: "1.2 s", text: "ERP to provider and back" },
    { name: "Exceptions", value: "4", text: "Routed to billing" },
];

export const SECTORS = [
    { name: "Manufacturing", icon: "factory", text: "High-volume B2B tax invoices, export documents and batch credit notes.", tag: "B2B clearance" },
    { name: "Retail & POS", icon: "store", text: "Simplified B2C invoices with QR codes across branches, with offline resilience.", tag: "Branch reporting" },
    { name: "Construction", icon: "hardhat", text: "Milestone billing, retention adjustments and advance-payment tax invoices.", tag: "Project billing" },
    { name: "Financial Services", icon: "landmark", text: "Exempt and mixed-supply fee statements with strict data privacy controls.", tag: "Mixed supplies" },
];

export const HANDOVER = [
    { name: "Agreed RACI matrix", icon: "users", text: "Clear ownership across finance, ERP and service provider support." },
    { name: "Sandbox evidence pack", icon: "file", text: "Test logs covering every invoice and credit note scenario." },
    { name: "Finance exception guide", icon: "book", text: "Step-by-step actions for rejected invoices and corrections." },
    { name: "Hypercare runbook", icon: "lifebuoy", text: "Daily reconciliation checks and escalation contacts." },
];

export const STAGES = [
    { name: "Define", icon: "define", text: "Confirm legal entities, invoice volumes and system boundaries.", items: ["Discovery workshops", "Confirmed RACI and scope", "Entity and tax mapping"] },
    { name: "Design & Build", icon: "build", text: "Connect ERP and Microsoft tools to your accredited service provider.", items: ["Process design", "ERP and Azure integration", "Master data readiness"] },
    { name: "Prove", icon: "prove", text: "Test real invoice scenarios before live traffic is switched on.", items: ["End-to-end sandbox testing", "Exception handling drills", "Finance team readiness"] },
    { name: "Go Live", icon: "golive", text: "Controlled cutover, with close monitoring through the first cycles.", items: ["Cutover", "Live clearance checks", "Hypercare and handover"] },
];

// Checked against UAE Ministry of Finance and ZATCA announcements,
// December 2026. `passed`: the date is behind us.
export const DATES = [
    { date: "30 Oct 2026", scope: "UAE, revenue AED 50m or more", name: "Appoint a service provider", text: "Select and contract your accredited service provider.", passed: true },
    { date: "1 Jan 2027", scope: "UAE, revenue AED 50m or more", name: "Go live", text: "E-invoicing in use for every invoice in scope." },
    { date: "1 Feb 2027", ksa: true, scope: "Saudi Arabia, Wave 25", name: "Integrate with FATOORA", text: "Notified taxpayers with taxable revenue above SAR 187,500 integrate with ZATCA." },
    { date: "31 Mar 2027", scope: "UAE, revenue below AED 50m", name: "Appoint a service provider", text: "Provider selection for mid-market entities." },
    { date: "1 Jul 2027", scope: "UAE, revenue below AED 50m", name: "Go live", text: "Full cutover and live compliance reporting." },
];

export const RELATED = [
    { name: "Saudi Arabia E-Invoicing", text: "ZATCA Phase 2 integration with the FATOORA platform.", href: "/services/e-invoicing/saudi-arabia" },
    { name: "UAE E-Invoicing", text: "Readiness for the UAE e-invoicing mandate and its service providers.", href: "/services/e-invoicing/uae" },
    { name: "SAP E-Invoicing Integration", text: "Connect SAP billing to the tax platform.", href: "/services/e-invoicing/sap-integration" },
    { name: "E-Invoicing Support", text: "Keep e-invoicing running after go-live.", href: "/services/e-invoicing/support-maintenance" },
];

export const FAQ = [
    { q: "Do we have to replace our ERP to comply?", a: "No. Invoices keep starting in your current ERP or billing tools. We build the connection to your accredited service provider and the tax platform around them." },
    { q: "Who owns what during the project?", a: "A RACI agreed at the start sets out what your finance team, your ERP and Microsoft engineers, the service provider and Ascendus each own." },
    { q: "How do you test before go-live?", a: "We run real invoice scenarios end to end in the sandbox, including credit notes and rejections, and keep the logs as evidence." },
    { q: "What happens after go-live?", a: "A hypercare period with daily reconciliation checks, followed by a handover with the runbook, exception guide and escalation contacts." },
];

// Shared Industries panels (EnterpriseApplications): the invoice in each
// sector that most often needs extra work at implementation.
export const INDUSTRY_PANELS = {
    title: { text: "Every Industry Has an Invoice ", accent: "That Needs Extra Care" },
    lead: "These are the invoice types we see cause the most rework during implementation, sector by sector.",
    items: [
        { name: "Manufacturing", photo: manufacturing, alt: "A worker on a factory floor", app: "Export invoices and batch credit notes that must match customs and delivery records." },
        { name: "Energy", photo: energy, alt: "Solar panels being inspected", app: "Metered and estimated billing, with corrections issued as credit notes." },
        { name: "Banking", photo: banking, alt: "A close-up of banknotes", app: "Fee statements that mix exempt and taxable supplies on one document." },
        { name: "Healthcare", photo: healthcare, alt: "A clinician in a laboratory", app: "Invoices to insurers and government payers, each with its own references." },
        { name: "Construction", photo: construction, alt: "Cranes over a building site", app: "Progress billing, retention and advance-payment invoices on long projects." },
        { name: "Government", photo: government, alt: "A government building", app: "Invoices to public entities that need purchase order and contract references." },
    ],
};
