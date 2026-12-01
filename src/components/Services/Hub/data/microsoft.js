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
            "Microsoft technologies can connect collaboration, data, cloud infrastructure and security. Value comes from improving how teams work and make decisions, not simply from deploying tools.",
        primary: { label: CTA, href: "/contact/" },
        secondary: { label: "See the Microsoft services", href: "#services" },
    },

    challenges: {
        title: { text: "Where Microsoft investments ", accent: "fall short" },
        lead: "Licences are often in place long before the ways of working are. These are the gaps we see most, each marked on the layer of the environment where it usually starts.",
        items: [
            { icon: "boxes", title: "Underused tools", text: "Licences paid for across Microsoft 365 and Azure while teams keep working the old way." },
            { icon: "unlink", title: "Disconnected data", text: "Reports built from exports and spreadsheets that never quite agree with each other." },
            { icon: "alert", title: "Untested recovery", text: "Backups and recovery plans that were never tested against the workloads that matter." },
            { icon: "folders", title: "Inconsistent collaboration", text: "Documents spread across drives, email and sites, with unclear ownership and sharing." },
            { icon: "wallet", title: "Cloud cost", text: "Cloud spend that grows faster than anyone can explain, with no owner per workload." },
            { icon: "shield", title: "Security concerns", text: "Access, devices and sharing settings that were never reviewed after the first rollout." },
        ],
    },

    approach: {
        title: { text: "How Ascendus approaches ", accent: "Microsoft and cloud" },
        story: [
            "We assess requirements and design Microsoft and cloud initiatives aligned to your operating model, security needs and existing applications.",
            "Where SAP or other enterprise systems are part of the picture, we plan how Microsoft tools connect to them, so collaboration and reporting draw on the same data.",
        ],
        capabilities: [
            "Environment and workload assessment",
            "Collaboration and information design",
            "Reporting and KPI definition",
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
            question: "How is the environment protected?",
            layer: "Security and access",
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
                ],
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
        title: { text: "Five Microsoft and cloud services, ", accent: "one environment" },
        lead: "Start with the business problem: how teams share work, how leaders see performance, or where workloads should run. Every service is listed below.",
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
    },

    outcomes: {
        title: { text: "What changes for ", accent: "teams and leaders" },
        lead: "These are the results the work is designed around. What is achievable depends on your environment and is agreed during discovery.",
        rows: [
            { area: "Collaboration", before: "Files live in personal drives and long email threads.", after: "Agreed places for team, project and company information, with clear owners." },
            { area: "Reporting", before: "Monthly packs are assembled by hand from exports.", after: "Shared measures with named owners, refreshed from governed data sources." },
            { area: "Recovery", before: "Backups exist, but nobody has tested a restore.", after: "Backup and recovery tested for the workloads the business depends on." },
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
            { icon: "cloud", name: "Cloud platforms", text: "Where workloads run.", items: ["Microsoft Azure", "Azure Backup", "Azure Monitor", "AWS", "Google Cloud"] },
            { icon: "shield", name: "Identity and security", text: "How access, devices and data are protected.", items: ["Microsoft Entra ID", "Microsoft Intune", "Microsoft Defender", "Microsoft Purview"] },
        ],
        footnote: "Platform names and logos describe systems we work with. They do not imply a Microsoft or other vendor partnership, accreditation or certification. Logos are trademarks of their owners.",
        // Logo for each item, served from public/logos/tech.
        logos: {
            "Microsoft 365": "/logos/tech/microsoft-365.svg",
            "Microsoft Teams": "/logos/tech/teams.svg",
            "SharePoint": "/logos/tech/sharepoint.svg",
            "OneDrive": "/logos/tech/onedrive.svg",
            "Exchange Online": "/logos/tech/exchange.svg",
            "Power BI": "/logos/tech/power-bi.svg",
            "Microsoft Fabric": "/logos/tech/fabric.svg",
            "Azure SQL": "/logos/tech/azure-sql.svg",
            "Excel": "/logos/tech/excel.svg",
            "Microsoft Azure": "/logos/tech/azure.svg",
            "Azure Backup": "/logos/tech/azure-backup.svg",
            "Azure Monitor": "/logos/tech/azure-monitor.svg",
            "AWS": "/logos/tech/aws.svg",
            "Google Cloud": "/logos/tech/google-cloud.svg",
            "Microsoft Entra ID": "/logos/tech/entra-id.svg",
            "Microsoft Intune": "/logos/tech/intune.svg",
            "Microsoft Defender": "/logos/tech/defender.svg",
            "Microsoft Purview": "/logos/tech/purview.svg",
        },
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
            { name: "Solution design", text: "Design information structure, reports or cloud landing zones.", output: "Design and roadmap" },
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
            { name: "Digital Engineering", href: "/services/digital-engineering/", text: "Custom applications where standard Microsoft tools do not fit." },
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
// The challenges placed on the layer where they usually start, for the
// "Where Microsoft investments fall short" map. `note` says where the fix
// begins. `frame` marks a challenge that belongs to the security frame
// around every layer.
export const symptoms = [
    { icon: "boxes", title: "Underused tools", layers: [0], text: "Licences paid for across Microsoft 365 and Azure while teams keep working the old way.", note: "Usually an adoption problem, not a licensing one." },
    { icon: "folders", title: "Inconsistent collaboration", layers: [0], text: "Documents spread across drives, email and sites, with unclear ownership and sharing.", note: "Information structure comes before migration." },
    { icon: "unlink", title: "Disconnected data", layers: [1], text: "Reports built from exports and spreadsheets that never quite agree with each other.", note: "The fix starts with shared measures and governed sources." },
    { icon: "alert", title: "Untested recovery", layers: [2], text: "Backups and recovery plans that were never tested against the workloads that matter.", note: "Recovery is planned per workload, then tested." },
    { icon: "wallet", title: "Cloud cost", layers: [2], text: "Cloud spend that grows faster than anyone can explain, with no owner per workload.", note: "Each workload needs an owner, a cost view and monitoring." },
    { icon: "shield", title: "Security concerns", frame: true, text: "Access, devices and sharing settings that were never reviewed after the first rollout.", note: "Security applies to every layer, so it frames the whole environment." },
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
