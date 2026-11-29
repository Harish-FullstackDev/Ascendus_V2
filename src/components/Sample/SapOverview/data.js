// SAP & Enterprise Applications sample page. Every line of copy comes from the
// Ascendus content playbook (sections 13-26); nothing here claims more.

import assessImg from "@/assets/Services/SapMigration/overview.webp";
import roadmapImg from "@/assets/Services/SapMigration/outcomes.webp";
import implementImg from "@/assets/Services/SapConversionEccToS4hana/why-switch.webp";
import supportImg from "@/assets/Services/SapTm/hero.webp";

const S = (name, href) => ({ name, href });

export const SERVICES = {
  s4hana: S("SAP S/4HANA Transformation", "/services/sap/s4hana-transformation/"),
  implementation: S("SAP Implementation", "/services/sap/implementation/"),
  migration: S("SAP Migration & System Conversion", "/services/sap/migration-conversion/"),
  ams: S("SAP Application Management Services", "/services/sap/application-management/"),
  support: S("SAP Support & Maintenance", "/sample/services/sap/support-maintenance/"),
  rollout: S("SAP Rollout Services", "/services/sap/rollout-services/"),
  btp: S("SAP BTP", "/sample/services/sap/btp/"),
  integration: S("SAP Integration", "/services/sap/integration/"),
  ariba: S("SAP Ariba", "/services/sap/ariba/"),
  successfactors: S("SAP SuccessFactors", "/services/sap/successfactors/"),
  analytics: S("SAP Analytics & Reporting", "/services/sap/analytics-reporting/"),
  ehs: S("SAP EHS", "/services/sap/ehs/"),
  cx: S("SAP Customer Experience", "/services/sap/customer-experience/"),
};

export const PROBLEMS = [
  { icon: "processes", title: "Fragmented processes", text: "Each entity and department runs the same work a different way." },
  { icon: "ageing", title: "An ageing ERP", text: "A system built for an earlier version of the business, harder to change every year." },
  { icon: "custom", title: "Costly customisations", text: "Custom code that makes every upgrade slower, riskier and more expensive." },
  { icon: "reporting", title: "Limited reporting", text: "Leaders wait for numbers that still do not agree across finance and operations." },
  { icon: "integration", title: "Complex integrations", text: "Point-to-point links between SAP and other systems that nobody wants to touch." },
  { icon: "backlog", title: "Support backlogs", text: "Incidents and enhancements that build up faster than they are resolved." },
];

// The engagement, one chapter per stage, each with the services that do the
// work at that stage.
export const CHAPTERS = [
  {
    title: "Assess",
    text: "We assess the SAP landscape: processes, custom code, data, integrations and how it is supported today.",
    image: assessImg,
    alt: "Two people reviewing printed charts and figures on a desk",
    services: [SERVICES.s4hana, SERVICES.migration, SERVICES.btp],
  },
  {
    title: "Roadmap",
    text: "We define a transformation or improvement roadmap: what changes, in what order, and what the business signs off.",
    image: roadmapImg,
    alt: "A consultant presenting a plan to colleagues at a whiteboard",
    services: [SERVICES.s4hana, SERVICES.rollout, SERVICES.integration],
  },
  {
    title: "Implement",
    text: "We implement the agreed changes against milestones and acceptance criteria, from configuration to cutover.",
    image: implementImg,
    alt: "An engineer working between a server rack and a laptop",
    services: [SERVICES.implementation, SERVICES.migration, SERVICES.integration, SERVICES.ariba, SERVICES.successfactors],
  },
  {
    title: "Support",
    text: "We support the environment after deployment, so SAP keeps pace with daily operations and regulatory change.",
    image: supportImg,
    alt: "A team working at desks in an open office",
    services: [SERVICES.ams, SERVICES.support],
  },
];

// The landscape, top layer first. Every one of the thirteen services sits in
// exactly one layer.
export const LAYERS = [
  {
    id: "experience",
    name: "Customer experience",
    text: "Customer experience depends on consistent information across sales, service, commerce and fulfilment.",
    services: [SERVICES.cx],
  },
  {
    id: "extensions",
    name: "Extensions",
    text: "Enterprise extensions should solve real process problems without unnecessary core complexity.",
    services: [SERVICES.btp],
  },
  {
    id: "integration",
    name: "Integration",
    text: "Business processes extend beyond ERP. Integration across finance, procurement, customer, logistics and external platforms is essential.",
    services: [SERVICES.integration],
  },
  {
    id: "processes",
    name: "Lines of business",
    text: "Procurement, people and safety each need reliable records, consistent workflows and visibility.",
    services: [SERVICES.ariba, SERVICES.successfactors, SERVICES.ehs],
  },
  {
    id: "data",
    name: "Data and reporting",
    text: "Leaders need timely, trusted information across finance, operations, procurement and customer activity.",
    services: [SERVICES.analytics],
  },
  {
    id: "core",
    name: "Digital core",
    text: "SAP S/4HANA or ECC, the system finance, procurement, supply chain and operations depend on, from first implementation to support after go-live.",
    services: [SERVICES.s4hana, SERVICES.implementation, SERVICES.migration, SERVICES.rollout, SERVICES.ams, SERVICES.support],
  },
];
