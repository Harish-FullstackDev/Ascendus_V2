import retail from "@/assets/HomePage/Industries/retail_consumer.webp";
import manufacturing from "@/assets/HomePage/Industries/manufacturing.webp";
import logistics from "@/assets/HomePage/Industries/transportation_logistics.webp";
import banking from "@/assets/HomePage/Industries/banking_financial_services.webp";
import healthcare from "@/assets/HomePage/Industries/healthcare_life_sciences.webp";
import government from "@/assets/HomePage/Industries/government_public_sector.webp";

// Content for the shared sections on the Microsoft 365 page.

export const INDUSTRY_TEAMS = {
    title: { text: "How Each Industry ", accent: "Works Together" },
    lead: "Every industry has one group of people who must share the same files and decisions every day. That is where Microsoft 365 structure pays back first.",
    items: [
        { name: "Retail and distribution", photo: retail, alt: "A retail store interior", flow: "Store, regional and head-office teams on one set of price and promotion files" },
        { name: "Manufacturing", photo: manufacturing, alt: "A worker on a factory floor", flow: "Shift handovers and quality records shared between plant and engineering" },
        { name: "Transportation and logistics", photo: logistics, alt: "A container port with a truck", flow: "Depot and dispatch teams working from the same schedules and contacts" },
        { name: "Banking and financial services", photo: banking, alt: "A banking district at dusk", flow: "Policies and approvals with controlled access and a clear record" },
        { name: "Healthcare", photo: healthcare, alt: "A clinician in a laboratory", flow: "Department procedures and rosters kept current in one place" },
        { name: "Government", photo: government, alt: "A government building", flow: "Cross-department working with sharing rules that suit public data" },
    ],
};

export const RELATED = [
    { name: "Power BI & Business Analytics", text: "Reports leaders trust, shared where teams already work.", href: "/services/microsoft/power-bi-analytics" },
    { name: "Microsoft Azure", text: "The cloud platform behind your Microsoft landscape.", href: "/services/microsoft/azure" },
    { name: "Microsoft Security", text: "Identity, devices and data protection across Microsoft 365.", href: "/services/microsoft/security" },
    { name: "Application Management", text: "Ongoing support for the platforms your teams rely on.", href: "/services/microsoft/application-management" },
];

export const FAQ = [
    { q: "Where does a Microsoft 365 project start?", a: "With how people work. We assess collaboration needs, then plan adoption, information management and administration practices." },
    { q: "What does the work cover?", a: "A Microsoft 365 assessment, Teams and SharePoint use cases, access considerations and adoption planning." },
    { q: "Do we need to replace what we use today?", a: "Usually not. Most organisations already own the tools; the work is agreeing how to use them and tidying what has grown up around them." },
    { q: "Why plan adoption as part of the project?", a: "Because a rollout alone changes little. Guidance, communication and support for each user group are what make new habits stick." },
    { q: "How are Teams and SharePoint used together?", a: "Conversation and day-to-day work happen in Teams; documents are managed in SharePoint libraries with clear owners, and access is considered for both." },
    { q: "How do we begin?", a: "Book a consultation. We start with how your teams collaborate today and where documents and sharing sit." },
];
