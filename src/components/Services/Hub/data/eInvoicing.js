// E-Invoicing & Tax Technology overview (/services/e-invoicing/). Copy follows
// the Ascendus content playbook (sections 2 and 27-34) and the website
// blueprint. Two controls apply throughout:
// - Ascendus is never described as a UAE Accredited Service Provider (ASP); it
//   supports readiness, ERP integration and coordination with an accredited ASP.
// - Regulatory dates carry their source, and each business is told to check
//   its own notification and the latest official guidance.

import heroImg from "@/assets/Services/EInvoicing/hero-bg.webp";
import approachImg from "@/assets/Services/EInvoicing/overview.webp";

export const CTA = "Request an E-Invoicing Readiness Discussion";

export const hub = {
    crumb: "E-Invoicing",
    hero: {
        image: heroImg,
        position: "object-[50%_45%]",
        title: "Turn e-invoicing requirements into ",
        accent: "a connected finance process",
        intro:
            "E-invoicing is not simply a change to invoice format. It affects ERP, master data, tax processes, customer and supplier workflows, integration, exceptions and finance operations.",
        primary: { label: CTA, href: "/contact/" },
        secondary: { label: "See the seven e-invoicing services", href: "#services" },
    },

    challenges: {
        title: { text: "Where e-invoicing readiness ", accent: "usually breaks down" },
        lead:
            "Most organisations we speak with know a mandate is coming. What is less clear is how far it reaches into their systems, data and daily finance work.",
        items: [
            { icon: "help", title: "Unclear readiness", text: "No single view of which entities, invoice types and systems are in scope, or what is still missing." },
            { icon: "unlink", title: "Disconnected billing and ERP", text: "Invoices created in several billing tools and ERP instances, each with its own fields and rules." },
            { icon: "pencil", title: "Manual corrections", text: "Finance teams fixing invoices by hand after they leave the system, with little record of why." },
            { icon: "database", title: "Incomplete master data", text: "Customer tax numbers, addresses and product codes that are missing or inconsistent across systems." },
            { icon: "scale", title: "Uncertain regulatory scope", text: "Timelines, phases and technical specifications that change, and notifications that each business must verify." },
            { icon: "alert", title: "Rejections with no owner", text: "Invoices rejected by the platform or the buyer, with no agreed queue or escalation for fixing them." },
        ],
    },

    approach: {
        title: { text: "How Ascendus approaches ", accent: "e-invoicing" },
        story: [
            "We assess the invoicing landscape, identify system and process dependencies, plan integration and coordinate implementation with the relevant solution providers.",
            "The work starts from how invoices are created, approved, sent and recorded today, so the changes land in finance operations and not only in the interface.",
        ],
        capabilities: [
            "Readiness assessment",
            "SAP and ERP integration",
            "Invoice workflow automation",
            "Testing coordination",
            "Exception handling",
            "Support and change planning",
        ],
        image: approachImg,
        alt: "Two people checking a printed invoice against a calculator at a desk",
    },

    infographic: {
        type: "timeline",
        title: { text: "E-invoicing deadlines ", accent: "in Saudi Arabia and the UAE" },
        lead: "The dates published so far, on one calendar. Most programmes need several months between readiness and go-live, so the preparation dates matter as much as the final ones.",
        start: "2026-10-01",
        end: "2027-07-31",
        lanes: [
            {
                name: "Saudi Arabia",
                authority: "ZATCA, Wave 25",
                events: [
                    { date: "2027-02-01", kind: "golive", label: "Notified taxpayers integrate with FATOORA, at the latest" },
                ],
            },
            {
                name: "UAE",
                authority: "Ministry of Finance",
                events: [
                    { date: "2026-10-31", kind: "prep", label: "Revenue AED 50m or more: appoint an ASP" },
                    { date: "2027-01-01", kind: "golive", label: "Revenue AED 50m or more: implement" },
                    { date: "2027-03-31", kind: "prep", label: "Revenue below AED 50m: appoint an ASP" },
                    { date: "2027-07-01", kind: "golive", label: "Revenue below AED 50m: implement" },
                ],
            },
        ],
        sources: "ZATCA Wave 25 announcement, July 2026; UAE Ministry of Finance guidelines, October 2026",
        caption:
            "Each business must verify its own notification, wave and deadline against the latest official guidance. In the UAE, Ascendus supports readiness, ERP integration and implementation coordination with an appropriately accredited ASP.",
    },

    offerings: {
        title: { text: "Seven e-invoicing services, ", accent: "from readiness to support" },
        lead:
            "Start with the country requirement, the system that creates your invoices, or the stage your programme has reached. Every service is listed below, grouped by where you start.",
        items: [
            {
                name: "Saudi Arabia – ZATCA E-Invoicing",
                href: "/services/e-invoicing/saudi-arabia/",
                summary:
                    "Saudi Arabia's framework requires in-scope taxpayers to use compliant electronic invoicing solutions. Phase 2 adds FATOORA integration and additional technical requirements.",
                problems: ["Disconnected invoice systems", "Inconsistent VAT and master data", "Incomplete required fields", "Insufficient testing"],
                capabilities: ["ZATCA readiness", "ERP and SAP integration", "Data review", "Workflow mapping", "Testing coordination", "FATOORA integration planning"],
            },
            {
                name: "UAE E-Invoicing",
                href: "/services/e-invoicing/uae/",
                summary:
                    "The UAE is rolling out e-invoicing in phases. Businesses need to understand applicability, timelines, data requirements, ERP integration and the role of an Accredited Service Provider.",
                problems: ["Unclear applicability", "Multiple billing systems", "Customer and supplier data gaps", "Uncertainty about ASP selection"],
                capabilities: ["Readiness workshops", "ERP and SAP integration", "Invoice data mapping", "ASP coordination", "Testing and cutover planning"],
            },
            {
                name: "SAP E-Invoicing Integration",
                href: "/services/e-invoicing/sap-integration/",
                summary:
                    "For SAP users, readiness depends on billing, tax determination, master data, output management and external integration working together.",
                problems: ["Incomplete billing data", "Output changes", "Unsupported interfaces", "Unclear error handling"],
                capabilities: ["SAP landscape assessment", "Billing and tax data", "Interface planning", "Testing", "Exception handling", "Monitoring and support"],
            },
            {
                name: "ERP E-Invoicing Integration",
                href: "/services/e-invoicing/erp-integration/",
                summary:
                    "E-invoicing must work with the systems that create, approve, send and record invoices, across entities, invoice types and data sources.",
                problems: ["Several ERP instances", "Disconnected billing tools", "Manual re-keying", "Poor rejection visibility"],
                capabilities: ["ERP assessment", "Data mapping", "Interface planning", "Workflow integration", "Error handling", "Reconciliation"],
            },
            {
                name: "Invoice Automation",
                href: "/services/e-invoicing/invoice-automation/",
                summary:
                    "Manual invoice preparation, validation and reconciliation consume finance capacity and create avoidable delays.",
                problems: ["Manual data entry", "Repeated validation", "Slow approvals", "Limited status visibility"],
                capabilities: ["Workflow assessment", "Validation", "Approval routing", "ERP integration", "Exception queues", "Status tracking"],
            },
            {
                name: "E-Invoicing Implementation",
                href: "/services/e-invoicing/implementation/",
                summary:
                    "Implementation connects regulatory interpretation, process, data, technology and operational ownership, with responsibilities agreed among the client and providers.",
                problems: ["Unclear ownership", "Incomplete requirements", "Data quality issues", "Unprepared users"],
                capabilities: ["Discovery and scope", "Process design", "Integration", "Data readiness", "User readiness", "Cutover and hypercare"],
            },
            {
                name: "E-Invoicing Support",
                href: "/services/e-invoicing/support-maintenance/",
                summary:
                    "E-invoicing operations need ongoing attention as processes, interfaces and specifications evolve after go-live.",
                problems: ["Rejected invoices", "Integration failures", "Master-data changes", "Unclear escalation"],
                capabilities: ["Integration support", "Incident triage", "Interface analysis", "Data and configuration support", "Change coordination", "Service reviews"],
            },
        ],
    },

    flow: {
        title: { text: "Where e-invoicing touches ", accent: "your invoice lifecycle" },
        lead:
            "A compliant invoice depends on every step before and after it is issued. Select a stage to see what has to be right there and what tends to go wrong.",
        caption:
            "Illustrative lifecycle. The exact steps differ between Saudi Arabia and the UAE, between invoice types, and with the platform or provider involved.",
        stages: [
            {
                icon: "database",
                name: "Master and tax data",
                text: "Customer, supplier, product and tax records that every invoice draws on.",
                checks: ["Valid tax registration numbers", "Complete buyer and seller addresses", "Consistent tax codes per product"],
                exceptions: ["Records copied between entities", "Free-text fields used for tax data"],
                owner: "Finance master data and tax",
            },
            {
                icon: "file",
                name: "Billing in ERP",
                text: "The sales, billing or project system where the invoice is first created.",
                checks: ["Every required field populated", "Correct invoice type and currency", "Credit and debit notes linked to originals"],
                exceptions: ["Invoices raised outside ERP", "Custom billing logic per entity"],
                owner: "Finance operations and ERP team",
            },
            {
                icon: "code",
                name: "Generation and validation",
                text: "The invoice is produced in the required structured format and checked before it leaves.",
                checks: ["Structured format and mandatory elements", "Validation rules applied before sending", "Clear record of what was sent"],
                exceptions: ["Validation done only by the platform", "Errors returned without a readable reason"],
                owner: "ERP and integration team",
            },
            {
                icon: "send",
                name: "Clearance or reporting",
                text: "Submission to the tax authority's platform or through an accredited provider, depending on the country.",
                checks: ["Connection and credentials maintained", "Responses captured against each invoice", "Retries handled without duplicates"],
                exceptions: ["Interfaces with no monitoring", "Rejections left in a mailbox"],
                owner: "Integration team and the platform or provider",
            },
            {
                icon: "users",
                name: "Delivery to the buyer",
                text: "The buyer receives the invoice in the form the framework and the relationship require.",
                checks: ["Buyer details match their registration", "Delivery channel agreed per customer"],
                exceptions: ["Customers still expecting paper or email", "Disputes raised on old invoice numbers"],
                owner: "Accounts receivable and customer service",
            },
            {
                icon: "archive",
                name: "Reconciliation and archive",
                text: "Submitted invoices are matched back to the ledger and kept for the required period.",
                checks: ["Submitted and posted invoices reconcile", "Retention rules applied", "Audit trail for corrections"],
                exceptions: ["Manual reconciliation at month end", "Corrections made without credit notes"],
                owner: "Finance controlling and tax",
            },
        ],
    },

    outcomes: {
        title: { text: "What changes for ", accent: "finance and tax teams" },
        lead: "These are the results the work is designed around. What is achievable depends on your landscape, data and timeline, and is agreed during discovery.",
        rows: [
            { area: "Readiness", before: "Scope and gaps are unclear until close to the deadline.", after: "A documented view of entities, invoice types, systems and gaps, with an agreed plan." },
            { area: "Invoice data", before: "Required fields are completed by hand or missing.", after: "Required data comes from governed master data and billing configuration." },
            { area: "Integration", before: "Each billing tool connects, or does not, in its own way.", after: "Defined interfaces between ERP, billing and the platform or provider." },
            { area: "Exceptions", before: "Rejections are found late and fixed informally.", after: "Exceptions land in a queue with an owner, a reason and an escalation route." },
            { area: "Operations after go-live", before: "Nobody owns the process once the project closes.", after: "Monitoring, support and change processes are documented and assigned." },
        ],
    },

    technologies: {
        title: { text: "Platforms and standards ", accent: "these engagements involve" },
        lead: "E-invoicing sits between your finance systems and the tax framework. These are the platforms and standards the work typically touches.",
        groups: [
            { icon: "server", name: "ERP and billing systems", text: "Where invoices are created and recorded.", items: ["SAP S/4HANA", "SAP ECC", "Oracle ERP", "Microsoft Dynamics 365", "Industry billing systems"] },
            { icon: "landmark", name: "Tax frameworks", text: "The requirements the invoice must meet.", items: ["ZATCA e-invoicing (FATOORA)", "UAE e-invoicing", "VAT rules per jurisdiction"] },
            { icon: "code", name: "Formats and validation", text: "How the invoice is structured and checked.", items: ["Structured XML (UBL)", "QR codes on simplified invoices", "Validation rule sets", "Digital signatures"] },
            { icon: "network", name: "Integration", text: "How systems and providers connect.", items: ["SAP Integration Suite", "REST APIs", "Middleware", "Accredited service providers"] },
        ],
        footnote: "Platform names describe systems we work with. They do not imply a partnership, accreditation or certification.",
    },

    industries: {
        title: { text: "E-invoicing ", accent: "across industries" },
        lead: "Every sector issues invoices, but volumes, invoice types and the systems behind them differ. These are the patterns we plan for.",
        items: [
            { icon: "factory", name: "Manufacturing", text: "High volumes from ERP billing, credit notes for returns, and several legal entities." },
            { icon: "store", name: "Retail and distribution", text: "Simplified invoices at the point of sale alongside business invoices to trade customers." },
            { icon: "hardhat", name: "Engineering and construction", text: "Progress and milestone billing, retentions and project-based invoicing." },
            { icon: "truck", name: "Transportation and logistics", text: "Invoices from operational systems, with frequent adjustments and multiple currencies." },
            { icon: "heart", name: "Healthcare", text: "Invoices to insurers, government payers and patients from separate systems." },
            { icon: "zap", name: "Energy and utilities", text: "Recurring billing at scale from industry billing platforms outside the ERP." },
        ],
    },

    methodology: {
        title: { text: "How an e-invoicing ", accent: "engagement runs" },
        lead: "The same structure we use across Ascendus work, applied to the invoice lifecycle. Each stage ends with something you can review and sign off.",
        steps: [
            { name: "Discovery", text: "Confirm entities, invoice types, systems and your own notification or phase.", output: "Scope and stakeholder map" },
            { name: "Assessment", text: "Review data, billing configuration, interfaces and current exception handling.", output: "Gap assessment" },
            { name: "Solution design", text: "Define data, workflow and integration changes with the platform or provider.", output: "Design and responsibility matrix" },
            { name: "Implementation", text: "Build, configure and test against agreed scenarios and acceptance criteria.", output: "Tested integration" },
            { name: "Transition", text: "Cut over in a planned window, with users prepared and hypercare in place.", output: "Cutover plan and hypercare" },
            { name: "Support", text: "Monitor, triage rejections and coordinate changes as specifications evolve.", output: "Support and change process" },
        ],
    },

    related: {
        title: { text: "Related services and ", accent: "case studies" },
        services: [
            { name: "SAP & Enterprise Applications", href: "/services/sap/", text: "S/4HANA, migration, integration and application management for the ERP behind your invoices." },
            { name: "Digital Transformation", href: "/services/digital-transformation/", text: "Process optimisation, automation and data work across finance operations." },
            { name: "Digital Engineering", href: "/services/digital-engineering/", text: "APIs, integrations and applications where off-the-shelf tools do not fit." },
        ],
        caseSlugs: [],
        caseFallback:
            "We have not yet published an e-invoicing case study. If you are working through ZATCA or UAE readiness, we can talk through how similar programmes are structured.",
    },

    faq: {
        title: { text: "E-invoicing ", accent: "questions" },
        lead: "Short answers to the questions finance and IT leaders ask first. Regulatory details change, so always confirm against official guidance.",
        items: [
            {
                q: "Is Ascendus an Accredited Service Provider (ASP) in the UAE?",
                a: "Ascendus supports readiness, ERP integration and implementation coordination with an appropriately accredited ASP. We do not describe ourselves as an ASP unless officially accredited and listed by the UAE Ministry of Finance.",
            },
            {
                q: "How do we know our ZATCA integration deadline?",
                a: "ZATCA notifies targeted taxpayers in waves. Its July 2026 Wave 25 announcement states that notified taxpayers must integrate with FATOORA by no later than 1 February 2027. Each business must verify its own notification and deadline with ZATCA.",
            },
            {
                q: "Do we need to replace our ERP for e-invoicing?",
                a: "Usually not. Most of the work is in master data, billing configuration, output and interfaces to the platform or provider. The assessment shows whether any system cannot meet the requirement and what the options are.",
            },
            {
                q: "We use SAP. What changes?",
                a: "Readiness depends on billing, tax determination, master data, output management and external integration working together. We review each of these and coordinate the design with the relevant platform or accredited provider.",
            },
            {
                q: "What happens after go-live?",
                a: "Invoices still get rejected, master data changes and specifications evolve. We can support agreed integration responsibilities, triage incidents and document monitoring, escalation and change processes.",
            },
            {
                q: "What should we prepare before a readiness discussion?",
                a: "A list of legal entities, the systems that create invoices, approximate invoice volumes by type, and any notification you have received. We ask for ERP versions and timelines during discovery, not on the first form.",
            },
        ],
    },

    cta: {
        title: "Request an E-Invoicing Readiness Discussion.",
        description: "Tell us your entities, systems and timeline. We will help you see what is in scope and what to do first.",
    },
};

// Page-specific additions used by the refreshed overview sections.
const EI = (slug) => `/services/e-invoicing/${slug}/`;

// Challenges as a self-check: each problem lists the services that address it.
export const symptomServices = {
    "Unclear readiness": [EI("saudi-arabia"), EI("uae"), EI("implementation")],
    "Disconnected billing and ERP": [EI("erp-integration"), EI("sap-integration")],
    "Manual corrections": [EI("invoice-automation"), EI("erp-integration")],
    "Incomplete master data": [EI("sap-integration"), EI("erp-integration"), EI("implementation")],
    "Uncertain regulatory scope": [EI("saudi-arabia"), EI("uae")],
    "Rejections with no owner": [EI("support-maintenance"), EI("invoice-automation")],
};

// The seven services, grouped by where a buyer starts.
export const serviceGroups = [
    { name: "Start from your country", question: "Which mandate applies to you?", hrefs: [EI("saudi-arabia"), EI("uae")] },
    { name: "Start from your system", question: "Which system creates your invoices?", hrefs: [EI("sap-integration"), EI("erp-integration")] },
    { name: "Start from your stage", question: "Where is your programme today?", hrefs: [EI("invoice-automation"), EI("implementation"), EI("support-maintenance")] },
];

// Industries against the invoice patterns that shape the work.
export const industryMatrix = {
    columns: ["High volumes", "Simplified invoices", "Credit and debit notes", "Milestone billing", "Several currencies", "Billing outside the ERP"],
    marks: {
        Manufacturing: [true, false, true, false, true, false],
        "Retail and distribution": [true, true, true, false, false, false],
        "Engineering and construction": [false, false, true, true, false, false],
        "Transportation and logistics": [true, false, true, false, true, true],
        Healthcare: [true, false, false, false, false, true],
        "Energy and utilities": [true, false, false, false, false, true],
    },
    caption: "Typical patterns we plan for in each sector, not a statement about any client. Your own invoice types are confirmed during discovery.",
};
