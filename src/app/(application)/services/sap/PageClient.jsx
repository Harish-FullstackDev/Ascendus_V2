"use client";

import Navbar from "@/components/Navbar/Navbar";
import Footer from "@/components/Footer/Footer";
import StickyHero from "@/components/CommonComponents/StickyHero";
import PageCta from "@/components/CommonComponents/PageCta";
import { staticCaseStudiesData } from "@/data/caseStudiesData";
import { Faq, Related } from "@/components/Services/Hub/Sections";
import ServiceIndex from "@/components/Services/Hub/ServiceIndex";
import { CATALOGUE, FAQ, RELATED } from "@/components/Services/SapOverview/data";
import { HeroBackground, HeroText, Lifecycle, Problems } from "@/components/Services/SapOverview/Sections";
import { Benefits, DeliveryRoute, Industries /* , Platforms */ } from "@/components/Services/SapOverview/More";

const cases = RELATED.caseSlugs
    .map((slug) => staticCaseStudiesData.find((study) => study.slug === slug))
    .filter(Boolean);

// Standard service page template: breadcrumb and hero, challenges, solution
// and capabilities, the thirteen services, benefits, platforms, industries,
// delivery, related services and case studies, FAQ and the consultation CTA.
// Middle sections alternate white / #F3F6F9; only the hero, CTA and footer
// are dark.
const SECTIONS = [
    (bg) => <Problems key="problems" bg={bg} />,
    (bg) => <Lifecycle key="lifecycle" bg={bg} />,
    (bg) => <ServiceIndex key="catalogue" id="sap-services" bg={bg} {...CATALOGUE} />,
    (bg) => <Benefits key="benefits" bg={bg} />,
    // Hidden for now: "SAP technologies and platforms, layer by layer".
    // (bg) => <Platforms key="platforms" bg={bg} />,
    (bg) => <Industries key="industries" bg={bg} />,
    (bg) => <DeliveryRoute key="route" bg={bg} />,
    (bg) => <Related key="related" bg={bg} {...RELATED} cases={cases} />,
    (bg) => <Faq key="faq" bg={bg} {...FAQ} />,
];

export default function PageClient() {
    return (
        <div className="flex min-h-screen flex-col bg-white font-switzer">
            <Navbar />
            <StickyHero background={<HeroBackground />} overlay={<HeroText />}>
                {SECTIONS.map((render, index) => render(index % 2 === 0 ? "bg-white" : "bg-[#F3F6F9]"))}
            </StickyHero>
            <PageCta stacked
                title="Discuss Your SAP Requirements."
                description="Tell us what needs to improve, from one support backlog to a full S/4HANA programme. We will help frame the next step."
                ctaLabel="Discuss Your SAP Requirements"
                href="/contact/"
            />
            <Footer />
        </div>
    );
}
