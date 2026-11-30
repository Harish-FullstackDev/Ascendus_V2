// Digital Transformation & Managed Services overview
// (/services/digital-transformation/). Copy follows the Ascendus content
// playbook (sections 2 and 54-64) and the website blueprint. Market figures
// appear only with their source. Specialist security testing and
// certifications are not claimed.

import heroImg from "@/assets/Services/MicrosoftDynamics365/agility-band.webp";
import approachImg from "@/assets/Services/BigData/hero-bg.webp";

export const CTA = "Discuss Your Transformation Priorities";

export const hub = {
    crumb: "Digital Transformation",
    hero: {
        image: heroImg,
        position: "object-center",
        title: "Turn technology change into ",
        accent: "operational improvement",
        intro:
            "Digital transformation redesigns processes, systems, data and ways of working to improve performance. We connect business priorities to a practical roadmap, then help deliver and run it.",
        primary: { label: CTA, href: "/contact/" },
        secondary: { label: "See the transformation services", href: "#services" },
    },

    challenges: {
        title: { text: "Why transformation programmes ", accent: "stall" },
        lead: "Technology spend rarely fails for lack of tools. It stalls when nobody can connect the spend to how the business runs.",
        items: [
            { icon: "wallet", title: "Spend without outcomes", text: "New platforms paid for, but no measurable change in how work gets done." },
            { icon: "split", title: "Fragmented ownership", text: "Business, IT and vendors each own a piece, and nobody owns the result." },
            { icon: "pencil", title: "Manual processes", text: "Approvals, hand-offs and reconciliations that still depend on email and spreadsheets." },
            { icon: "eyeoff", title: "Poor visibility", text: "Leaders waiting for reports that arrive late and disagree with each other." },
            { icon: "flask", title: "Pilots that never scale", text: "AI and automation experiments with no business case, data plan or path to production." },
            { icon: "wrench", title: "Reactive operations", text: "Recurring incidents and support that fixes symptoms instead of causes." },
        ],
    },

    approach: {
        title: { text: "How Ascendus approaches ", accent: "transformation" },
        story: [
            "We connect business priorities to a practical roadmap combining advisory, applications, data, automation, infrastructure and support.",
            "Evidence from the region points the same way. PwC Middle East reported in November 2026 that 93% of surveyed GCC technology leaders with visibility of AI budgets expect spending to increase, but only 21% say enterprise transformation is being scaled or fully embedded. We start from the business case and the data, not the technology.",
        ],
        capabilities: [
            "Process optimisation",
            "Technology advisory",
            "Data and analytics",
            "AI and intelligent automation",
            "Cybersecurity",
            "Infrastructure and managed IT",
            "Application support",
            "Web and e-commerce",
        ],
        image: approachImg,
        alt: "Colleagues reviewing charts on laptops around a table",
    },

    infographic: {
        type: "horizons",
        title: { text: "Three steps that ", accent: "build on each other" },
        lead: "Transformation holds when each step stands on the one before it. Automating an unstable process, or adding AI to data nobody trusts, tends to undo the gain.",
        axis: "Each step depends on the one before it",
        steps: [
            {
                name: "Stabilise",
                when: "First",
                text: "Make daily operations reliable and secure, so change does not add risk.",
                signs: ["Recurring incidents are tracked to a cause", "Security posture is known", "Support has clear ownership"],
                services: [
                    { name: "Managed IT", href: "/services/digital-transformation/managed-it-services/" },
                    { name: "Infrastructure", href: "/services/digital-transformation/infrastructure-management/" },
                    { name: "Application Support", href: "/services/digital-transformation/application-support/" },
                    { name: "Cybersecurity", href: "/services/digital-transformation/cybersecurity/" },
                ],
            },
            {
                name: "Optimise",
                when: "Then",
                text: "Fix how work moves and how data is owned, before automating either.",
                signs: ["Processes are mapped and agreed", "Measures have owners", "Reports agree with each other"],
                services: [
                    { name: "Process Optimisation", href: "/services/digital-transformation/business-process-optimisation/" },
                    { name: "Data & Analytics", href: "/services/digital-transformation/data-analytics/" },
                ],
            },
            {
                name: "Transform",
                when: "Next",
                text: "Automate, apply AI and open new channels on foundations that hold.",
                signs: ["Use cases have a business case", "Automation runs under governance", "New channels connect to operations"],
                services: [
                    { name: "AI & Automation", href: "/services/digital-transformation/ai-automation/" },
                    { name: "Technology Advisory", href: "/services/digital-transformation/technology-advisory/" },
                    { name: "E-Commerce", href: "/services/digital-transformation/ecommerce-development/" },
                ],
            },
        ],
        caption: "Steps often overlap in practice. The roadmap agreed in discovery sets the order for your organisation.",
    },

    offerings: {
        title: { text: "Ten transformation and managed services, ", accent: "one roadmap" },
        lead: "Start with the process to improve, the decision to make, or the operation to stabilise. Each service is listed in full below.",
        items: [
            {
                name: "Business Process Optimisation",
                href: "/services/digital-transformation/business-process-optimisation/",
                summary: "Sustainable improvement starts by understanding how work moves across departments and where decisions are delayed.",
                problems: ["Repeated approvals", "Duplicate entry", "Bottlenecks", "Unclear ownership"],
                capabilities: ["Process discovery", "Mapping", "Bottleneck analysis", "Target process", "KPI definition", "Automation assessment"],
            },
            {
                name: "Enterprise Technology Advisory",
                href: "/services/digital-transformation/technology-advisory/",
                summary: "Leaders need a clear view of current-state constraints and the decisions that shape cost, resilience and agility.",
                problems: ["Unclear roadmap", "Overlapping platforms", "Integration debt", "Competing investment priorities"],
                capabilities: ["Landscape review", "Roadmap", "Application portfolio", "Architecture", "Integration", "Prioritisation"],
            },
            {
                name: "Data & Analytics",
                href: "/services/digital-transformation/data-analytics/",
                summary: "Data value depends on quality, governance, access and the questions leaders need answered.",
                problems: ["Conflicting reports", "Siloed data", "Unclear ownership", "Delayed reporting"],
                capabilities: ["Data assessment", "Reporting strategy", "Integration", "Dashboards and BI", "Data quality", "Governance"],
            },
            {
                name: "AI & Intelligent Automation",
                href: "/services/digital-transformation/ai-automation/",
                summary: "AI initiatives need a defined business case, usable data, integration, governance and human oversight. Start with a measurable process problem.",
                problems: ["Pilots without a scale path", "Unclear return", "Fragmented data", "Governance concerns"],
                capabilities: ["Use-case discovery", "Workflow automation", "Document automation", "Data readiness", "Integration", "Governance"],
            },
            {
                name: "Cybersecurity Solutions",
                href: "/services/digital-transformation/cybersecurity/",
                summary: "Cybersecurity is an enterprise risk and continuity issue across identity, endpoints, cloud, applications and data.",
                problems: ["Unclear security posture", "Inconsistent access", "Limited monitoring", "Third-party exposure"],
                capabilities: ["Security posture", "Identity and access", "Cloud and application security", "Backup", "Remediation roadmap"],
            },
            {
                name: "IT Infrastructure Management",
                href: "/services/digital-transformation/infrastructure-management/",
                summary: "Infrastructure affects productivity, availability and business application performance.",
                problems: ["Unplanned downtime", "Ageing infrastructure", "Network fragmentation", "Capacity and backup gaps"],
                capabilities: ["Infrastructure review", "Network and cloud assessment", "Monitoring", "Backup and recovery", "Capacity planning"],
            },
            {
                name: "Managed IT Services",
                href: "/services/digital-transformation/managed-it-services/",
                summary: "Technology operations can become difficult to manage alongside transformation projects.",
                problems: ["Reactive support", "Unclear ownership", "Recurring incidents", "Limited reporting"],
                capabilities: ["Incident and request management", "Monitoring", "Service reporting", "Escalation design"],
            },
            {
                name: "Application Support Services",
                href: "/services/digital-transformation/application-support/",
                summary: "Business applications support finance, procurement, sales, HR and operations, and need someone accountable for keeping them working.",
                problems: ["Recurring defects", "Unclear escalation", "Outdated documentation", "Enhancement backlogs"],
                capabilities: ["Incident support", "Problem analysis", "Enhancements", "Release support", "Documentation", "Service reviews"],
            },
            {
                name: "Enterprise Website Development",
                href: "/services/digital-transformation/website-development/",
                summary: "An enterprise website should help buyers understand capabilities, build trust and take the next step.",
                problems: ["Outdated content", "Poor mobile experience", "Weak lead forms", "Slow pages"],
                capabilities: ["Website strategy", "UX and UI", "Next.js", "CMS", "SEO foundations", "Analytics"],
            },
            {
                name: "E-Commerce Development",
                href: "/services/digital-transformation/ecommerce-development/",
                summary: "Commerce platforms must connect product information, customer journeys, payments, fulfilment, inventory and finance.",
                problems: ["Disconnected inventory and orders", "Manual fulfilment", "Poor product information", "Integration gaps"],
                capabilities: ["E-commerce discovery", "Storefront", "Catalogue", "ERP and API integration", "Checkout", "Analytics"],
            },
        ],
        more: {
            label: "Also in digital transformation:",
            links: [{ name: "Internet of Things", href: "/services/digital-transformation/iot/" }],
        },
    },

    outcomes: {
        title: { text: "What changes when ", accent: "transformation lands" },
        lead: "These are the results the work is designed around. Priorities and measures are agreed with your leadership during discovery.",
        rows: [
            { area: "Priorities", before: "Initiatives compete for budget with no shared view of value.", after: "A roadmap that ties each initiative to a business priority and an owner." },
            { area: "Processes", before: "Work stalls at approvals and hand-offs.", after: "Redesigned processes, automated only where the redesign holds." },
            { area: "Decisions", before: "Reports arrive late and disagree.", after: "Agreed measures drawn from governed, documented data." },
            { area: "Risk", before: "Security posture is assumed rather than known.", after: "A scoped view of gaps and a remediation roadmap." },
            { area: "Operations", before: "Support reacts to the same incidents every month.", after: "Defined service scope, escalation and reporting, with recurring problems tracked." },
        ],
    },

    technologies: {
        title: { text: "Platforms and practices ", accent: "behind the work" },
        lead: "Grouped by the job they do. We choose tools to fit your landscape rather than bring a fixed stack.",
        groups: [
            { icon: "workflow", name: "Process and automation", text: "Mapping and automating how work moves.", items: ["Process mapping (BPMN)", "Power Automate", "RPA platforms", "Workflow engines"] },
            { icon: "chart", name: "Data and AI", text: "Turning data into decisions.", items: ["Power BI", "SAP Analytics Cloud", "Microsoft Fabric", "Azure AI services", "Data quality tooling"] },
            { icon: "shield", name: "Security and infrastructure", text: "Keeping operations protected and available.", items: ["Identity and access management", "Endpoint management", "Backup and recovery", "Network monitoring"] },
            { icon: "headset", name: "Service management", text: "Running technology day to day.", items: ["ITIL-aligned processes", "Service desk tooling", "Monitoring and alerting", "Service reporting"] },
        ],
        footnote: "Names describe platforms and practices we work with. They do not imply a vendor partnership, accreditation or certification.",
    },

    industries: {
        title: { text: "Transformation ", accent: "across industries" },
        lead: "Avasant's 2026 GCC research highlights resilience, cybersecurity, sovereign cloud, automation, cloud modernisation and ERP standardisation. Which of these matter depends on the sector.",
        items: [
            { icon: "factory", name: "Manufacturing", text: "Production visibility, connected supply chain processes and plant data." },
            { icon: "store", name: "Retail and distribution", text: "Omnichannel operations, stock visibility and commerce integration." },
            { icon: "landmark", name: "Banking and financial services", text: "Process automation, data governance and security posture." },
            { icon: "zap", name: "Energy and utilities", text: "Asset data, resilience and operational reporting." },
            { icon: "building", name: "Government and public sector", text: "Service digitisation, records and secure infrastructure." },
            { icon: "radio", name: "Telecommunications", text: "Customer operations, analytics and application support at scale." },
        ],
    },

    methodology: {
        title: { text: "How a transformation ", accent: "engagement runs" },
        lead: "The same structure we use across Ascendus work. Each stage ends with something your leadership can review and sign off.",
        steps: [
            { name: "Discovery", text: "Frame the business priorities, constraints and what success should look like.", output: "Priorities and success measures" },
            { name: "Assessment", text: "Review processes, systems, data, security and support arrangements.", output: "Current-state assessment" },
            { name: "Solution design", text: "Shape options and a phased roadmap for leadership consideration.", output: "Roadmap and business case" },
            { name: "Implementation", text: "Deliver the agreed initiatives in phases, with governance and reporting.", output: "Delivered initiatives" },
            { name: "Transition", text: "Move changes into daily operations with training and support.", output: "Operating handover" },
            { name: "Improvement", text: "Run, measure and improve under an agreed managed service.", output: "Service reviews and backlog" },
        ],
    },

    related: {
        title: { text: "Related services and ", accent: "case studies" },
        services: [
            { name: "SAP & Enterprise Applications", href: "/services/sap/", text: "ERP standardisation and modernisation at the centre of many transformation roadmaps." },
            { name: "E-Invoicing", href: "/services/e-invoicing/", text: "Readiness, integration and automation for Saudi Arabia and UAE e-invoicing." },
            { name: "Microsoft & Cloud Solutions", href: "/services/microsoft/", text: "Collaboration, reporting, automation and cloud on the Microsoft platform." },
        ],
        caseSlugs: ["distributor-replaces-manual-reports-with-power-bi"],
        caseFallback: "We have not yet published a transformation case study.",
    },

    faq: {
        title: { text: "Digital transformation ", accent: "questions" },
        lead: "Short answers to the questions business and technology leaders ask first.",
        items: [
            {
                q: "Where should a transformation programme start?",
                a: "With the business priorities and the processes behind them. We frame the problem, assess the current landscape and structure options before recommending platforms or automation.",
            },
            {
                q: "How do you approach AI?",
                a: "Start with a measurable process problem. We identify practical use cases, assess data readiness, integration and governance, and define controlled automation or AI with human oversight.",
            },
            {
                q: "Can you run our IT or application support?",
                a: "We define systems, service hours, locations, escalation and reporting before agreeing a managed support model. What we take on depends on capability and availability, and is agreed contractually.",
            },
            {
                q: "Do you provide penetration testing or security certifications?",
                a: "We support scoped security assessments and improvement initiatives within verified capability. Specialist testing and certifications are only offered where we are qualified to provide them.",
            },
            {
                q: "Do you work only with SAP clients?",
                a: "No. SAP is our strongest area, but transformation work covers processes, data, automation, security, infrastructure and support whatever your core systems are.",
            },
        ],
    },

    cta: {
        title: "Discuss Your Transformation Priorities.",
        description: "Tell us what needs to improve and what has been tried. We will help shape a roadmap your leadership can act on.",
    },
};

// Page-specific additions used by the refreshed overview sections.
import manufacturing from "@/assets/HomePage/Industries/manufacturing.webp";
import retail from "@/assets/HomePage/Industries/retail_consumer.webp";
import banking from "@/assets/HomePage/Industries/banking_financial_services.webp";
import energy from "@/assets/HomePage/Industries/energy_utilities.webp";
import government from "@/assets/HomePage/Industries/government_public_sector.webp";
import telecom from "@/assets/HomePage/Industries/technology.webp";

const IMAGES = {
    Manufacturing: manufacturing,
    "Retail and distribution": retail,
    "Banking and financial services": banking,
    "Energy and utilities": energy,
    "Government and public sector": government,
    Telecommunications: telecom,
};
export const industryPhotos = hub.industries.items.map((item) => ({ ...item, image: IMAGES[item.name] }));
