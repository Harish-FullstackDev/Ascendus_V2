import manufacturing from "@/assets/HomePage/Industries/manufacturing.webp";
import retail from "@/assets/HomePage/Industries/retail_consumer.webp";
import banking from "@/assets/HomePage/Industries/banking_financial_services.webp";
import government from "@/assets/HomePage/Industries/government_public_sector.webp";
import logistics from "@/assets/HomePage/Industries/transportation_logistics.webp";
import healthcare from "@/assets/HomePage/Industries/healthcare_life_sciences.webp";

// Content for the shared sections on the Cloud Migration & Management page
// (playbook section 41).

export const INDUSTRIES = {
    title: { text: "What Each Industry Has to Protect ", accent: "During the Move" },
    lead: "Every sector has one thing that cannot stop while workloads move. The wave plan is built around it.",
    items: [
        { name: "Manufacturing", photo: manufacturing, alt: "A worker on a factory floor", app: "Plant and production systems keep running through each wave, with cutover planned around shift patterns." },
        { name: "Retail", photo: retail, alt: "A retail store interior", app: "Store, e-commerce and stock systems move outside peak trading, with the busiest season left alone." },
        { name: "Banking", photo: banking, alt: "A close-up of banknotes", app: "Recovery targets and access controls are agreed before any regulated workload moves." },
        { name: "Government", photo: government, alt: "A government building", app: "Departmental servers get named owners and the same security rules once they reach the cloud." },
        { name: "Logistics", photo: logistics, alt: "A container port with a truck", app: "Tracking and depot systems move in waves so shipments never lose visibility." },
        { name: "Healthcare", photo: healthcare, alt: "A clinician in a laboratory", app: "Records and imaging storage move with backup, retention and access rules already in place." },
    ],
};

export const RELATED = [
    { name: "Microsoft Azure", text: "The cloud foundation most migrations land on.", href: "/services/microsoft/azure" },
    { name: "Application Modernisation", text: "Change an application before or after it moves.", href: "/services/digital-engineering/application-modernisation" },
    { name: "Microsoft Security", text: "Identity, devices and data protection across Microsoft.", href: "/services/microsoft/security" },
    { name: "Application Management Services", text: "Ongoing support for applications once they run in the cloud.", href: "/services/microsoft/application-management" },
];

export const FAQ = [
    { q: "Where does a cloud migration start?", a: "With discovery: list the workloads and who uses them, review what each one depends on, then plan the migration waves." },
    { q: "Why plan for after the move?", a: "Migration is not complete when workloads move. Security, performance, cost, backup, monitoring and ownership all need a home once workloads run in the cloud." },
    { q: "What is a migration wave?", a: "A group of workloads that move together. Lower-risk workloads go first, so each wave tests the approach before the more complex ones follow." },
    { q: "Will there be downtime?", a: "Each wave is tested before it moves, and the switch happens in a planned cutover window agreed with the business, so any interruption is short and expected." },
    { q: "What if a wave fails testing?", a: "It does not move. The issue is fixed and the wave is tested again; the workloads keep running where they are in the meantime." },
];
