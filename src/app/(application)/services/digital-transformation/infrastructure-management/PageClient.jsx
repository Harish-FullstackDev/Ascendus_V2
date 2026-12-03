"use client";

import Navbar from "@/components/Navbar/Navbar";
import Footer from "@/components/Footer/Footer";
import StickyHero from "@/components/CommonComponents/StickyHero";
import PageCta from "@/components/CommonComponents/PageCta";
import { Faq, HeroBackground, HeroText, RelatedServices } from "@/components/Services/DigitalEngineering/Common";
import { IndustryCards } from "@/components/Services/MicrosoftSecurity/Sections";
import SectionAnchorNav from "@/components/CommonComponents/SectionAnchorNav";
import { AgeingAssets, FAQ, INDUSTRIES, OneLinkDown, Platforms, RELATED, RestoreTests, SECTIONS, ThirtyDays, WhoOwnsWhat } from "@/components/Services/InfrastructureManagement/Sections";
import heroBg from "@/assets/Services/Azure/hero.webp";

const PARENT = { label: "Digital Transformation", href: "/services/digital-transformation/" };

// IT Infrastructure Management, on the standard service page template.
export default function PageClient() {
    return (
        <div className="flex min-h-screen flex-col bg-white font-switzer">
            <Navbar />
            <StickyHero
                background={<HeroBackground src={heroBg} />}
                overlay={
                    <HeroText
                        parent={PARENT}
                        crumb="IT Infrastructure Management"
                        title="Build a More Reliable Foundation "
                        accent="for Business Technology"
                        intro="Infrastructure affects productivity, availability and business application performance."
                        primary={{ label: "Review your infrastructure requirements", href: "/contact/" }}
                        secondary={{ label: "See one link, three sites", href: "#challenges" }}
                    />
                }
            >
                <SectionAnchorNav items={SECTIONS} />
                <OneLinkDown />
                <AgeingAssets />
                <ThirtyDays />
                <RestoreTests />
                <WhoOwnsWhat />
                <Platforms />
                <div id="industries" className="scroll-mt-[124px]">
                    <IndustryCards {...INDUSTRIES} bg="bg-[#F3F6F9]" />
                </div>
                <RelatedServices items={RELATED} bg="bg-white" />
                <div id="faq" className="scroll-mt-[124px]">
                    <Faq items={FAQ} bg="bg-[#F3F6F9]" />
                </div>
            </StickyHero>
            <PageCta stacked
                title="Review Your Infrastructure Requirements."
                description="Tell us which sites and systems you rely on. We will show you where the single points of failure sit."
                ctaLabel="Request a Consultation"
                href="/contact/"
            />
            <Footer />
        </div>
    );
}
