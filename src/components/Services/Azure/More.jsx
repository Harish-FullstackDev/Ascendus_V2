import manufacturing from "@/assets/HomePage/Industries/manufacturing.webp";
import retail from "@/assets/HomePage/Industries/retail_consumer.webp";
import banking from "@/assets/HomePage/Industries/banking_financial_services.webp";
import government from "@/assets/HomePage/Industries/government_public_sector.webp";
import logistics from "@/assets/HomePage/Industries/transportation_logistics.webp";
import healthcare from "@/assets/HomePage/Industries/healthcare_life_sciences.webp";

// Content for the shared sections on the Microsoft Azure page.

export const INDUSTRY_WORKLOADS = {
    title: { text: "The Workloads Each Industry ", accent: "Moves First" },
    lead: "Every industry has one workload that outgrows its servers first. That is usually where the Azure plan starts.",
    labels: { before: "Today", after: "On Azure" },
    items: [
        { name: "Manufacturing", photo: manufacturing, alt: "A worker on a factory floor", legacy: "Plant systems on ageing servers at each site", now: "Shared platform with backup across sites" },
        { name: "Retail", photo: retail, alt: "A retail store interior", legacy: "Peak-season load that the data centre cannot absorb", now: "Capacity that scales up for peaks and back down" },
        { name: "Banking", photo: banking, alt: "A banking district at dusk", legacy: "Recovery tests that take weeks to arrange", now: "Recovery designed in and tested on a schedule" },
        { name: "Government", photo: government, alt: "A government building", legacy: "Departmental servers with unclear owners", now: "Governed subscriptions with named ownership" },
        { name: "Logistics", photo: logistics, alt: "A container port with a truck", legacy: "Tracking data stuck on one depot's server", now: "Shared data available to every depot" },
        { name: "Healthcare", photo: healthcare, alt: "A clinician in a laboratory", legacy: "Imaging and records storage running out of room", now: "Storage that grows with retention rules applied" },
    ],
};

export const RELATED = [
    { name: "Cloud Migration", text: "Moving workloads to Azure in planned, tested waves.", href: "/services/microsoft/cloud-migration" },
    { name: "Microsoft 365", text: "Collaboration and documents on the same Microsoft tenant.", href: "/services/microsoft/microsoft-365" },
    { name: "Microsoft Security", text: "Identity, devices and data protection across Microsoft.", href: "/services/microsoft/security" },
    { name: "Power BI & Business Analytics", text: "Reporting on data held and refreshed in Azure.", href: "/services/microsoft/power-bi-analytics" },
];

export const FAQ = [
    { q: "Where should an Azure programme start?", a: "With the workloads. We review workloads and dependencies before shaping migration, modernisation or cloud management activities." },
    { q: "What does Ascendus cover on Azure?", a: "Readiness, migration, architecture coordination, workload modernisation, governance, and backup and recovery." },
    { q: "How do cost, security and resilience fit in?", a: "They are part of the readiness review, not added afterwards: each workload's cost, security needs and recovery targets shape how and when it moves." },
    { q: "What happens after workloads move?", a: "Governance and backup keep running, costs are reviewed, and workloads are modernised where it pays back." },
];
