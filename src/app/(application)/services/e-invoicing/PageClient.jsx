"use client";

import ServiceIndex from "@/components/Services/Hub/ServiceIndex";
import HubPage, { casesFor } from "@/components/Services/Hub/HubPage";
import Infographic from "@/components/Services/Hub/Infographics";
import InvoiceFlow from "@/components/Services/Hub/InvoiceFlow";
import { Approach, Faq, Methodology, Outcomes, Related, Technologies } from "@/components/Services/Hub/Sections";
import { IndustryMatrix, SymptomCheck } from "@/components/Services/Hub/Fresh";
import { CTA, hub, industryMatrix, symptomServices } from "@/components/Services/Hub/data/eInvoicing";

const services = hub.offerings.items.map(({ name, href }) => ({ name, href }));
const symptoms = hub.challenges.items.map((item) => ({ ...item, services: symptomServices[item.title] ?? [] }));
const matrixRows = hub.industries.items.map((item) => ({ ...item, marks: industryMatrix.marks[item.name] }));

// E-Invoicing overview: self-check, deadlines, approach, services by starting
// point, invoice lifecycle, outcomes, industry patterns, platforms, delivery,
// related work and FAQ.
const sections = [
    (bg) => <SymptomCheck key="check" bg={bg} {...hub.challenges} items={symptoms} services={services} />,
    (bg) => <Infographic key="timeline" bg={bg} {...hub.infographic} />,
    (bg) => <Approach key="approach" bg={bg} {...hub.approach} />,
    (bg) => <ServiceIndex key="services" bg={bg} {...hub.offerings} />,
    (bg) => <InvoiceFlow key="flow" bg={bg} {...hub.flow} />,
    (bg) => <Outcomes key="outcomes" bg={bg} {...hub.outcomes} />,
    (bg) => (
        <IndustryMatrix
            key="industries"
            bg={bg}
            {...hub.industries}
            rows={matrixRows}
            columns={industryMatrix.columns}
            caption={industryMatrix.caption}
        />
    ),
    (bg) => <Technologies key="technologies" bg={bg} {...hub.technologies} />,
    (bg) => <Methodology key="methodology" bg={bg} {...hub.methodology} />,
    (bg) => <Related key="related" bg={bg} {...hub.related} cases={casesFor(hub)} />,
    (bg) => <Faq key="faq" bg={bg} {...hub.faq} />,
];

export default function PageClient() {
    return <HubPage hub={hub} cta={CTA} sections={sections} />;
}
