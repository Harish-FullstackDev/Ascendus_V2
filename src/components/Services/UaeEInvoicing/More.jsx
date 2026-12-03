import manufacturing from "@/assets/HomePage/Industries/manufacturing.webp";
import retail from "@/assets/HomePage/Industries/retail_consumer.webp";
import banking from "@/assets/HomePage/Industries/banking_financial_services.webp";
import healthcare from "@/assets/HomePage/Industries/healthcare_life_sciences.webp";
import logistics from "@/assets/HomePage/Industries/transportation_logistics.webp";
import government from "@/assets/HomePage/Industries/government_public_sector.webp";

// Content for the UAE E-Invoicing page (playbook section 29). Ascendus is
// not an Accredited Service Provider and the page never says it is.

// Checked against UAE Ministry of Finance announcements, December 2026.
export const PHASES = [
    {
        name: "Revenue AED 50m or more",
        text: "The appointment window has passed. Prioritise readiness and onboarding with your provider now.",
        appoint: { date: "30 Oct 2026", passed: true },
        live: "1 Jan 2027",
    },
    {
        name: "Revenue below AED 50m",
        text: "Use this window to clean customer tax data and prepare your ERP.",
        appoint: { date: "31 Mar 2027" },
        live: "1 Jul 2027",
    },
    {
        name: "Government entities and complex groups",
        text: "Separate timelines apply. A short review clarifies group entities and invoice types.",
        confirm: true,
    },
];

export const PARTIES = [
    {
        who: "Your business",
        icon: "business",
        name: "ERP & Billing",
        text: "You own the invoice data, keep internal controls and decide which provider to appoint.",
        chips: [{ name: "S/4HANA", logo: "/logos/tech/sap.svg", w: 26 }, { name: "Dynamics 365", logo: "/logos/tech/microsoft.svg", w: 14 }],
    },
    {
        who: "Ascendus",
        icon: "bridge",
        name: "Readiness & Integration",
        text: "Maps invoice fields, builds your Microsoft cloud integration and coordinates testing through cutover.",
        chips: [{ name: "Azure", logo: "/logos/tech/azure.svg", w: 14 }, { name: "Power BI", logo: "/logos/tech/power-bi.svg", w: 14 }, { name: "Teams", logo: "/logos/tech/teams.svg", w: 14 }],
        key: true,
    },
    {
        who: "Your provider",
        icon: "provider",
        name: "Accredited Exchange",
        text: "Accredited by the Ministry of Finance to transmit and clear compliant e-invoices under its own terms.",
        foot: "Chosen by your business",
    },
];

export const EARLY = [
    { icon: "entities", title: "Applicability is not always simple", text: "Group structures, multiple entities and different invoice types can each change your phase." },
    { icon: "data", title: "Your data has to be ready", text: "Missing customer details, inconsistent tax codes and incomplete billing fields show up fast." },
    { icon: "systems", title: "Several billing systems, several paths", text: "If invoices come from more than one ERP or POS, each source needs to be mapped and tested." },
    { icon: "provider", title: "Appointing a provider is not the finish line", text: "Choosing a provider starts the integration and testing work. It does not complete it." },
];

export const REVIEW = [
    "Whether and when e-invoicing applies to you",
    "Your ERP and billing landscape",
    "The invoice data you hold today, and what is missing",
    "Where manual workflows will need to change",
];
export const LEAVE = [
    "A clear view of your applicability and timeline",
    "A prioritised list of data and system gaps",
    "A blueprint of how your ERP connects to your provider",
    "Suggested next steps, in priority order",
];

export const ROUTE = [
    { icon: "assess", name: "Assess & Scope", text: "Confirm entity applicability, deadlines and every billing source." },
    { icon: "map", name: "Map & Clean Data", text: "Align ERP tax fields and customer master data to the UAE data rules." },
    { icon: "connect", name: "Connect & Test", text: "Build the Azure integration and run end-to-end tests with your provider." },
    { icon: "golive", name: "Go-Live & Support", text: "Launch with live monitoring, exception triage and a clear handover." },
];

// Shared Industries cards (QualityEngineering design, as in the reference).
export const INDUSTRY_CARDS = {
    title: { text: "In Every Industry, the Invoices ", accent: "We Would Map First" },
    lead: "Each industry has invoices that carry more risk than the rest. That is where readiness starts.",
    label: "Map first",
    items: [
        { name: "Manufacturing", photo: manufacturing, alt: "A worker on a factory floor", text: "Export invoices and batch credit notes, matched to delivery and customs records." },
        { name: "Retail and distribution", photo: retail, alt: "A retail store interior", text: "High-volume invoices from POS and online channels, across every branch." },
        { name: "Banking and financial services", photo: banking, alt: "A close-up of banknotes", text: "Fee statements that mix exempt and taxable supplies on one document." },
        { name: "Healthcare", photo: healthcare, alt: "A clinician in a laboratory", text: "Invoices to insurers and government payers, each with its own references." },
        { name: "Transportation and logistics", photo: logistics, alt: "A container port with a truck", text: "Freight and shipment invoices raised daily from more than one system." },
        { name: "Government and public sector", photo: government, alt: "A government building", text: "Invoices to public entities that need purchase order and contract references." },
    ],
};

export const RELATED = [
    { name: "E-Invoicing Implementation", text: "Take readiness through to a controlled go-live.", href: "/services/e-invoicing/implementation" },
    { name: "SAP E-Invoicing Integration", text: "Connect SAP billing to your provider.", href: "/services/e-invoicing/sap-integration" },
    { name: "ERP E-Invoicing Integration", text: "Connect other ERP and billing systems.", href: "/services/e-invoicing/erp-integration" },
    { name: "E-Invoicing Support", text: "Keep e-invoicing running after go-live.", href: "/services/e-invoicing/support-maintenance" },
];

export const FAQ = [
    { q: "Is Ascendus an Accredited Service Provider?", a: "No. Your business appoints an accredited provider. We prepare your ERP and data, build the integration to the provider you choose and coordinate testing through cutover." },
    { q: "How do we know which phase applies to us?", a: "It depends on annual revenue and entity type. The readiness review confirms applicability for each entity, using the latest Ministry of Finance guidance." },
    { q: "We have more than one billing system. Is that a problem?", a: "No, but each source needs its own mapping and testing. We list every billing source in the assessment so none is missed." },
    { q: "What do we need before the readiness workshop?", a: "A list of your entities, your ERP and billing systems, and a sample of the invoice types you issue." },
];
