"use client";

import Navbar from "@/components/Navbar/Navbar";
import Footer from "@/components/Footer/Footer";
import StickyHero from "@/components/CommonComponents/StickyHero";
import PageCta from "@/components/CommonComponents/PageCta";
import { staticCaseStudiesData } from "@/data/caseStudiesData";
import { HeroBackground, HeroText } from "./Sections";

// The frame shared by the service-category overview pages: navbar, sticky
// hero, the page's own middle sections, the closing CTA and footer. Each page
// picks its own sections and order (`sections`: an array of render functions
// that take the background class), so no two pages read as one template.
// Middle sections alternate white and #F3F6F9; only the hero, CTA and footer
// are dark.
export function casesFor(hub) {
    return hub.related.caseSlugs
        .map((slug) => staticCaseStudiesData.find((study) => study.slug === slug))
        .filter(Boolean);
}

export default function HubPage({ hub, cta, sections }) {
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
            <PageCta stacked title={hub.cta.title} description={hub.cta.description} ctaLabel={cta} href="/contact/" />
            <Footer />
        </div>
    );
}
