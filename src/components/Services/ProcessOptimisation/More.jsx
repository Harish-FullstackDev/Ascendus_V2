import manufacturing from "@/assets/HomePage/Industries/manufacturing.webp";
import retail from "@/assets/HomePage/Industries/retail_consumer.webp";
import banking from "@/assets/HomePage/Industries/banking_financial_services.webp";
import government from "@/assets/HomePage/Industries/government_public_sector.webp";
import logistics from "@/assets/HomePage/Industries/transportation_logistics.webp";
import healthcare from "@/assets/HomePage/Industries/healthcare_life_sciences.webp";

// Content for the Business Process Optimisation page (playbook section 55).
// One illustrative example runs down the page: a supplier invoice at a
// distributor. Every figure in it is labelled as an example.

// `flag`: how the step is marked in the lane. "wait" waits for a reply,
// "twice" is keyed twice, "repeat" is approved again, "paper" is off-system.
export const LANES = [
    { name: "Procurement", steps: [{ name: "Issue PO" }, { name: "Receive invoice" }, { name: "Price mismatch waits for a reply", flag: "wait" }] },
    { name: "Warehouse", steps: [{ name: "Check goods receipt" }, { name: "Confirm quantities" }, { name: "File delivery slip (physical)", flag: "paper" }] },
    {
        name: "Finance (AP)",
        steps: [{ name: "Key invoice into system", flag: "twice" }, { name: "Match to PO & GRN" }, { name: "Request approval" }, { name: "Post to ledger" }, { name: "Schedule payment" }],
    },
    { name: "Approver", steps: [{ name: "Review variance" }, { name: "Re-authorise over threshold", flag: "repeat" }, { name: "Sign off batch" }] },
];

export const FRICTION = [
    { key: "approvals", title: "Repeated approvals", text: "Invoices over the standard threshold go through line managers twice before finance accepts the sign-off." },
    { key: "entry", title: "Duplicate entry", text: "Warehouse delivery slips are typed into local sheets, then keyed again into the ERP." },
    { key: "bottlenecks", title: "Bottlenecks", text: "Price disputes with the supplier sit unanswered in inboxes for days." },
    { key: "ownership", title: "Unclear ownership", text: "Neither Procurement nor Accounts Payable owns resolving a line mismatch." },
];

// Fishbone: three causes above the spine, three below. `key` marks the
// cause the invoice example keeps returning to.
export const CAUSES = {
    effect: "Invoice paid late",
    top: [
        { name: "People", items: ["Approver on leave, no delegate", "High turnover in the AP team"] },
        { name: "Process", items: ["Rules differ by site", "No owner for price mismatches"], key: 1 },
        { name: "Systems", items: ["Invoice keyed twice", "Legacy ERP lacks auto-match"] },
    ],
    bottom: [
        { name: "Data", items: ["Supplier bank details out of date", "PO numbers missing on receipt"] },
        { name: "Policy", items: ["Three-way match is optional", "Threshold limits out of date"] },
        { name: "Measures", items: ["No measure for late payment", "Cycle time reported quarterly only"] },
    ],
};

export const ACTIVITIES = [
    { name: "Process discovery", text: "Walk through the process with each team to list the steps, the systems and the variations between sites.", artefact: "Process inventory" },
    { name: "Process mapping", text: "Draw the current process in BPMN, with every system hop, handoff and decision point.", artefact: "Current-state map" },
    { name: "Bottleneck analysis", text: "Measure where work waits, loops back for rework or breaks a control.", artefact: "Bottleneck log" },
    { name: "Target process", text: "Design a cleaner sequence that removes duplicate entry and needless sign-offs.", artefact: "Target process design" },
    { name: "KPI definition", text: "Link the outcome leaders care about to measures that named roles own.", artefact: "KPI sheet" },
    { name: "Automation assessment", text: "Once the friction is gone, judge which steps suit workflow, RPA or native SAP automation.", artefact: "Automation shortlist" },
];

// Today vs target. `cut`: removed in the redesign. `changed`: new or
// reworked in the target.
export const TODAY = [
    { name: "Receive" },
    { name: "Open mail" },
    { name: "Key into sheet", cut: true },
    { name: "Print GRN" },
    { name: "Physical check" },
    { name: "Re-key into ERP", cut: true },
    { name: "PO match" },
    { name: "Flag difference", cut: true },
    { name: "Email query" },
    { name: "First sign-off", cut: true },
    { name: "Second sign-off", cut: true },
    { name: "Ledger post" },
    { name: "Queue payment" },
    { name: "Remit" },
];
export const TARGET = [
    { name: "E-invoice intake", changed: true },
    { name: "Auto 3-way match", changed: true },
    { name: "Goods receipt check" },
    { name: "Variance routing", changed: true },
    { name: "One digital sign-off", changed: true },
    { name: "Auto ledger post" },
    { name: "Early pay discount" },
    { name: "Payment batch" },
    { name: "Auto remittance", changed: true },
];

export const KPI = {
    outcome: { name: "Days to pay", target: "Target: under 28 days" },
    drivers: [
        {
            name: "Approval time",
            measures: [
                { name: "Average sign-off delay per manager", owner: "Procurement Manager" },
                { name: "Delegates assigned before leave", owner: "Procurement Manager" },
            ],
        },
        {
            name: "First-time match rate",
            measures: [
                { name: "PO lines matching at receipt", owner: "Warehouse Supervisor" },
                { name: "Electronic invoice acceptance rate", owner: "AP Lead" },
            ],
        },
        {
            name: "Dispute resolution time",
            measures: [
                { name: "Price tolerance breaches", owner: "AP Lead" },
                { name: "Age of disputed supplier balances", owner: "AP Lead" },
            ],
        },
    ],
};

export const BPMN = [
    { key: "start", name: "Start event", text: "Where the process begins, such as an invoice arriving." },
    { key: "task", name: "Task", text: "One step of work, done by a person or a system." },
    { key: "gateway", name: "Gateway", text: "A decision point where the flow splits or joins." },
    { key: "lane", name: "Lane", text: "The team or role responsible for the steps in it." },
];

export const PLATFORMS = [
    { name: "Power Automate", logo: "/logos/tech/power-automate.svg", w: 24, h: 24 },
    { name: "SAP BTP", logo: "/logos/tech/sap.svg", w: 46, h: 22, suffix: "BTP" },
    { name: "Microsoft 365", logo: "/logos/tech/microsoft-365.svg", w: 24, h: 24 },
];

export const FAQ = [
    { q: "Do we need to automate before we optimise?", a: "No. Automating an inefficient process makes its faults run faster. We remove unnecessary handoffs and simplify decision rules first, so automation is applied only to steps that are stable and worth it." },
    { q: "How long does a process review take?", a: "It depends on how many departments, systems and entities the process crosses. We agree the scope and the timeline after a first conversation." },
    { q: "Can you work with processes that span several entities?", a: "Yes. We map the process in each entity, then show where local differences are needed and where one shared rule removes friction." },
    { q: "What do we have at the end?", a: "Six artefacts: the process inventory, the current-state map, the bottleneck log, the target process design, the KPI sheet and the automation shortlist." },
];

// Industries (shared AppModernisation section): a process each sector most
// often brings to a review, today and redesigned.

export const INDUSTRIES = {
    title: { text: "The Process Each Industry ", accent: "Brings to a Review" },
    lead: "Every sector has one process that crosses too many desks. These are the ones we are most often asked to look at first.",
    labels: { before: "Today", after: "Redesigned" },
    items: [
        { name: "Manufacturing", photo: manufacturing, alt: "A worker on a factory floor", legacy: "Quality incidents passed between the line, engineering and purchasing by email", now: "One incident record with a named owner at each step" },
        { name: "Retail", photo: retail, alt: "A retail store interior", legacy: "Store replenishment requests approved at three levels", now: "Rules-based replenishment with exceptions sent to one buyer" },
        { name: "Banking", photo: banking, alt: "A close-up of banknotes", legacy: "Customer onboarding documents checked again by each team", now: "Documents checked once and shared with every team" },
        { name: "Government", photo: government, alt: "A government building", legacy: "Permit requests moving between departments on paper", now: "A tracked request with deadlines visible to each department" },
        { name: "Logistics", photo: logistics, alt: "A container port with a truck", legacy: "Proof of delivery keyed in by hand before billing can start", now: "Billing triggered when the delivery is confirmed" },
        { name: "Healthcare", photo: healthcare, alt: "A clinician in a laboratory", legacy: "Purchase requests for medical supplies chased by phone", now: "Requests routed by value, with status visible to the ward" },
    ],
};

export const RELATED = [
    { name: "AI & Intelligent Automation", text: "Automate the steps that remain once the friction is gone.", href: "/services/digital-transformation/ai-automation" },
    { name: "Data & Analytics", text: "Track the KPIs from the measure tree on reliable data.", href: "/services/digital-transformation/data-analytics" },
    { name: "Enterprise Technology Advisory", text: "Turn the target process into a technology roadmap.", href: "/services/digital-transformation/technology-advisory" },
    { name: "Application Support Services", text: "Keep the systems behind the new process running.", href: "/services/digital-transformation/application-support" },
];
