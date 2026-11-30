// Microsoft & Cloud Solutions overview (/services/microsoft/). Copy follows
// the Ascendus content playbook (sections 35-42) and the website blueprint.
// Security is offered "where supported"; no Microsoft partner status is
// claimed.

import heroImg from "@/assets/Services/MicrosoftRollout/hero.webp";
import approachImg from "@/assets/Services/EInvoicing/why-e-invoicing-bg.webp";

export const CTA = "Discuss Your Microsoft Roadmap";

export const hub = {
    crumb: "Microsoft & Cloud Solutions",
    hero: {
        image: heroImg,
        position: "object-[50%_60%]",
        title: "Make your Microsoft environment ",
        accent: "work harder for the business",
        intro:
            "Microsoft technologies can connect collaboration, data, automation and cloud infrastructure. Value comes from improving how teams work and make decisions, not simply from deploying tools.",
        primary: { label: CTA, href: "/contact/" },
        secondary: { label: "See the Microsoft services", href: "#services" },
    },

    challenges: {
        title: { text: "Where Microsoft investments ", accent: "fall short" },
        lead: "Licences are often in place long before the ways of working are. These are the gaps we see most.",
        items: [
            { icon: "boxes", title: "Underused tools", text: "Licences paid for across Microsoft 365 and Azure while teams keep working the old way." },
            { icon: "unlink", title: "Disconnected data", text: "Reports built from exports and spreadsheets that never quite agree with each other." },
            { icon: "mail", title: "Manual approvals", text: "Requests and sign-offs that move by email, with no record of where each one stands." },
            { icon: "folders", title: "Inconsistent collaboration", text: "Documents spread across drives, email and sites, with unclear ownership and sharing." },
            { icon: "wallet", title: "Cloud cost", text: "Cloud spend that grows faster than anyone can explain, with no owner per workload." },
            { icon: "shield", title: "Security concerns", text: "Access, devices and sharing settings that were never reviewed after the first rollout." },
        ],
    },

    approach: {
        title: { text: "How Ascendus approaches ", accent: "Microsoft and cloud" },
        story: [
            "We assess requirements and design Microsoft and cloud initiatives aligned to your operating model, security needs and existing applications.",
            "Where SAP or other enterprise systems are part of the picture, we plan how Microsoft tools connect to them, so collaboration, reporting and automation draw on the same data.",
        ],
        capabilities: [
            "Environment and workload assessment",
            "Collaboration and information design",
            "Reporting and KPI definition",
            "Workflow automation",
            "Cloud migration planning",
            "Governance and adoption",
        ],
        image: approachImg,
        alt: "A professional reviewing information on a tablet in a bright office",
    },

    infographic: {
        type: "environment",
        title: { text: "A Microsoft environment, ", accent: "layer by layer" },
        lead: "Each service works on one layer of the environment. Problems in the top layers often start lower down, which is why we assess the whole stack before changing one part of it.",
        frame: {
            name: "Microsoft Security",
            href: "/services/microsoft/security/",
            text: "Identity, devices, email and data controls apply to every layer below.",
        },
        layers: [
            {
                question: "How do people work together?",
                name: "Collaboration and information",
                text: "Where teams talk, share files and find company information.",
                services: [
                    { name: "Microsoft 365", href: "/services/microsoft/microsoft-365/" },
                    { name: "SharePoint", href: "/services/microsoft/sharepoint/" },
                ],
            },
            {
                question: "How does routine work move?",
                name: "Processes and workflows",
                text: "Requests, approvals and forms that replace email and spreadsheets.",
                services: [{ name: "Power Platform", href: "/services/microsoft/power-platform/" }],
            },
            {
                question: "How do leaders see performance?",
                name: "Data and decisions",
                text: "Shared measures with owners, drawn from governed data sources.",
                services: [{ name: "Power BI & Analytics", href: "/services/microsoft/power-bi-analytics/" }],
            },
            {
                question: "Where do workloads run?",
                name: "Cloud platform",
                text: "Infrastructure, backup and recovery, cost and operations.",
                services: [
                    { name: "Azure", href: "/services/microsoft/azure/" },
                    { name: "Cloud Migration", href: "/services/microsoft/cloud-migration/" },
                ],
            },
        ],
        caption: "A simplified model for planning conversations. Real environments overlap between layers.",
    },

    offerings: {
        title: { text: "Seven Microsoft and cloud services, ", accent: "one environment" },
        lead: "Start with the business problem: how teams share work, how leaders see performance, or where workloads should run. Select a service to see what it covers.",
        items: [
            {
                name: "Microsoft Azure",
                href: "/services/microsoft/azure/",
                summary: "Cloud adoption should be driven by workload needs, security, resilience, cost and operating readiness.",
                problems: ["Legacy infrastructure", "Capacity constraints", "Recovery gaps", "Unclear costs"],
                capabilities: ["Readiness", "Migration", "Architecture coordination", "Workload modernisation", "Governance", "Backup and recovery"],
            },
            {
                name: "Microsoft 365",
                href: "/services/microsoft/microsoft-365/",
                summary: "Productivity platforms create value when collaboration, information management and security reflect how people work.",
                problems: ["Scattered documents", "Inconsistent collaboration", "Unmanaged sharing", "Low adoption"],
                capabilities: ["Microsoft 365 assessment", "Teams and SharePoint use cases", "Access considerations", "Adoption planning"],
            },
            {
                name: "Power BI & Analytics",
                href: "/services/microsoft/power-bi-analytics/",
                summary: "Executives need trusted measures and timely insight, not dashboards that reproduce inconsistent spreadsheets.",
                problems: ["Conflicting KPIs", "Spreadsheet reporting", "Delayed reporting packs", "Disconnected data"],
                capabilities: ["KPI discovery", "Data-source assessment", "Power BI dashboards", "Modelling", "Access and adoption"],
            },
            {
                name: "Power Platform",
                href: "/services/microsoft/power-platform/",
                summary: "Approvals, requests and operational workflows often rely on email and spreadsheets.",
                problems: ["Manual approvals", "Duplicate entry", "Disconnected forms", "Shadow applications"],
                capabilities: ["Power Apps", "Power Automate", "Approvals", "Process discovery", "Integration and governance"],
            },
            {
                name: "SharePoint Solutions",
                href: "/services/microsoft/sharepoint/",
                summary: "Information becomes difficult to use when documents are scattered across drives, email and disconnected sites.",
                problems: ["Duplicated documents", "Unclear ownership", "Inconsistent permissions", "Difficult search"],
                capabilities: ["Intranet planning", "Document libraries", "Permissions", "Metadata", "Search", "Workflow and adoption"],
            },
            {
                name: "Cloud Migration & Management",
                href: "/services/microsoft/cloud-migration/",
                summary: "Migration is not complete when workloads move. Security, performance, cost, backup, monitoring and ownership matter after transition.",
                problems: ["Unknown dependencies", "Downtime", "Cost overruns", "Limited operational visibility"],
                capabilities: ["Discovery", "Migration planning", "Dependency review", "Testing and cutover", "Monitoring and backup", "Governance"],
            },
            {
                name: "Microsoft Security",
                href: "/services/microsoft/security/",
                summary: "Security is an operating requirement. Identity, endpoints, email, data and cloud controls need to work together.",
                problems: ["Weak access practices", "Unmanaged endpoints", "Phishing exposure", "Limited monitoring"],
                capabilities: ["Security posture review", "Identity and access", "Endpoint and email planning", "Policy alignment"],
            },
        ],
        more: {
            label: "Also on Microsoft and cloud:",
            links: [
                { name: "Microsoft Dynamics 365", href: "/services/microsoft/dynamics-365/" },
                { name: "Application Management", href: "/services/microsoft/application-management/" },
                { name: "Rollout", href: "/services/microsoft/rollout/" },
                { name: "Amazon Web Services", href: "/services/microsoft/aws/" },
                { name: "Google Cloud Platform", href: "/services/microsoft/google-cloud/" },
            ],
        },
    },

    outcomes: {
        title: { text: "What changes for ", accent: "teams and leaders" },
        lead: "These are the results the work is designed around. What is achievable depends on your environment and is agreed during discovery.",
        rows: [
            { area: "Collaboration", before: "Files live in personal drives and long email threads.", after: "Agreed places for team, project and company information, with clear owners." },
            { area: "Reporting", before: "Monthly packs are assembled by hand from exports.", after: "Shared measures with named owners, refreshed from governed data sources." },
            { area: "Workflows", before: "Approvals wait in inboxes with no visible status.", after: "Routine requests follow a defined route that people can track." },
            { area: "Cloud", before: "Workloads moved, but cost and ownership were never settled.", after: "Each workload has an owner, a cost view, backup and monitoring." },
            { area: "Security", before: "Access and sharing settings were left at their defaults.", after: "Access, sharing and device policies reviewed against your requirements." },
        ],
    },

    technologies: {
        title: { text: "Microsoft and cloud ", accent: "platforms we work with" },
        lead: "Grouped by the job they do for the business, not by product family.",
        groups: [
            { icon: "users", name: "Collaboration and content", text: "Where teams work and keep information.", items: ["Microsoft 365", "Microsoft Teams", "SharePoint", "OneDrive", "Exchange Online"] },
            { icon: "chart", name: "Data and reporting", text: "How leaders see performance.", items: ["Power BI", "Microsoft Fabric", "Azure SQL", "Excel"] },
            { icon: "workflow", name: "Automation and apps", text: "How routine work moves.", items: ["Power Apps", "Power Automate", "Dataverse", "Microsoft Forms"] },
            { icon: "cloud", name: "Cloud and security", text: "Where workloads run and how they are protected.", items: ["Microsoft Azure", "Microsoft Entra ID", "Microsoft Intune", "Microsoft Defender", "AWS", "Google Cloud"] },
        ],
        footnote: "Platform names describe systems we work with. They do not imply a Microsoft or other vendor partnership, accreditation or certification.",
    },

    industries: {
        title: { text: "Microsoft and cloud ", accent: "across industries" },
        lead: "The tools are the same everywhere. What differs is who needs access, from where, and to which information.",
        items: [
            { icon: "factory", name: "Manufacturing", text: "Plant and office teams sharing procedures, quality records and production reporting." },
            { icon: "store", name: "Retail and distribution", text: "Store and branch reporting, and approvals across a spread-out workforce." },
            { icon: "landmark", name: "Banking and financial services", text: "Controlled access to sensitive documents and auditable approval routes." },
            { icon: "hardhat", name: "Engineering and construction", text: "Project sites, document control and collaboration with outside parties." },
            { icon: "building", name: "Government and public sector", text: "Information management, records ownership and secure collaboration." },
            { icon: "school", name: "Education", text: "Staff collaboration, shared resources and administrative workflows." },
        ],
    },

    methodology: {
        title: { text: "How a Microsoft ", accent: "engagement runs" },
        lead: "The same structure we use across Ascendus work. Each stage ends with something you can review and sign off.",
        steps: [
            { name: "Discovery", text: "Understand the teams, processes and decisions the work should improve.", output: "Objectives and scope" },
            { name: "Assessment", text: "Review the current environment, data sources, workloads and security settings.", output: "Current-state assessment" },
            { name: "Solution design", text: "Design information structure, reports, workflows or landing zones.", output: "Design and roadmap" },
            { name: "Implementation", text: "Configure, build and test in agreed phases, starting where value is clearest.", output: "Working first phase" },
            { name: "Transition", text: "Move users and workloads with guidance, communication and support.", output: "Adoption and cutover plan" },
            { name: "Support", text: "Track usage, review governance and improve the environment over time.", output: "Governance and review cycle" },
        ],
    },

    related: {
        title: { text: "Related services and ", accent: "case studies" },
        services: [
            { name: "SAP & Enterprise Applications", href: "/services/sap/", text: "Connect Microsoft reporting and workflows to the ERP the business runs on." },
            { name: "Digital Transformation", href: "/services/digital-transformation/", text: "Data, AI, cybersecurity and managed services beyond the Microsoft stack." },
            { name: "Digital Engineering", href: "/services/digital-engineering/", text: "Custom applications where Power Platform and standard tools do not fit." },
        ],
        caseSlugs: ["distributor-replaces-manual-reports-with-power-bi", "logistics-company-moves-sap-workloads-to-aws"],
        caseFallback: "We have not yet published a Microsoft case study.",
    },

    faq: {
        title: { text: "Microsoft and cloud ", accent: "questions" },
        lead: "Short answers to the questions IT and business leaders ask first.",
        items: [
            {
                q: "We already have Microsoft 365 licences. Where do we start?",
                a: "With an assessment of how the environment is set up and used today: where files live, how teams collaborate, and which governance and security settings need attention. That shows what to change first.",
            },
            {
                q: "Do you only work with Microsoft Azure?",
                a: "Azure is our main focus for Microsoft cloud work, and we also support AWS and Google Cloud. The choice should follow your workloads, existing applications, security needs and cost, not a preferred vendor.",
            },
            {
                q: "Can Power BI report on data from SAP?",
                a: "Yes. Reporting projects start by defining the business questions, KPI owners and data sources, which often include SAP. We then shape the model and dashboards around those decisions.",
            },
            {
                q: "When is Power Platform the right choice over custom software?",
                a: "Power Platform suits approvals, requests and workflows that live inside Microsoft 365 and need to change often. Where requirements, scale or integration go beyond that, our digital engineering team can scope a custom application.",
            },
            {
                q: "What should we prepare before the first discussion?",
                a: "The business problem you want to solve, the teams involved, and a rough picture of your current Microsoft and cloud setup. Licence details, tenant configuration and workload lists can follow during discovery.",
            },
        ],
    },

    cta: {
        title: "Discuss Your Microsoft Roadmap.",
        description: "Tell us what needs to improve, from one team's collaboration to a full cloud move. We will help frame the next step.",
    },
};

// Page-specific additions used by the refreshed overview sections.
import manufacturing from "@/assets/HomePage/Industries/manufacturing.webp";
import retail from "@/assets/HomePage/Industries/retail_consumer.webp";
import banking from "@/assets/HomePage/Industries/banking_financial_services.webp";
import construction from "@/assets/HomePage/Industries/engineering_construction.webp";
import government from "@/assets/HomePage/Industries/government_public_sector.webp";
import education from "@/assets/HomePage/Industries/education_research.webp";

// Challenges as symptoms on the environment map: each points at the layers
// (by index, top first) where the problem usually starts.
export const symptoms = [
    { label: "Underused tools", layers: [0, 1], text: "Licences paid for across Microsoft 365 and Azure while teams keep working the old way. Usually a collaboration and workflow design problem, not a licensing one." },
    { label: "Disconnected data", layers: [2], text: "Reports built from exports and spreadsheets that never quite agree. The fix starts with shared measures and governed data sources." },
    { label: "Manual approvals", layers: [1], text: "Requests and sign-offs that move by email, with no record of where each one stands. Power Platform routes them and keeps the trail." },
    { label: "Inconsistent collaboration", layers: [0], text: "Documents spread across drives, email and sites, with unclear ownership and sharing. Information structure comes before migration." },
    { label: "Cloud cost", layers: [3], text: "Cloud spend that grows faster than anyone can explain, with no owner per workload. Each workload needs an owner, a cost view and monitoring." },
    { label: "Security concerns", layers: [0, 1, 2, 3], frame: true, text: "Access, devices and sharing settings never reviewed after the first rollout. Security applies to every layer, so it frames the whole environment." },
];

const IMAGES = {
    Manufacturing: manufacturing,
    "Retail and distribution": retail,
    "Banking and financial services": banking,
    "Engineering and construction": construction,
    "Government and public sector": government,
    Education: education,
};
export const industryPhotos = hub.industries.items.map((item) => ({ ...item, image: IMAGES[item.name] }));
