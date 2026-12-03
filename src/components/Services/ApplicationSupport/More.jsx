import manufacturing from "@/assets/HomePage/Industries/manufacturing.webp";
import retail from "@/assets/HomePage/Industries/retail_consumer.webp";
import banking from "@/assets/HomePage/Industries/banking_financial_services.webp";
import government from "@/assets/HomePage/Industries/government_public_sector.webp";
import logistics from "@/assets/HomePage/Industries/transportation_logistics.webp";
import healthcare from "@/assets/HomePage/Industries/healthcare_life_sciences.webp";

// Content for the Application Support Services page (playbook section 62).
// One illustrative example runs down the page: a purchase order that will
// not release, three days before month-end. Everything in it is labelled
// as an example.

export const TEAMS = ["User", "IT helpdesk", "Functional team", "Technical team", "Vendor"];

// Each message runs from one team (`from`) to another (`to`), by index into
// TEAMS. `tag` names what went wrong at that step; `at` marks a tag with no
// message, hanging off that team's line.
export const DAYS = [
    {
        name: "Day 1",
        rows: [
            { from: 0, to: 1, text: "Cannot release purchase order" },
            { from: 1, to: 2, text: "Looks like a configuration issue" },
        ],
    },
    {
        name: "Day 2",
        rows: [
            { from: 2, to: 3, text: "Not configuration, please check", tag: "Unclear escalation" },
            { from: 3, to: 1, text: "Not enough detail, ask the user" },
            { from: 1, to: 0, text: "Please send a screenshot" },
        ],
    },
    {
        name: "Day 3",
        rows: [
            { from: 3, to: 4, text: "Could this be a patch issue?", tag: "Incident with no owner" },
            { at: 4, tag: "No reply. Month-end closes tomorrow", strong: true },
        ],
    },
];

// `tier`: full, functional or monitor. `key` marks the application the
// purchase order example runs through.
export const TIERS = {
    full: { label: "Full support", tone: "bg-[#E8F1FA] text-[#0061AF]" },
    functional: { label: "Functional only", tone: "bg-[#EEF0F3] text-[#55595E]" },
    monitor: { label: "Monitor", tone: "border border-[#D5DBE2] bg-white text-[#55595E]" },
};

export const AREAS = [
    { name: "Finance", apps: [{ name: "SAP S/4HANA Finance", tier: "full", owner: "Finance Director" }, { name: "Treasury tool", tier: "monitor", owner: "Treasury Manager" }] },
    {
        name: "Procurement",
        apps: [
            { name: "SAP S/4HANA Procurement", tier: "full", owner: "Head of Procurement", key: "Where the purchase order is released" },
            { name: "Supplier portal", tier: "functional", owner: "Procurement Analyst" },
        ],
    },
    { name: "Sales", apps: [{ name: "CRM", tier: "functional", owner: "Sales Operations" }, { name: "Quotation tool", tier: "monitor", owner: "Sales Operations" }] },
    { name: "HR", apps: [{ name: "HR system", tier: "functional", owner: "HR Manager" }, { name: "Timesheet app", tier: "monitor", owner: "HR Operations" }] },
    { name: "Operations", apps: [{ name: "Warehouse system", tier: "full", owner: "Warehouse Manager" }, { name: "Maintenance log", tier: "monitor", owner: "Operations Lead" }] },
];

// Twelve weeks of one recurring incident. The fix lands in week 8.
export const RECURRENCE = {
    weeks: 12,
    fixWeek: 8,
    incident: "Same incident, every week: purchase order will not release",
    fix: "Root cause fixed: approval rule corrected in the system",
    after: "No recurrence",
    milestones: [
        { week: 2, name: "Logged as a problem" },
        { week: 5, name: "Cause analysed" },
        { week: 8, name: "Fix released" },
    ],
};

// Rows: impact, high to low. Columns: urgency, low to high.
export const LEVELS = ["Low", "Medium", "High"];
export const MATRIX = [
    ["P3", "P2", "P1"],
    ["P4", "P3", "P2"],
    ["P4", "P4", "P3"],
];
export const MATRIX_EXAMPLE = "Purchase order cannot be released, month-end tomorrow";

// One knowledge article. `side`: where its callout sits on wide screens.
export const ARTICLE = {
    title: "Purchase order will not release",
    fields: [
        { name: "Symptom", value: "The order stays in “Awaiting release” after the buyer approves it.", callout: "What the user sees", side: "left" },
        { name: "Cause", value: "The release rule still points to a cost centre that was closed last quarter.", callout: "Why it happens", side: "right" },
        { name: "Fix", value: "Point the rule to the active cost centre, then release the order again.", callout: "Steps to resolve it", side: "left" },
        { name: "Owner", value: "Procurement Analyst, with the SAP functional team", callout: "Who keeps it current", side: "right" },
        { name: "Last reviewed", value: "September 2026", callout: "Reviewed every quarter", side: "left", flag: "Outdated articles are flagged here" },
    ],
};

export const PLATFORM_GROUPS = [
    {
        name: "Core business applications",
        items: [
            { name: "SAP S/4HANA", logo: "/logos/tech/sap.svg", w: 46, h: 22, suffix: "S/4HANA" },
            { name: "SAP ECC", logo: "/logos/tech/sap.svg", w: 46, h: 22, suffix: "ECC" },
        ],
    },
    {
        name: "Collaboration and knowledge",
        items: [
            { name: "Microsoft 365", logo: "/logos/tech/microsoft-365.svg", w: 22, h: 22 },
            { name: "SharePoint", logo: "/logos/tech/sharepoint.svg", w: 22, h: 22 },
        ],
    },
    { name: "Service management", items: [{ name: "Service desk tooling" }] },
];

export const INDUSTRIES = {
    title: { text: "The Application Each Industry ", accent: "Cannot Let Stop" },
    lead: "Every sector has one application that work stops without. Support is planned around it first.",
    labels: { before: "When it fails", after: "With support" },
    items: [
        { name: "Manufacturing", photo: manufacturing, alt: "A worker on a factory floor", legacy: "Production orders stop when the planning system cannot release them", now: "A named owner, a priority set by impact and a fix recorded for next time" },
        { name: "Retail", photo: retail, alt: "A retail store interior", legacy: "Store replenishment stalls when the order interface fails overnight", now: "Interface monitoring with an agreed response before stores open" },
        { name: "Banking", photo: banking, alt: "A close-up of banknotes", legacy: "Month-end reconciliation waits on a defect nobody owns", now: "Recurring defects analysed as problems and fixed at the cause" },
        { name: "Government", photo: government, alt: "A government building", legacy: "Citizen requests queue while a portal error is passed between teams", now: "One escalation path from service desk to vendor" },
        { name: "Logistics", photo: logistics, alt: "A container port with a truck", legacy: "Shipments are held when the warehouse system cannot print labels", now: "Warehouse system in full support, with releases planned around peak days" },
        { name: "Healthcare", photo: healthcare, alt: "A clinician in a laboratory", legacy: "Stock orders for wards are delayed by an approval error", now: "A knowledge article the service desk uses to resolve it the same day" },
    ],
};

export const RELATED = [
    { name: "Infrastructure Management", text: "Keep the servers, networks and cloud under the applications healthy.", href: "/services/digital-transformation/infrastructure-management" },
    { name: "Cybersecurity", text: "Protect access to the applications your teams depend on.", href: "/services/digital-transformation/cybersecurity" },
    { name: "Business Process Optimisation", text: "Fix the process when the same tickets keep coming back.", href: "/services/digital-transformation/business-process-optimisation" },
    { name: "Enterprise Technology Advisory", text: "Plan which applications to keep, replace or retire.", href: "/services/digital-transformation/technology-advisory" },
];

export const FAQ = [
    { q: "Can you support applications another team built?", a: "Yes, where we can review them first. We look at the code, the documentation and the people who know it, then agree what we support and at what level." },
    { q: "How do you decide what counts as a top priority?", a: "Priority comes from business impact and urgency, using a matrix agreed with you, so an order that blocks month-end comes before a request that is only loud." },
    { q: "Do you support custom applications as well as packaged ones?", a: "Yes. Alongside SAP and Microsoft platforms, we support internal applications once a technical handover review is complete." },
    { q: "How do we hand over from our current support provider?", a: "We plan a transition that covers open tickets, access, runbooks and a period of shadow support before we take full ownership." },
    { q: "What happens in the monthly service review?", a: "We go through service levels, recurring incidents, root-cause fixes delivered and the enhancement backlog, and plan around events such as month-end and upgrades." },
];
