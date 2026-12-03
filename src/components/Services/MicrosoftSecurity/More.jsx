import retail from "@/assets/HomePage/Industries/retail_consumer.webp";
import manufacturing from "@/assets/HomePage/Industries/manufacturing.webp";
import logistics from "@/assets/HomePage/Industries/transportation_logistics.webp";
import banking from "@/assets/HomePage/Industries/banking_financial_services.webp";
import healthcare from "@/assets/HomePage/Industries/healthcare_life_sciences.webp";
import government from "@/assets/HomePage/Industries/government_public_sector.webp";

// Content for the shared sections on the Microsoft Security page.

export const INDUSTRY_RISKS = {
    title: { text: "Where Each Industry ", accent: "Feels Exposed" },
    lead: "Every industry has one place where a weak control costs most. That is where a security review pays back first.",
    // `today` is the common weak spot; `after` is what the review aims for.
    items: [
        { name: "Manufacturing", photo: manufacturing, alt: "A worker on a factory floor", today: "Shared shop-floor logins and devices outside any management", after: "Named sign-ins and every floor device enrolled" },
        { name: "Retail", photo: retail, alt: "A retail store interior", today: "Seasonal accounts and store devices that come and go", after: "Access that starts and ends with the role" },
        { name: "Banking", photo: banking, alt: "A close-up of banknotes", today: "Privileged access without a clear record", after: "Admin rights reviewed and sensitive data labelled" },
        { name: "Government", photo: government, alt: "A government building", today: "Sharing rules that differ from one department to the next", after: "One sharing policy that suits public data" },
        { name: "Logistics", photo: logistics, alt: "A container port with a truck", today: "Field devices and partner access spread across depots", after: "Depot devices managed and partner access time-limited" },
        { name: "Healthcare", photo: healthcare, alt: "A clinician in a laboratory", today: "Patient information shared without strong sign-in", after: "Patient data shared between departments with proper sign-in" },
    ],
};

export const RELATED = [
    { name: "Microsoft 365", text: "Structure and control for teams.", href: "/services/microsoft/microsoft-365" },
    { name: "Microsoft Azure", text: "The cloud foundation.", href: "/services/microsoft/azure" },
    { name: "Cloud Migration & Management", text: "Plan the move and what follows.", href: "/services/microsoft/cloud-migration" },
    { name: "Cybersecurity Solutions", text: "The wider security picture.", href: "/services/digital-transformation/cybersecurity" },];

export const FAQ = [
    { q: "Where does a security review start?", a: "With the current posture: we review security requirements and the setup across identity, endpoints, email, data and cloud." },
    { q: "What does the work cover?", a: "A security posture review, identity and access review, endpoint and email planning, policy alignment and, where available, response coordination." },
    { q: "Does this guarantee protection?", a: "No review can promise that nothing will go wrong. The work closes common weak spots and makes the Microsoft controls you already own work together. Scope and limits are agreed up front." },
    { q: "Do you offer penetration testing or certification?", a: "Not as part of this review. It focuses on how your Microsoft security capabilities are set up and used. If testing or certification is needed, we discuss it separately during scoping." },
    { q: "What about responding to incidents?", a: "Where it is in scope, we help agree who acts and how when something goes wrong, using the monitoring tools you have. The level of response support is confirmed for each engagement." },
    { q: "How do we begin?", a: "Book a consultation. We start with your security priorities and which Microsoft tools and licences you have today." },
];
