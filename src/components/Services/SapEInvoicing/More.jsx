import manufacturing from "@/assets/HomePage/Industries/manufacturing.webp";
import energy from "@/assets/HomePage/Industries/energy_utilities.webp";
import banking from "@/assets/HomePage/Industries/banking_financial_services.webp";
import healthcare from "@/assets/HomePage/Industries/healthcare_life_sciences.webp";
import construction from "@/assets/HomePage/Industries/engineering_construction.webp";
import government from "@/assets/HomePage/Industries/government_public_sector.webp";

// Content for the SAP E-Invoicing Integration page (playbook section 30).
// Ascendus is an SAP integrator, not an Accredited Service Provider.

// The invoice path through SAP. Master data feeds every stage.
export const STAGES = [
    { icon: "billing", name: "SAP billing", text: "Required fields complete at issue" },
    { icon: "tax", name: "Tax determination", text: "Codes and rates resolve per invoice type" },
    { icon: "output", name: "Output management", text: "Output logic copes with new requirements" },
    { icon: "interface", name: "Interface layer", text: "How SAP hands invoice data onward" },
    { icon: "platform", name: "Platform or provider", text: "Receiver requirements met" },
];

export const BREAKS = [
    { problem: "Incomplete billing data", where: "SAP billing, platform or provider", fix: "Required fields complete before the invoice leaves SAP" },
    { problem: "Output changes", where: "Output management", fix: "Output logic reviewed against e-invoicing needs" },
    { problem: "Unsupported interfaces", where: "Interface layer", fix: "An interface approach designed and agreed" },
    { problem: "Unclear error handling", where: "Interface layer, platform or provider", fix: "Rejected invoices land with a named team" },
];

// Payload lineage: which SAP fields feed the e-invoice, per framework.
// `tone`: ok (mapped), check (needs review), gap (often missing).
export const FRAMEWORKS = [
    { id: "zatca", label: "ZATCA UBL 2.1", badge: "ZATCA Phase 2 clearance" },
    { id: "uae", label: "UAE PINT-AE", badge: "UAE PINT-AE exchange" },
];

export const LAYERS = [
    {
        icon: "billing",
        name: "SD billing and header",
        tables: "VBRK / VBRP",
        text: "Invoice type codes, supply dates and credit note references.",
        scope: "SAP SD / FI-AR",
        zatca: {
            rows: [
                { field: "VBRK-FKART / VBTYP", name: "Billing type and category", el: "cbc:InvoiceTypeCode", value: "388, 381 or 383 with subtype", status: "Mapped", tone: "ok" },
                { field: "VBRK-FKDAT / ERZET", name: "Issue date and time", el: "cbc:IssueTime", value: "Saudi local time", status: "Check backdating", tone: "check" },
                { field: "VBRP-VGBEL", name: "Original invoice link", el: "cac:BillingReference", value: "Required on credit and debit notes", status: "Often missing", tone: "gap" },
            ],
            rule: "Credit and debit notes without a billing reference to the original invoice fail clearance.",
        },
        uae: {
            rows: [
                { field: "VBRK-FKART / VBTYP", name: "Billing type and category", el: "cbc:InvoiceTypeCode", value: "Invoice or credit note type", status: "Mapped", tone: "ok" },
                { field: "VBRK-FKDAT", name: "Issue date", el: "cbc:IssueDate", value: "Date the invoice is issued", status: "Mapped", tone: "ok" },
                { field: "VBRP-VGBEL", name: "Original invoice link", el: "cac:BillingReference", value: "Required on credit notes", status: "Often missing", tone: "gap" },
            ],
            rule: "A credit note has to point to the invoice it corrects, or your provider rejects it.",
        },
    },
    {
        icon: "tax",
        name: "Buyer and tax master",
        tables: "KNA1 / FTXP",
        text: "VAT registration numbers, buyer addresses and exemption reason codes.",
        scope: "SAP SD / FI",
        zatca: {
            rows: [
                { field: "KNA1-STCEG", name: "Buyer VAT number", el: "cac:PartyTaxScheme", value: "15-digit VAT number", status: "Often blank", tone: "gap" },
                { field: "KNA1-STRAS / ORT01", name: "Buyer address", el: "cac:PostalAddress", value: "Building number, district, postal code", status: "Check format", tone: "check" },
                { field: "FTXP tax code", name: "Tax category", el: "cac:ClassifiedTaxCategory", value: "Standard, zero-rated, exempt or out of scope", status: "Mapped", tone: "ok" },
            ],
            rule: "Zero-rated and exempt lines need an exemption reason code, or the invoice is rejected.",
        },
        uae: {
            rows: [
                { field: "KNA1-STCEG", name: "Buyer TRN", el: "cac:PartyTaxScheme", value: "15-digit tax registration number", status: "Often blank", tone: "gap" },
                { field: "KNA1-STRAS / REGIO", name: "Buyer address", el: "cac:PostalAddress", value: "Address and emirate", status: "Check format", tone: "check" },
                { field: "FTXP tax code", name: "Tax category", el: "cac:ClassifiedTaxCategory", value: "Standard, zero-rated or exempt", status: "Mapped", tone: "ok" },
            ],
            rule: "Every tax code in use has to map to a category in the PINT-AE schema before testing starts.",
        },
    },
    {
        icon: "output",
        name: "Output and archiving",
        tables: "BRF+ / NAST",
        text: "Holds the customer copy until the invoice is cleared or accepted.",
        scope: "SAP SD output",
        zatca: {
            rows: [
                { field: "BRF+ / NAST output type", name: "Customer copy", el: "PDF/A-3", value: "Readable copy with the XML embedded", status: "Needs change", tone: "check" },
                { field: "Output form", name: "QR code", el: "TLV-encoded QR", value: "Printed on every invoice", status: "Often missing", tone: "gap" },
                { field: "Archive link", name: "Cleared XML", el: "Stored copy", value: "Kept with the billing document", status: "Mapped", tone: "ok" },
            ],
            rule: "Release the customer copy only after clearance comes back from the authority.",
        },
        uae: {
            rows: [
                { field: "BRF+ / NAST output type", name: "Customer copy", el: "Readable copy", value: "Sent after provider acceptance", status: "Needs change", tone: "check" },
                { field: "Status field", name: "Provider status", el: "Acceptance or rejection", value: "Stored against the billing document", status: "New field", tone: "gap" },
                { field: "Archive link", name: "Exchanged XML", el: "Stored copy", value: "Kept with the billing document", status: "Mapped", tone: "ok" },
            ],
            rule: "The customer copy waits for the provider's acceptance, not the moment SAP saves the invoice.",
        },
    },
    {
        icon: "interface",
        name: "Signing and transport",
        tables: "IDoc / API",
        text: "Invoice counters, hashes and the response that comes back.",
        scope: "Integration layer",
        zatca: {
            rows: [
                { field: "Counter table", name: "Invoice counter", el: "ICV", value: "Sequential, never reused", status: "New field", tone: "gap" },
                { field: "Last cleared invoice", name: "Previous invoice hash", el: "PIH", value: "Chains each invoice to the last", status: "Check sequence", tone: "check" },
                { field: "Certificate store", name: "Cryptographic stamp", el: "CSID signature", value: "Renewed before it expires", status: "Mapped", tone: "ok" },
            ],
            rule: "One counter or hash out of sequence breaks the chain for every invoice after it.",
        },
        uae: {
            rows: [
                { field: "KNVV / partner data", name: "Buyer endpoint", el: "cbc:EndpointID", value: "Peppol participant ID", status: "Often missing", tone: "gap" },
                { field: "IDoc or API", name: "Handover to provider", el: "Provider API", value: "Your chosen provider's interface", status: "Mapped", tone: "ok" },
                { field: "Inbound status", name: "Provider response", el: "Status message", value: "Returned to the billing document", status: "Check handling", tone: "check" },
            ],
            rule: "Your provider transmits the invoice. SAP must store what comes back and route every rejection.",
        },
    },
];

// Comparison of the two frameworks, per SAP landscape.
export const LANDSCAPES = [
    {
        id: "s4",
        label: "SAP S/4HANA",
        zatca: "SAP Document and Reporting Compliance (DRC), or SAP Integration Suite with the eDocument cockpit.",
        uae: "S/4HANA outbound API or IDoc, mapped to the PINT-AE schema and handed to your chosen provider.",
    },
    {
        id: "ecc",
        label: "SAP ECC 6.0",
        zatca: "The SAP eDocument framework for ECC, added through SAP Notes, or a connector built on SAP Integration Suite.",
        uae: "IDoc or file output from ECC, transformed to PINT-AE in middleware and handed to your provider.",
    },
    {
        id: "hybrid",
        label: "Multi-entity hybrid",
        zatca: "One integration layer, with each legal entity routed from its own SAP system and its own certificate.",
        uae: "One integration layer, with each legal entity routed to the right provider connection.",
    },
];

export const DECISIONS = [
    { title: "Who owns the invoice record?", text: "When SAP and another tool both hold invoice data, one is the master." },
    { title: "Where do exceptions land?", text: "Rejected invoices need a named queue and a named team." },
    { title: "What else is changing?", text: "Sequence this work with any SAP S/4HANA move, rollout or major change.", link: { label: "SAP S/4HANA", href: "/services/sap/s4hana-transformation" } },
];

export const ESTABLISH = [
    { name: "Assess", items: [{ name: "SAP landscape", text: "System, release and billing setup" }, { name: "Billing and tax data", text: "What exists and what is missing" }] },
    { name: "Build", items: [{ name: "Interface planning", text: "How invoice data leaves SAP" }, { name: "Testing", text: "Across invoice types and failures" }] },
    { name: "Run", items: [{ name: "Exception handling", text: "Detected, shown and resolved" }, { name: "Monitoring and support", text: "Planned alongside the build" }] },
];

// Post-go-live failure scenarios and how the exception design routes them.
export const SCENARIOS = [
    {
        name: "Missing buyer VAT number",
        steps: [
            { name: "VF01 billing save", text: "A pre-dispatch check finds a blank VAT or CR number on a B2B customer record." },
            { name: "eDocument cockpit", text: "The invoice is held before the XML is sent. The PDF is not emailed to the customer." },
            { name: "Master data lead", text: "Gets an alert with the customer code and the missing field." },
            { name: "Resubmit", text: "Once the customer record is fixed, the invoice is resent without reversing the FI posting." },
        ],
        target: "Resolved before the daily billing batch closes",
        lane: "Finance and master data",
    },
    {
        name: "Clearance timeout",
        steps: [
            { name: "Clearance call", text: "The gateway does not answer within the agreed timeout." },
            { name: "Retry queue", text: "The message is held and retried automatically, with no duplicate submission." },
            { name: "Integration support", text: "Alerted after the retry limit, with the message ID and the log." },
            { name: "Controlled resend", text: "The same invoice is resent with the same UUID once the gateway responds." },
        ],
        target: "Cleared within the same billing day",
        lane: "IT and integration support",
    },
    {
        name: "Credit note reference mismatch",
        steps: [
            { name: "VF01 credit memo", text: "A credit note is created without a link to the cleared original invoice." },
            { name: "eDocument cockpit", text: "The credit note is held before submission with a reference error." },
            { name: "Billing lead", text: "Sees the customer's cleared invoices that the credit note could belong to." },
            { name: "Re-link and resend", text: "The reference is added and the credit note resent. The original stays untouched." },
        ],
        target: "Fixed before the customer statement run",
        lane: "Billing and accounts receivable",
    },
    {
        name: "S/4HANA cutover overlap",
        steps: [
            { name: "Cutover weekend", text: "Invoices are raised in both the old and the new system during the switch." },
            { name: "Duplicate check", text: "The integration layer blocks a second submission from the same number range." },
            { name: "Cutover lead", text: "Confirms which system owns each number range from cutover onwards." },
            { name: "Single source", text: "Old output is switched off. The invoice chain continues from the last cleared invoice." },
        ],
        target: "No gap or duplicate in the invoice chain",
        lane: "Programme and cutover",
    },
];
export const STEP_ROLES = ["SAP trigger", "Exception queue", "Named owner", "Recovery action"];

export const ROUTE = [
    { name: "Understand", text: "SAP scope and markets" },
    { name: "Assess", text: "Billing, tax and interfaces" },
    { name: "Strategise", text: "Design with the provider" },
    { name: "Implement", text: "Interfaces and exceptions" },
    { name: "Optimise", text: "Resolve rejections" },
    { name: "Support", text: "Monitor after go-live" },
];

// Shared Industries panels (EnterpriseApplications, as in the reference).
export const INDUSTRY_PANELS = {
    title: { text: "Every Industry Has an Invoice ", accent: "SAP Has to Get Right" },
    lead: "These are the billing flows we see most often needing changes in SAP before e-invoicing goes live.",
    items: [
        { name: "Manufacturing", photo: manufacturing, alt: "A worker on a factory floor", app: "Export and intercompany invoices raised from SD, with credit notes linked to the original." },
        { name: "Energy", photo: energy, alt: "Engineers checking solar panels", app: "Recurring utility and service invoices generated in bulk from contract billing." },
        { name: "Banking", photo: banking, alt: "A close-up of banknotes", app: "Fee invoices posted from FI that mix exempt and taxable lines." },
        { name: "Healthcare", photo: healthcare, alt: "A clinician in a laboratory", app: "Invoices to insurers that need patient-level and claim references." },
        { name: "Construction", photo: construction, alt: "Cranes over a building site", app: "Progress and retention invoices that refer back to the original contract." },
        { name: "Government", photo: government, alt: "A government building", app: "B2G invoices that must carry purchase order and contract references." },
    ],
};

export const RELATED = [
    { name: "ZATCA E-Invoicing", text: "Saudi Arabia readiness and integration.", href: "/services/e-invoicing/saudi-arabia" },
    { name: "UAE E-Invoicing", text: "Readiness with your accredited provider.", href: "/services/e-invoicing/uae" },
    { name: "SAP Integration", text: "Broader SAP connections.", href: "/services/sap/integration" },
    { name: "E-Invoicing Support", text: "Monitoring after go-live.", href: "/services/e-invoicing/support-maintenance" },
];

export const FAQ = [
    { q: "What do you review first in SAP?", a: "We assess the SAP landscape and map the invoice path: billing, tax determination, master data, output management and the interface layer." },
    { q: "Do you connect SAP to the authority directly?", a: "We set up SAP DRC, SAP Integration Suite or outbound APIs, and connect to the authority's platform or your accredited provider, as local rules require." },
    { q: "Is Ascendus an Accredited Service Provider in the UAE?", a: "No. Ascendus is an SAP integrator, not an Accredited Service Provider. We prepare your SAP system and work with the provider you choose." },
    { q: "Can this be combined with an S/4HANA move?", a: "Yes. We sequence e-invoicing work with your S/4HANA migration or ECC cutover, so master data and interface work is done once." },
    { q: "What happens after go-live?", a: "Hypercare monitoring, a handover of the exception queue to your named finance and master data teams, and ongoing support for rule changes." },
];
