import connection from "@/assets/Services/CyberSecurity/overview.webp";
import rejections from "@/assets/Services/EInvoicing/overview.webp";
import ownership from "@/assets/Careers/collaborative-teams.webp";
import manufacturing from "@/assets/HomePage/Industries/manufacturing.webp";
import retail from "@/assets/HomePage/Industries/retail_consumer.webp";
import banking from "@/assets/HomePage/Industries/banking_financial_services.webp";
import healthcare from "@/assets/HomePage/Industries/healthcare_life_sciences.webp";
import construction from "@/assets/HomePage/Industries/engineering_construction.webp";
import logistics from "@/assets/HomePage/Industries/transportation_logistics.webp";

// Content for the E-Invoicing Support & Maintenance page (playbook
// section 34). Ticket data on the page is labelled as an example.

export const BREAKS = [
    {
        group: "Connection and visibility",
        title: "Silent breaks go unnoticed overnight",
        summary: "When nobody watches the connection, failures surface as customer calls.",
        items: [
            { name: "Integration failures", text: "A broken connection between your billing system and provider goes unnoticed overnight." },
            { name: "Monitoring gaps", text: "Nobody watches the invoice queue until a customer calls asking where their invoice is." },
        ],
        photo: connection,
        alt: "Hands typing on a laptop keyboard",
    },
    {
        group: "Data and rejections",
        title: "Small data changes block clean invoices",
        summary: "One missing field is enough to stop an invoice at the provider.",
        items: [
            { name: "Rejected invoices", text: "Rejections pile up in a queue with no clear explanation for finance teams." },
            { name: "Master data changes", text: "One new customer record or missing tax field breaks an otherwise clean process." },
        ],
        photo: rejections,
        alt: "Two people reviewing invoices with a calculator",
    },
    {
        group: "Ownership and moving targets",
        title: "Rules evolve while teams pass the baton",
        summary: "When rules change and ownership is unclear, issues bounce between teams.",
        items: [
            { name: "Unclear escalation", text: "Nobody knows whether finance, IT or the provider takes the next step." },
            { name: "Moving specifications", text: "Tax authority rules and provider software releases keep changing throughout the year." },
        ],
        photo: ownership,
        alt: "A team working together on laptops",
    },
];

export const CHAIN = [
    {
        status: "Invoice created",
        logos: [{ src: "/logos/tech/microsoft.svg", w: 14 }, { src: "/logos/tech/sap.svg", w: 26 }],
        chip: "Dynamics 365 / SAP",
        name: "Billing & ERP",
        text: "Finance posts an invoice or credit note with customer tax details.",
        foot: "Source system",
    },
    {
        status: "Validated and routed",
        logos: [{ src: "/logos/tech/azure.svg", w: 14 }],
        chip: "Microsoft Azure",
        name: "Integration layer",
        text: "Azure Integration and API Management format, sign and queue every message safely.",
        foot: "Monitored by Ascendus",
    },
    {
        status: "Cleared by authority",
        logos: [{ src: "/logos/tech/entra-id.svg", w: 14 }],
        chip: "Entra & provider",
        name: "Clearance & rules",
        text: "Encrypted certificates stay current as invoices clear ZATCA or UAE tax checks.",
        foot: "Provider and authority",
    },
    {
        status: "Monitored and reported",
        logos: [{ src: "/logos/tech/power-bi.svg", w: 14 }, { src: "/logos/tech/teams.svg", w: 14 }],
        chip: "Power BI & Teams",
        name: "Alerts & insights",
        text: "Teams alerts route exceptions while Power BI tracks root causes over time.",
        foot: "Live visibility",
    },
];

// Board: share of the day's invoices in each status (illustrative).
export const STATUSES = [
    { name: "Submitted", share: 62, tone: "bg-[#0061AF]" },
    { name: "Accepted", share: 100, tone: "bg-[#00794C]" },
    { name: "Awaiting response", share: 34, tone: "bg-[#5BA3D9]" },
    { name: "Rejected", share: 18, tone: "bg-[#C2410C]", alert: true },
    { name: "Retrying", share: 16, tone: "bg-[#004174]" },
];

// `owners`: client, ascendus, provider. `active`: work under way.
export const TICKETS = [
    { id: "EIN-0412", summary: "Buyer VAT number missing", cause: "Data", owners: ["client"], status: "Awaiting fix" },
    { id: "EIN-0413", summary: "Tax category not mapped on line 3", cause: "Configuration", owners: ["ascendus"], status: "In progress", active: true },
    { id: "EIN-0414", summary: "No response from provider endpoint", cause: "Interface", owners: ["client", "ascendus"], status: "Investigating" },
    { id: "EIN-0415", summary: "Rejected after provider rule update", cause: "Provider or authority", owners: ["provider"], status: "Waiting on provider" },
    { id: "EIN-0416", summary: "Credit note issued as an invoice", cause: "User action", owners: ["client"], status: "Awaiting reissue" },
    { id: "EIN-0417", summary: "Credential due for renewal", cause: "Interface", owners: ["client"], status: "Scheduled" },
];

export const STEPS = [
    { name: "Detect", icon: "detect", text: "Monitoring flags the failure before a customer does.", label: "EIN-0412", example: "Rejection response received and sent to the support queue." },
    { name: "Classify", icon: "classify", text: "Each ticket gets a cause and a business impact.", label: "Data, medium impact", example: "Customer invoices blocked due to missing tax ID." },
    { name: "Route", icon: "route", text: "It goes to the owner of the cause, not the nearest person.", label: "Direct owner", example: "Data goes to client finance. Interface goes to IT and Ascendus." },
    { name: "Fix & resubmit", icon: "fix", text: "Correct it, resend it and confirm it was accepted.", label: "Cleared", example: "VAT number updated, invoice resent and matched in ERP." },
    { name: "Prevent", icon: "prevent", text: "Repeat causes become permanent fixes.", label: "Root fix", example: "Buyer VAT field made mandatory at customer entry.", key: true },
];

// Rows: impact. Columns: urgency. `ref`: the example it marks.
export const URGENCY = ["Can wait", "Within the day", "Right now"];
export const PRIORITY_ROWS = [
    { name: "All invoices", cells: [{ p: "P2" }, { p: "P1" }, { p: "P1", ref: "A" }] },
    { name: "Some customers", cells: [{ p: "P3" }, { p: "P2", ref: "D" }, { p: "P2", ref: "B" }] },
    { name: "One invoice", cells: [{ p: "P4", ref: "E" }, { p: "P3", ref: "C" }, { p: "P3" }] },
];
export const PRIORITY_KEY = [
    { p: "P1", text: "all hands until restored." },
    { p: "P2", text: "owner and plan the same day." },
    { p: "P3", text: "fixed in the normal queue." },
    { p: "P4", text: "scheduled as a change." },
];
export const EXAMPLES = [
    { ref: "A", text: "Provider connection down for all invoices (P1, level 4)" },
    { ref: "B", text: "Month-end close blocked for one entity (P2, level 3)" },
    { ref: "C", text: "One customer missing VAT number (P3, level 2)" },
    { ref: "D", text: "Credit notes not linking to originals (P2, level 3)" },
    { ref: "E", text: "Report layout change (P4, level 2)" },
];
export const LEVELS = [
    { level: 1, name: "Billing and finance team", text: "Spot the problem and raise the ticket.", owner: "Client" },
    { level: 2, name: "E-invoicing support", text: "Classify, fix and resubmit.", owner: "Ascendus" },
    { level: 3, name: "Integration specialists", text: "Trace interfaces and deeper causes.", owner: "Ascendus" },
    { level: 4, name: "Provider or authority", text: "Platform issues outside your control, tracked until resolved.", owner: "External", external: true },
];

// Who leads in each stage of the handover. `tone`: lead, active, light.
export const HANDOVER = [
    {
        name: "Prepare",
        icon: "prepare",
        roles: [{ name: "Project team leads", tone: "lead" }, { name: "Support team onboarding", tone: "light" }],
        items: ["Runbooks and contacts written", "Monitoring and ticketing set up", "Support scope and owners agreed"],
    },
    {
        name: "Shadow",
        icon: "shadow",
        roles: [{ name: "Project team leads", tone: "lead" }, { name: "Support team joins triage", tone: "active" }],
        items: ["Support joins hypercare triage", "Reads every live ticket", "Gaps in runbooks fixed"],
    },
    {
        name: "Co-run",
        icon: "corun",
        roles: [{ name: "Project team on call", tone: "active" }, { name: "Support team leads", tone: "lead" }],
        items: ["Support team leads triage", "Project team stays on call", "First service review held"],
    },
    {
        name: "Take over",
        icon: "takeover",
        roles: [{ name: "Project team steps back", tone: "light" }, { name: "Support team owns queue", tone: "lead" }],
        items: ["Support owns daily queue", "Project team steps back", "Handover signed off"],
    },
];

export const RELATED = [
    { name: "E-Invoicing Implementation", text: "Get to a controlled go-live first.", href: "/services/e-invoicing/implementation" },
    { name: "Saudi Arabia ZATCA & UAE E-Invoicing", text: "Readiness and ERP integration for regional frameworks.", href: "/services/e-invoicing/saudi-arabia" },
    { name: "SAP E-Invoicing Integration", text: "Connect SAP billing to the tax platform.", href: "/services/e-invoicing/sap-integration" },
    { name: "ERP E-Invoicing Integration", text: "Connect other ERP and billing systems to your provider.", href: "/services/e-invoicing/erp-integration" },
];

// Shared Industries panels (EnterpriseApplications): what support most
// often watches for in each sector.
export const INDUSTRY_PANELS = {
    title: { text: "What Support Watches For ", accent: "in Each Industry" },
    lead: "Every sector has its own busy days and its own invoices that break first. Support is planned around them.",
    items: [
        { name: "Manufacturing", photo: manufacturing, alt: "A worker on a factory floor", app: "Batch credit notes and export invoices rejected after a master-data change." },
        { name: "Retail", photo: retail, alt: "A retail store interior", app: "Branch invoice volumes peaking on weekends and at the end of each promotion." },
        { name: "Banking", photo: banking, alt: "A close-up of banknotes", app: "Fee statements with mixed tax treatment rejected after a rule update." },
        { name: "Healthcare", photo: healthcare, alt: "A clinician in a laboratory", app: "Invoices to insurers held for missing references at month-end." },
        { name: "Construction", photo: construction, alt: "Cranes over a building site", app: "Progress and retention invoices that must link back to the original contract." },
        { name: "Logistics", photo: logistics, alt: "A container port with a truck", app: "High daily volumes where one provider outage blocks billing for every shipment." },
    ],
};

export const FAQ = [
    { q: "What does support include?", a: "Monitoring, triage, fixes and change coordination for the integration responsibilities we agree. The scope is written down before go-live." },
    { q: "Do you support systems you did not implement?", a: "Yes, after a short review of the integration, its documentation and its monitoring. We then agree what we own and what stays with your team." },
    { q: "Who fixes a problem on the provider's side?", a: "The provider does. We raise it with them, give them the evidence, track it until it is resolved and keep your finance team updated." },
    { q: "How do you handle rule changes?", a: "We follow tax authority and provider announcements, assess the impact on your setup and plan the change through testing before it goes live." },
    { q: "What do you need from us?", a: "A named owner in finance and IT, access to the monitoring and ticketing tools, and time for a regular service review." },
];
