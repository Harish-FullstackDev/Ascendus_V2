"use client";

import ServiceIndex from "@/components/Services/Hub/ServiceIndex";
import HubPage, { casesFor } from "@/components/Services/Hub/HubPage";
import Infographic from "@/components/Services/Hub/Infographics";
import { Approach, Faq, Related, Technologies } from "@/components/Services/Hub/Sections";
import { BeforeAfter, IndustryMosaic, RoadmapTimeline } from "@/components/Services/Hub/Fresh";
import { CTA, hub, industryPhotos, symptoms } from "@/components/Services/Hub/data/microsoft";

// Microsoft & Cloud overview: the challenges as symptoms on the environment
// map, approach, the services index, before and after, platforms, industries,
// the engagement route, related work and FAQ.
const sections = [
    (bg) => (
        <Infographic
            key="environment"
            bg={bg}
            {...hub.infographic}
            title={hub.challenges.title}
            lead={hub.challenges.lead}
            symptoms={symptoms}
        />
    ),
    (bg) => <Approach key="approach" bg={bg} {...hub.approach} />,
    (bg) => <ServiceIndex key="services" bg={bg} {...hub.offerings} />,
    (bg) => <BeforeAfter key="outcomes" bg={bg} {...hub.outcomes} />,
    (bg) => <Technologies key="technologies" bg={bg} {...hub.technologies} />,
    (bg) => <IndustryMosaic key="industries" bg={bg} {...hub.industries} items={industryPhotos} />,
    (bg) => <RoadmapTimeline key="methodology" bg={bg} {...hub.methodology} />,
    (bg) => <Related key="related" bg={bg} {...hub.related} cases={casesFor(hub)} />,
    (bg) => <Faq key="faq" bg={bg} {...hub.faq} />,
];

export default function PageClient() {
    return <HubPage hub={hub} cta={CTA} sections={sections} />;
}
