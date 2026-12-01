"use client";

import ServiceIndex from "@/components/Services/Hub/ServiceIndex";
import HubPage, { casesFor } from "@/components/Services/Hub/HubPage";
import Infographic from "@/components/Services/Hub/Infographics";
import { Approach, Challenges, Faq, Related, Technologies } from "@/components/Services/Hub/Sections";
import { CycleLoop, IndustryCarousel, OutcomeTabs } from "@/components/Services/Hub/Fresh2";
import { CTA, hub, industryPhotos } from "@/components/Services/Hub/data/digitalTransformation";

// Digital Transformation overview: why programmes stall, the three steps,
// every service in full, approach, outcomes by area, industries, platforms,
// the improvement loop, related work and FAQ.
const sections = [
    (bg) => <Challenges key="challenges" bg={bg} {...hub.challenges} />,
    (bg) => <Infographic key="horizons" bg={bg} {...hub.infographic} />,
    (bg) => <ServiceIndex key="services" bg={bg} {...hub.offerings} />,
    (bg) => <Approach key="approach" bg={bg} {...hub.approach} />,
    (bg) => <OutcomeTabs key="outcomes" bg={bg} {...hub.outcomes} />,
    (bg) => <IndustryCarousel key="industries" bg={bg} {...hub.industries} items={industryPhotos} />,
    (bg) => <Technologies key="technologies" bg={bg} {...hub.technologies} />,
    (bg) => (
        <CycleLoop
            key="methodology"
            bg={bg}
            {...hub.methodology}
            caption="Improvement feeds the next round of discovery, so the roadmap keeps moving after the first initiatives land."
        />
    ),
    (bg) => <Related key="related" bg={bg} {...hub.related} cases={casesFor(hub)} />,
    (bg) => <Faq key="faq" bg={bg} {...hub.faq} />,
];

export default function PageClient() {
    return <HubPage hub={hub} cta={CTA} sections={sections} />;
}
