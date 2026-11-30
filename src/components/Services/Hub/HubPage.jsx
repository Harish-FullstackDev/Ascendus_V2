"use client";

import Navbar from "@/components/Navbar/Navbar";
import Footer from "@/components/Footer/Footer";
import StickyHero from "@/components/CommonComponents/StickyHero";
import PageCta from "@/components/CommonComponents/PageCta";
import { staticCaseStudiesData } from "@/data/caseStudiesData";
import InvoiceFlow from "./InvoiceFlow";
import Infographic from "./Infographics";
import {
    Approach,
    Challenges,
    Faq,
    HeroBackground,
    HeroText,
    Industries,
    Methodology,
    Offerings,
    Outcomes,
    Related,
    Technologies,
} from "./Sections";

// One service-category overview page, built from a hub data file. Sections
// follow the blueprint's standard service page template; the middle sections
// alternate white and #F3F6F9, and only the hero, CTA and footer are dark.
// `hub.infographic` sits after the approach; `hub.flow` (the invoice
// lifecycle) is optional and sits after the services.
export default function HubPage({ hub, cta }) {
    const cases = hub.related.caseSlugs
        .map((slug) => staticCaseStudiesData.find((study) => study.slug === slug))
        .filter(Boolean);

    const sections = [
        (bg) => <Challenges key="challenges" bg={bg} {...hub.challenges} />,
        (bg) => <Approach key="approach" bg={bg} {...hub.approach} />,
        hub.infographic && ((bg) => <Infographic key="infographic" bg={bg} {...hub.infographic} />),
        (bg) => <Offerings key="offerings" bg={bg} {...hub.offerings} />,
        hub.flow && ((bg) => <InvoiceFlow key="flow" bg={bg} {...hub.flow} />),
        (bg) => <Outcomes key="outcomes" bg={bg} {...hub.outcomes} />,
        (bg) => <Technologies key="technologies" bg={bg} {...hub.technologies} />,
        (bg) => <Industries key="industries" bg={bg} {...hub.industries} />,
        (bg) => <Methodology key="methodology" bg={bg} {...hub.methodology} />,
        (bg) => <Related key="related" bg={bg} {...hub.related} cases={cases} />,
        (bg) => <Faq key="faq" bg={bg} {...hub.faq} />,
    ].filter(Boolean);

    return (
        <div className="flex min-h-screen flex-col bg-white font-switzer">
            <Navbar />
            <StickyHero
                background={<HeroBackground src={hub.hero.image} position={hub.hero.position} />}
                overlay={
                    <HeroText
                        crumb={hub.crumb}
                        title={hub.hero.title}
                        accent={hub.hero.accent}
                        intro={hub.hero.intro}
                        primary={hub.hero.primary}
                        secondary={hub.hero.secondary}
                    />
                }
            >
                {sections.map((render, index) => render(index % 2 === 0 ? "bg-white" : "bg-[#F3F6F9]"))}
            </StickyHero>
            <PageCta title={hub.cta.title} description={hub.cta.description} ctaLabel={cta} href="/contact/" />
            <Footer />
        </div>
    );
}
