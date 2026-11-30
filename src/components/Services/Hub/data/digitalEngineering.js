// Digital Engineering & Product Development overview
// (/services/digital-engineering/). Copy follows the Ascendus content
// playbook (sections 43-53) and the website blueprint.

import heroImg from "@/assets/Services/WebApplications/hero.webp";
import approachImg from "@/assets/Services/WebApplications/methodology.webp";

export const CTA = "Scope a Digital Engineering Project";

export const hub = {
    crumb: "Digital Engineering",
    hero: {
        image: heroImg,
        position: "object-[50%_40%]",
        title: "Build digital products and applications ",
        accent: "around real business needs",
        intro:
            "When off-the-shelf platforms do not fit the process, organisations need software that connects people, data and operations. We start with the users and the workflow, then build.",
        primary: { label: CTA, href: "/contact/" },
        secondary: { label: "See the ten engineering services", href: "#services" },
    },

    challenges: {
        title: { text: "When standard software ", accent: "stops fitting the process" },
        lead: "Most digital engineering work we take on starts with a workaround that has grown too important to ignore.",
        items: [
            { icon: "sheet", title: "Manual workarounds", text: "Spreadsheets, shared inboxes and re-keying that hold a critical process together." },
            { icon: "unlink", title: "Disconnected applications", text: "Systems that do not share data, so the same record is entered two or three times." },
            { icon: "hourglass", title: "Ageing software", text: "Applications that are costly to maintain, hard to integrate and risky to change." },
            { icon: "gauge", title: "Slow releases", text: "Changes that take months to reach users because testing and deployment are manual." },
            { icon: "mouse", title: "Poor user experience", text: "Screens built around the system's structure rather than the user's actual task." },
            { icon: "lock", title: "Fragile integrations", text: "Point-to-point connections with no monitoring, found only when data goes missing." },
        ],
    },

    approach: {
        title: { text: "How Ascendus approaches ", accent: "digital engineering" },
        story: [
            "We understand users, business processes, data and integrations before defining architecture and a phased delivery roadmap.",
            "That way the first release solves a real problem for real users, and the foundations are in place for what comes after it.",
        ],
        capabilities: [
            "Requirements and discovery",
            "Solution architecture",
            "UI/UX design",
            "Web and mobile development",
            "API design and integration",
            "Testing, release and support",
        ],
        image: approachImg,
        alt: "A designer sketching a screen layout next to a monitor",
    },

    infographic: {
        type: "decision",
        title: { text: "Build, buy or extend: ", accent: "how we decide with you" },
        lead: "Custom software is not always the answer. These are the first two questions we ask, and where each answer usually leads.",
        start: "A process needs better software",
        questions: [
            "Does a standard product fit the process with configuration alone?",
            "Is the gap small and close to a system you already run?",
            "The process is distinctive, or the workarounds cost more than building.",
        ],
        outcomes: [
            {
                name: "Buy and configure",
                text: "Choose the product, then connect it so data is entered once.",
                services: [{ name: "API Development & Integration", href: "/services/digital-engineering/api-integration/" }],
            },
            {
                name: "Extend what you have",
                text: "Add an interface, an integration or a modernised module to the existing system.",
                services: [
                    { name: "Application Modernisation", href: "/services/digital-engineering/application-modernisation/" },
                    { name: "SAP BTP", href: "/services/sap/btp/" },
                ],
            },
            {
                name: "Build",
                text: "Design and build software around the users and the workflow, in phases.",
                services: [
                    { name: "Custom Software", href: "/services/digital-engineering/custom-software/" },
                    { name: "Enterprise Applications", href: "/services/digital-engineering/enterprise-applications/" },
                    { name: "SaaS Development", href: "/services/digital-engineering/saas-development/" },
                ],
            },
        ],
        caption: "A starting point for the conversation. Discovery tests the answer against your users, systems and costs before any build is scoped.",
    },

    offerings: {
        title: { text: "Ten digital engineering services, ", accent: "from idea to support" },
        lead: "Start with what you need to build, connect or modernise. All ten are laid out along a product's life.",
        items: [
            {
                name: "Custom Software Development",
                href: "/services/digital-engineering/custom-software/",
                summary: "Custom applications can help when generic software does not fit the process or integration requirement.",
                problems: ["Spreadsheet-dependent work", "Manual tasks", "Disconnected systems", "Rigid tools"],
                capabilities: ["Requirements", "Architecture", "Web apps", "API integration", "Testing", "Deployment and maintenance"],
            },
            {
                name: "Enterprise Application Development",
                href: "/services/digital-engineering/enterprise-applications/",
                summary: "Enterprise applications must fit systems, user roles, security and business processes.",
                problems: ["Manual hand-offs", "Fragmented data", "Inconsistent access", "Limited automation"],
                capabilities: ["Portals", "Role-based applications", "APIs", "Data interfaces", "Architecture", "Maintenance"],
            },
            {
                name: "Product Engineering",
                href: "/services/digital-engineering/product-engineering/",
                summary: "Product development requires problem validation, feature prioritisation, user journeys and an architecture that can evolve.",
                problems: ["Unvalidated requirements", "Unclear roadmaps", "Technical debt", "Usability issues"],
                capabilities: ["Product discovery", "MVP", "Architecture", "UI/UX", "QA", "DevOps"],
            },
            {
                name: "SaaS Development",
                href: "/services/digital-engineering/saas-development/",
                summary: "SaaS products need architecture, user and tenant management, security, analytics and continuous releases.",
                problems: ["Unclear MVP", "Non-scalable architecture", "Fragmented user management", "Release-process gaps"],
                capabilities: ["SaaS discovery", "Multi-tenant architecture", "Web apps", "APIs", "Testing", "Deployment"],
            },
            {
                name: "Web Application Development",
                href: "/services/digital-engineering/web-applications/",
                summary: "A web application should simplify a process, give users the right information and integrate with supporting systems.",
                problems: ["Manual processes", "Disconnected portals", "Poor UX", "Limited real-time access"],
                capabilities: ["Business portals", "Dashboards", "Workflow apps", "APIs", "Responsive interfaces", "Testing"],
            },
            {
                name: "Mobile Application Development",
                href: "/services/digital-engineering/mobile-applications/",
                summary: "Mobile apps can support field teams, customers, suppliers and employees when access, usability and integration are planned.",
                problems: ["Paper-based field processes", "Delayed updates", "Fragmented communication", "Duplicate entry"],
                capabilities: ["Mobile discovery", "iOS and Android", "Cross-platform", "API integration", "UX", "Testing and release"],
            },
            {
                name: "API Development & Integration",
                href: "/services/digital-engineering/api-integration/",
                summary: "Modern business platforms depend on secure and well-governed interfaces between applications, data and services.",
                problems: ["Manual data transfer", "Duplicate records", "Fragile connections", "Limited error visibility"],
                capabilities: ["API design", "System integration", "Mapping", "Authentication", "Error handling", "Monitoring"],
            },
            {
                name: "UI/UX Design",
                href: "/services/digital-engineering/ui-ux-design/",
                summary: "Enterprise software can reflect system complexity rather than the user's actual task.",
                problems: ["Confusing navigation", "Lengthy workflows", "Inconsistent interfaces", "Low adoption"],
                capabilities: ["Research", "Journey mapping", "Information architecture", "Wireframes", "Design systems", "Usability review"],
            },
            {
                name: "Application Modernisation",
                href: "/services/digital-engineering/application-modernisation/",
                summary: "Legacy applications may be costly to maintain, difficult to integrate and slow to change.",
                problems: ["Unsupported technology", "Technical debt", "Poor performance", "Security or skills constraints"],
                capabilities: ["Application assessment", "Architecture review", "Refactoring", "Cloud readiness", "APIs", "Testing"],
            },
            {
                name: "Quality Engineering & Testing",
                href: "/services/digital-engineering/quality-engineering/",
                summary: "Testing should be integrated into delivery and validate business workflows, integrations and performance.",
                problems: ["Late defect discovery", "Incomplete coverage", "Regression risk", "Unclear acceptance criteria"],
                capabilities: ["Test strategy", "Functional", "Integration", "Regression", "UAT", "Automation opportunities"],
            },
        ],
    },

    outcomes: {
        title: { text: "What changes when ", accent: "the software fits" },
        lead: "These are the results the work is designed around. Scope, timeline and expected results are agreed during discovery.",
        rows: [
            { area: "Process", before: "Work depends on spreadsheets and people who know the workaround.", after: "The workflow runs in an application designed around it, with roles and records." },
            { area: "Data", before: "The same record is typed into several systems.", after: "Data is entered once and shared through defined interfaces." },
            { area: "Releases", before: "Each change is a large, risky event.", after: "Smaller, tested releases on a predictable cycle." },
            { area: "Users", before: "People avoid the tool or keep a parallel spreadsheet.", after: "Screens follow the user's task, tested with the people who use them." },
            { area: "Ownership", before: "Nobody knows how the old application works.", after: "Documented architecture, code and a support arrangement agreed up front." },
        ],
    },

    technologies: {
        title: { text: "Technologies ", accent: "we build with" },
        lead: "We choose the stack for the problem, your team's skills and the systems it must connect to.",
        groups: [
            { icon: "monitor", name: "Web front end", text: "Interfaces users work in every day.", items: ["React", "Next.js", "TypeScript", "Tailwind CSS"] },
            { icon: "phone", name: "Mobile", text: "Apps for field teams, customers and staff.", items: ["React Native", "Flutter", "iOS (Swift)", "Android (Kotlin)"] },
            { icon: "server", name: "Back end and data", text: "Services, APIs and storage.", items: ["Node.js", ".NET", "Java", "Python", "PostgreSQL", "REST and GraphQL APIs"] },
            { icon: "cloud", name: "Cloud and delivery", text: "How software is hosted, released and monitored.", items: ["Microsoft Azure", "AWS", "Docker", "CI/CD pipelines", "Automated testing"] },
        ],
        footnote: "Platform names describe technologies we work with. They do not imply a vendor partnership or certification.",
    },

    industries: {
        title: { text: "Digital engineering ", accent: "across industries" },
        lead: "The patterns repeat across sectors: a process outgrows its spreadsheet, a field team needs an app, or two systems need to talk.",
        items: [
            { icon: "factory", name: "Manufacturing", text: "Shop-floor apps, quality checks and portals connected to ERP." },
            { icon: "truck", name: "Transportation and logistics", text: "Driver and field apps, tracking and partner integrations." },
            { icon: "store", name: "Retail and distribution", text: "Ordering portals, stock visibility and customer-facing apps." },
            { icon: "hardhat", name: "Engineering and construction", text: "Site reporting, inspections and project document workflows." },
            { icon: "heart", name: "Healthcare", text: "Scheduling, patient-facing services and secure data exchange." },
            { icon: "landmark", name: "Banking and financial services", text: "Customer onboarding, internal workflow tools and integrations." },
        ],
    },

    methodology: {
        title: { text: "How a digital engineering ", accent: "project runs" },
        lead: "The same structure we use across Ascendus work, applied to software delivery. Each stage ends with something you can review and sign off.",
        steps: [
            { name: "Discovery", text: "Meet the users, map the workflow and agree what the first release must do.", output: "Problem statement and scope" },
            { name: "Assessment", text: "Review existing systems, data and integrations the software depends on.", output: "Technical assessment" },
            { name: "Solution design", text: "Define architecture, journeys and screens, and test them with users.", output: "Architecture and prototype" },
            { name: "Implementation", text: "Build in short increments with testing in every cycle.", output: "Working, tested releases" },
            { name: "Transition", text: "Release to users with training, data migration and monitoring in place.", output: "Go-live and handover" },
            { name: "Support", text: "Fix, maintain and enhance against an agreed backlog.", output: "Support and roadmap" },
        ],
    },

    related: {
        title: { text: "Related services and ", accent: "case studies" },
        services: [
            { name: "SAP & Enterprise Applications", href: "/services/sap/", text: "SAP BTP extensions and integrations where the ERP is the system of record." },
            { name: "Microsoft & Cloud Solutions", href: "/services/microsoft/", text: "Power Platform, Azure and cloud hosting for the applications we build." },
            { name: "Digital Transformation", href: "/services/digital-transformation/", text: "Process optimisation, data and application support around the software." },
        ],
        caseSlugs: [],
        caseFallback:
            "We have not yet published a digital engineering case study. Tell us about the process or product you have in mind and we will talk through how similar projects are structured.",
    },

    faq: {
        title: { text: "Digital engineering ", accent: "questions" },
        lead: "Short answers to the questions product owners and IT leaders ask first.",
        items: [
            {
                q: "How do we know whether to build or buy?",
                a: "Buy when a standard product fits the process with configuration. Build when the process is distinctive, the integration need is specific, or workarounds around a standard tool cost more than they save. Discovery tests this before any build is scoped.",
            },
            {
                q: "Can you start with a small first release?",
                a: "Yes, and we usually recommend it. We agree the smallest version that solves a real problem for real users, then plan the foundations it needs so later phases build on it.",
            },
            {
                q: "Will the software connect to SAP or our other systems?",
                a: "Integration is planned from the start. We map systems and data flows, define interfaces and plan authentication, error handling and monitoring.",
            },
            {
                q: "Who owns the code?",
                a: "Ownership, licensing and handover terms are agreed in the contract before work starts. We document architecture and code so your team or another partner can support it.",
            },
            {
                q: "Do you support the application after launch?",
                a: "We can provide maintenance, fixes and enhancements under an agreed support arrangement, or hand over to your team with documentation and a transition period.",
            },
        ],
    },

    cta: {
        title: "Scope a Digital Engineering Project.",
        description: "Bring the process or product idea and who it is for. We will help you find the first release worth building.",
    },
};

// Page-specific additions used by the refreshed overview sections.
const DE = (slug) => `/services/digital-engineering/${slug}/`;

// Each challenge lists the services that answer it.
export const problemServices = {
    "Manual workarounds": [DE("custom-software"), DE("enterprise-applications"), DE("ui-ux-design")],
    "Disconnected applications": [DE("api-integration"), DE("enterprise-applications")],
    "Ageing software": [DE("application-modernisation"), DE("quality-engineering")],
    "Slow releases": [DE("quality-engineering"), DE("product-engineering"), DE("saas-development")],
    "Poor user experience": [DE("ui-ux-design"), DE("web-applications"), DE("mobile-applications")],
    "Fragile integrations": [DE("api-integration"), DE("quality-engineering")],
};

// The ten services by where they sit in a product's life.
export const lifecycle = [
    { name: "Shape", text: "Decide what to build and for whom.", hrefs: [DE("ui-ux-design"), DE("product-engineering")] },
    { name: "Build", text: "Software designed around users and workflows.", hrefs: [DE("custom-software"), DE("enterprise-applications"), DE("saas-development"), DE("web-applications"), DE("mobile-applications")] },
    { name: "Connect", text: "Data entered once and shared.", hrefs: [DE("api-integration")] },
    { name: "Renew", text: "Move ageing software forward safely.", hrefs: [DE("application-modernisation")] },
    { name: "Assure", text: "Releases you can trust.", hrefs: [DE("quality-engineering")] },
];
