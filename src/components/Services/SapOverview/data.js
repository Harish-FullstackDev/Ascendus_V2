// SAP Services overview (/services/sap/). Copy follows the Ascendus content
// playbook: section 13 (the overview), sections 14-26 (one per SAP service),
// section 9 (delivery approach) and the standard service page template.
// Nothing here claims partner status, certifications or results.

import assessImg from "@/assets/Services/SapMigration/overview.webp";
import roadmapImg from "@/assets/Services/SapMigration/outcomes.webp";
import implementImg from "@/assets/Services/SapConversionEccToS4hana/why-switch.webp";
import supportImg from "@/assets/Services/SapTm/hero.webp";
import manufacturing from "@/assets/HomePage/Industries/manufacturing.webp";
import retail from "@/assets/HomePage/Industries/retail_consumer.webp";
import energy from "@/assets/HomePage/Industries/energy_utilities.webp";
import construction from "@/assets/HomePage/Industries/engineering_construction.webp";
import logistics from "@/assets/HomePage/Industries/transportation_logistics.webp";
import government from "@/assets/HomePage/Industries/government_public_sector.webp";

const S = (name, href, intro, tags, icon) => ({ name, href, intro, tags, icon });

export const SERVICES = {
    s4hana: S(
        "SAP S/4HANA Transformation",
        "/services/sap/s4hana-transformation/",
        "A business transformation decision, not simply a technical upgrade. Assess the landscape, transition options and readiness before choosing a route.",
        ["Readiness assessment", "Roadmap", "Conversion or new implementation", "Cutover"],
        "s4hana",
    ),
    implementation: S(
        "SAP Implementation",
        "/services/sap/implementation/",
        "Starts with process clarity: requirements, solution design, configuration, integration, testing and deployment planning.",
        ["Process discovery", "Design", "Data migration", "Training"],
        "implementation",
    ),
    migration: S(
        "SAP Migration & System Conversion",
        "/services/sap/migration-conversion/",
        "Planning across data, custom code, integrations, infrastructure, continuity and user readiness.",
        ["Landscape assessment", "Custom code", "Data readiness", "Stabilisation"],
        "migration",
    ),
    rollout: S(
        "SAP Rollout Services",
        "/services/sap/rollout-services/",
        "New entities and markets expose differences in processes, data, controls and local requirements.",
        ["Template assessment", "Fit-gap", "Localisation", "Hypercare"],
        "rollout",
    ),
    ams: S(
        "SAP Application Management Services",
        "/services/sap/application-management/",
        "After go-live, SAP must keep supporting daily operations, regulatory change and evolving needs.",
        ["Functional and technical support", "Incident and problem management", "Enhancements", "Reporting"],
        "ams",
    ),
    support: S(
        "SAP Support & Maintenance",
        "/services/sap/support-maintenance/",
        "When SAP processes are disrupted, finance, procurement, supply chain and operations feel it.",
        ["Troubleshooting", "Defect analysis", "Configuration support", "Service review"],
        "support",
    ),
    btp: S(
        "SAP BTP",
        "/services/sap/btp/",
        "Extensions that solve real process problems without unnecessary core complexity.",
        ["BTP assessment", "Extensions", "Workflow", "Architecture"],
        "btp",
    ),
    integration: S(
        "SAP Integration",
        "/services/sap/integration/",
        "Processes extend beyond ERP, across finance, procurement, customer, logistics and external platforms.",
        ["Interface assessment", "Mapping", "Testing", "Monitoring design"],
        "integration",
    ),
    analytics: S(
        "SAP Analytics & Reporting",
        "/services/sap/analytics-reporting/",
        "Timely, trusted information across finance, operations, procurement and customer activity.",
        ["KPI definition", "Dashboards", "Validation", "Adoption"],
        "analytics",
    ),
    ariba: S(
        "SAP Ariba",
        "/services/sap/ariba/",
        "Visibility across sourcing, suppliers, contracts and purchasing activity.",
        ["Procurement process review", "Supplier workflow", "Integration"],
        "ariba",
    ),
    successfactors: S(
        "SAP SuccessFactors",
        "/services/sap/successfactors/",
        "Reliable workforce information, consistent HR processes and a better employee experience.",
        ["HR process mapping", "Integration", "Data and reporting"],
        "successfactors",
    ),
    ehs: S(
        "SAP EHS",
        "/services/sap/ehs/",
        "Reliable records, consistent workflows and visibility into incidents, risks and compliance.",
        ["EHS process assessment", "Solution fit", "Reporting"],
        "ehs",
    ),
    cx: S(
        "SAP Customer Experience",
        "/services/sap/customer-experience/",
        "Consistent information across sales, service, commerce and fulfilment.",
        ["Customer process assessment", "Solution fit", "Integration"],
        "cx",
    ),
};

export const PROBLEMS = [
    { icon: "processes", title: "Fragmented processes", text: "Each entity and department runs the same work a different way." },
    { icon: "ageing", title: "An ageing ERP", text: "A system built for an earlier version of the business, harder to change every year." },
    { icon: "custom", title: "Costly customisations", text: "Custom code that makes every upgrade slower, riskier and more expensive." },
    { icon: "reporting", title: "Limited reporting", text: "Leaders wait for numbers that still do not agree across finance and operations." },
    { icon: "integration", title: "Complex integrations", text: "Point-to-point links between SAP and other systems that nobody wants to touch." },
    { icon: "backlog", title: "Support backlogs", text: "Incidents and enhancements that build up faster than they are resolved." },
];

// Solution and capabilities: the four stages of the playbook's solution
// story, each with what is looked at, the questions it settles, what the
// client receives and the services that do the work.
export const STAGES = [
    {
        id: "assess",
        name: "Assess",
        line: "We assess the SAP landscape.",
        text: "Before anything changes, we look at how SAP is really used: which processes vary by entity, which custom code still runs, how clean the master data is and which interfaces the business depends on.",
        work: ["Process variation across entities", "Custom code and how often it runs", "Master data quality", "Integrations and interfaces", "How SAP is supported today"],
        settles: ["Conversion, new implementation or a selective route?", "What can be retired before the project starts?"],
        output: "Landscape assessment and readiness findings",
        image: assessImg,
        alt: "Two people reviewing printed charts and figures on a desk",
        services: ["s4hana", "migration", "btp", "analytics"],
    },
    {
        id: "roadmap",
        name: "Roadmap",
        line: "We define a transformation or improvement roadmap.",
        text: "The roadmap turns findings into a sequence the business signs off: the business case, the route, the order of entities and the workstreams for process, data, integration, testing, change and support after go-live.",
        work: ["Business case and route", "Phasing by entity or market", "Process, data and integration workstreams", "Testing and change plans", "Support model after go-live"],
        settles: ["What changes first, and what waits?", "Who owns each workstream and decision?"],
        output: "Phased roadmap with dependencies and business sign-off",
        image: roadmapImg,
        alt: "A consultant presenting a plan to colleagues at a whiteboard",
        services: ["s4hana", "rollout", "integration"],
    },
    {
        id: "implement",
        name: "Implement",
        line: "We implement the agreed changes.",
        text: "Delivery runs against milestones and acceptance criteria agreed with stakeholders: target processes, configuration and development, data migration, integration, testing, training and a rehearsed cutover.",
        work: ["Target processes and solution scope", "Configuration and development coordination", "Data migration and validation", "Integration and testing", "Training and cutover"],
        settles: ["Is the solution accepted against the agreed criteria?", "Is the cutover rehearsed and timed?"],
        output: "Tested solution and a rehearsed cutover plan",
        image: implementImg,
        alt: "An engineer working between a server rack and a laptop",
        services: ["implementation", "migration", "rollout", "integration", "ariba", "successfactors", "ehs", "cx"],
    },
    {
        id: "support",
        name: "Support",
        line: "We support the environment after deployment.",
        text: "After go-live SAP keeps pace with daily operations, regulatory change and new requests. Issues are classified, escalation paths are clear and recurring problems are fixed at the cause.",
        work: ["Functional and technical support", "Incident and problem management", "Enhancements and release coordination", "Documentation", "Service reporting and reviews"],
        settles: ["Which incidents keep coming back, and why?", "Which enhancements matter most this quarter?"],
        output: "Agreed support process, priorities and regular service reviews",
        image: supportImg,
        alt: "A team working at desks in an open office",
        services: ["ams", "support", "analytics"],
    },
];

// Detailed service offerings: all thirteen visible, in priority order.
export const GROUPS = [
    {
        name: "Move to S/4HANA and implement",
        text: "The core programme work: choosing a route, implementing, converting and rolling out.",
        services: ["s4hana", "implementation", "migration", "rollout"],
        featured: true,
    },
    {
        name: "Run and support SAP",
        text: "Keeping SAP stable and improving after go-live.",
        services: ["ams", "support"],
    },
    {
        name: "Extend, connect and report",
        text: "Around the core: extensions, interfaces and the numbers leaders use.",
        services: ["btp", "integration", "analytics"],
    },
    {
        name: "Lines of business",
        text: "Procurement, people, safety and customers.",
        services: ["ariba", "successfactors", "ehs", "cx"],
    },
];

// Business benefits, following the template's SAP example: streamline
// operations, improve visibility, support growth.
export const BENEFITS = [
    {
        id: "streamline",
        name: "Streamline operations",
        text: "Fewer workarounds between the way the business runs and the way SAP is set up.",
        changes: [
            { from: "Each entity runs the same process its own way", to: "Standard processes, with local differences agreed and documented" },
            { from: "Custom code nobody can explain", to: "Custom code reduced to what the business still needs" },
            { from: "The same incidents every month", to: "Recurring problems fixed at the cause through an agreed process" },
        ],
        services: ["s4hana", "implementation", "ams", "support"],
    },
    {
        id: "visibility",
        name: "Improve visibility",
        text: "Finance, operations, procurement and HR working from the same records.",
        changes: [
            { from: "Reports that disagree between finance and operations", to: "Measures with owners, drawn from one set of SAP data" },
            { from: "Spend and supplier data spread across tools", to: "Procurement activity visible from sourcing to payment" },
            { from: "Workforce data kept in spreadsheets", to: "Employee records and HR reporting in one place" },
        ],
        services: ["analytics", "ariba", "successfactors", "integration"],
    },
    {
        id: "growth",
        name: "Support growth",
        text: "A landscape that can take new entities, channels and regulations without starting over.",
        changes: [
            { from: "Every new entity is a new project", to: "A template rolled out with fit-gap, localisation and hypercare" },
            { from: "New channels wait for point-to-point interfaces", to: "Integration and extensions that keep the core clean" },
            { from: "Upgrades and regulatory changes feel risky", to: "A core that can take upgrades and changes such as e-invoicing" },
        ],
        services: ["rollout", "btp", "integration", "migration"],
    },
];

// Technologies and platforms, as the layers of an SAP landscape (top layer
// first). Platform names describe systems we work with, not partnerships.
export const LAYERS = [
    {
        id: "experience",
        name: "Customer experience",
        text: "Sales, service and commerce, which depend on consistent customer and order information from the core.",
        platforms: ["SAP Commerce Cloud", "SAP Sales Cloud", "SAP Service Cloud"],
        services: ["cx"],
    },
    {
        id: "extensions",
        name: "Extensions and integration",
        text: "Where new apps, workflows and interfaces live, so the core stays close to standard.",
        platforms: ["SAP BTP", "SAP Integration Suite", "SAP Build", "APIs and events"],
        services: ["btp", "integration"],
    },
    {
        id: "lob",
        name: "Lines of business",
        text: "Procurement, people and safety, each needing reliable records and consistent workflows.",
        platforms: ["SAP Ariba", "SAP SuccessFactors", "SAP EHS"],
        services: ["ariba", "successfactors", "ehs"],
    },
    {
        id: "data",
        name: "Data and reporting",
        text: "The measures leaders use, drawn from governed SAP and non-SAP data.",
        platforms: ["SAP Analytics Cloud", "SAP Datasphere", "Embedded analytics"],
        services: ["analytics"],
    },
    {
        id: "core",
        name: "Digital core",
        text: "The ERP that finance, procurement, supply chain and operations run on, from first implementation to support after go-live.",
        platforms: ["SAP S/4HANA Cloud", "SAP S/4HANA (private cloud or on-premise)", "SAP ECC", "RISE with SAP"],
        services: ["s4hana", "implementation", "migration", "rollout", "ams", "support"],
    },
];

// Industry applications. Areas are where SAP work typically concentrates in
// each sector; they are not client claims.
export const INDUSTRIES = [
    { name: "Manufacturing", image: manufacturing, text: "Multi-plant ERP, where production, quality and maintenance meet finance.", areas: ["Production planning", "Quality", "Plant maintenance", "ECC to S/4HANA"] },
    { name: "Retail and distribution", image: retail, text: "Stock, pricing and purchasing across branches, warehouses and channels.", areas: ["Inventory", "Procurement", "Pricing", "Customer experience"] },
    { name: "Energy and utilities", image: energy, text: "Assets, field work and safety records that must stand up to audit.", areas: ["Asset maintenance", "EHS", "Procurement", "Analytics"] },
    { name: "Engineering and construction", image: construction, text: "Project costs, subcontractors and site safety across many projects.", areas: ["Project systems", "Procurement", "EHS", "Rollouts"] },
    { name: "Transportation and logistics", image: logistics, text: "Shipments, fleets and partners, with SAP connected to operational systems.", areas: ["Logistics", "Integration", "Finance", "Analytics"] },
    { name: "Government and public sector", image: government, text: "Budgets, purchasing and people, with controls and clear records.", areas: ["Finance", "Procurement", "SuccessFactors", "Support"] },
];

// Delivery methodology (playbook section 9), grouped into plan, build, run.
export const ROUTE = [
    { phase: "Plan", name: "Discovery", text: "Objectives, scope, stakeholders and constraints, agreed in writing." },
    { phase: "Plan", name: "Roadmap", text: "Route, phases, dependencies and the business case for sign-off." },
    { phase: "Plan", name: "Architecture", text: "Target processes, solution design, integrations and data approach." },
    { phase: "Build", name: "Implementation", text: "Configuration, development and data migration against milestones." },
    { phase: "Build", name: "Testing", text: "Unit, integration and user acceptance testing against agreed criteria." },
    { phase: "Build", name: "Cutover", text: "Rehearsed cutover with timings, reconciliations and a fallback." },
    { phase: "Run", name: "Adoption", text: "Training, communication and hypercare while users settle in." },
    { phase: "Run", name: "Support", text: "Ongoing support, enhancements and service reviews." },
];

export const AGREED = ["Objectives", "Scope", "Roles", "Dependencies", "Acceptance criteria", "Governance"];

export const RELATED = {
    title: { text: "Related services and ", accent: "case studies" },
    services: [
        { name: "E-Invoicing & Tax Technology", href: "/services/e-invoicing/", text: "SAP billing, tax data and interfaces ready for ZATCA and UAE e-invoicing." },
        { name: "Microsoft & Cloud Solutions", href: "/services/microsoft/", text: "Azure and AWS hosting for SAP, plus Power BI and Power Platform around it." },
        { name: "Digital Engineering", href: "/services/digital-engineering/", text: "Custom apps, portals and APIs where SAP is the system of record." },
        { name: "Digital Transformation", href: "/services/digital-transformation/", text: "Process optimisation, data and managed services around the ERP." },
    ],
    caseSlugs: [
        "manufacturing-group-moves-from-ecc-to-s4hana",
        "retail-group-unifies-hr-on-sap-successfactors",
        "logistics-company-moves-sap-workloads-to-aws",
    ],
    caseFallback: "Browse our case studies to see how similar SAP programmes were structured.",
};

export const FAQ = {
    title: { text: "SAP ", accent: "questions" },
    lead: "Short answers to the questions finance, operations and IT leaders ask first.",
    items: [
        {
            q: "Should we convert our ECC system or start a new S/4HANA implementation?",
            a: "It depends on how well your current processes fit the business, how much custom code you rely on and the state of your data. A readiness assessment compares conversion, new implementation and selective routes against your landscape before you commit to one.",
        },
        {
            q: "When does SAP stop maintaining ECC?",
            a: "SAP has announced mainstream maintenance for SAP Business Suite 7 core applications until the end of 2027, with optional extended maintenance until the end of 2030. Check SAP's current maintenance strategy for your exact releases, then plan backwards from it.",
        },
        {
            q: "Can you support an SAP system another partner implemented?",
            a: "Yes. Support starts with a transition: we document the landscape, open issues, custom objects and interfaces, then agree priorities, escalation paths and reporting before taking on day-to-day support.",
        },
        {
            q: "How do you keep the SAP core clean?",
            a: "We assess where a requirement belongs before building it. Many extensions, workflows and integrations can sit on SAP BTP or an integration layer, so the core stays close to standard and upgrades stay manageable.",
        },
        {
            q: "Can you roll our SAP template out to a new country or entity?",
            a: "Yes. A rollout starts with a fit-gap against your template, then covers localisation, data, integration, testing, training and hypercare for the new entity.",
        },
        {
            q: "What should we prepare before a first conversation?",
            a: "Your SAP release and hosting, the entities in scope, the two or three problems that matter most and how SAP is supported today. Detailed documentation can wait for the assessment.",
        },
    ],
};
