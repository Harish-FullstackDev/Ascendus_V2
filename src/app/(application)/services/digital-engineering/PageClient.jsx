"use client";

import HubPage, { casesFor } from "@/components/Services/Hub/HubPage";
import Infographic from "@/components/Services/Hub/Infographics";
import { Approach, Faq, Industries, Methodology, Outcomes, Related } from "@/components/Services/Hub/Sections";
import { ProblemToService, ServiceLifecycle, TechTabs } from "@/components/Services/Hub/Fresh2";
import { CTA, hub, lifecycle, problemServices } from "@/components/Services/Hub/data/digitalEngineering";

const services = hub.offerings.items.map(({ name, href }) => ({ name, href }));
const problems = hub.challenges.items.map((item) => ({ ...item, services: problemServices[item.title] ?? [] }));

// Digital Engineering overview: problems mapped to services, the build, buy
// or extend decision, services along a product's life, approach,
// technologies, outcomes, industries, delivery, related work and FAQ.
const sections = [
    (bg) => <ProblemToService key="problems" bg={bg} {...hub.challenges} items={problems} services={services} />,
    (bg) => <Infographic key="decision" bg={bg} {...hub.infographic} />,
    (bg) => <ServiceLifecycle key="services" bg={bg} {...hub.offerings} stages={lifecycle} />,
    (bg) => <Approach key="approach" bg={bg} {...hub.approach} />,
    (bg) => <TechTabs key="technologies" bg={bg} {...hub.technologies} />,
    (bg) => <Outcomes key="outcomes" bg={bg} {...hub.outcomes} />,
    (bg) => <Industries key="industries" bg={bg} {...hub.industries} />,
    (bg) => <Methodology key="methodology" bg={bg} {...hub.methodology} />,
    (bg) => <Related key="related" bg={bg} {...hub.related} cases={casesFor(hub)} />,
    (bg) => <Faq key="faq" bg={bg} {...hub.faq} />,
];

export default function PageClient() {
    return <HubPage hub={hub} cta={CTA} sections={sections} />;
}
