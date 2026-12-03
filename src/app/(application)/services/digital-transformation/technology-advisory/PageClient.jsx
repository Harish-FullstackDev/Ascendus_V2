"use client";

import Navbar from "@/components/Navbar/Navbar";
import Footer from "@/components/Footer/Footer";
import StickyHero from "@/components/CommonComponents/StickyHero";
import PageCta from "@/components/CommonComponents/PageCta";
import { Faq, HeroBackground, HeroText, RelatedServices } from "@/components/Services/DigitalEngineering/Common";
import { IndustryCards } from "@/components/Services/MicrosoftSecurity/Sections";
import { FAQ, Gates, INDUSTRIES, Landscape, Layers, RELATED, Ranked, Roadmap, SixQuestions } from "@/components/Services/TechnologyAdvisory/Sections";
import heroBg from "@/assets/Services/SoftwareDevelopment/hero.webp";

const PARENT = { label: "Digital Transformation", href: "/services/digital-transformation/" };

// Enterprise Technology Advisory, on the standard service page template.
export default function PageClient() {
    return (
        <div className="flex min-h-screen flex-col bg-white font-switzer">
            <Navbar />
            <StickyHero
                background={<HeroBackground src={heroBg} />}
                overlay={
                    <HeroText
                        parent={PARENT}
                        crumb="Enterprise Technology Advisory"
                        title="Make Technology Decisions "
                        accent="with the Business in View"
                        intro="Leaders need a clear view of current-state constraints and decisions that shape cost, resilience and agility."
                        primary={{ label: "Discuss your technology roadmap", href: "/contact/" }}
                        secondary={{ label: "See every application, one decision", href: "#every-application" }}
                    />
                }
            >
                <Landscape />
                <SixQuestions />
                <Ranked />
                <Roadmap />
                <Layers />
                <Gates />
                <IndustryCards {...INDUSTRIES} />
                <RelatedServices items={RELATED} />
                <Faq items={FAQ} />
            </StickyHero>
            <PageCta stacked
                title="Discuss Your Technology Roadmap."
                description="Tell us what you run today and what you need to decide. We will help frame the options."
                ctaLabel="Request a Consultation"
                href="/contact/"
            />
            <Footer />
        </div>
    );
}
