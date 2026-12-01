"use client";

import Navbar from "@/components/Navbar/Navbar";
import Footer from "@/components/Footer/Footer";
import StickyHero from "@/components/CommonComponents/StickyHero";
import PageCta from "@/components/CommonComponents/PageCta";
import { Faq, HeroBackground, HeroText, RelatedServices } from "@/components/Services/DigitalEngineering/Common";
import { Challenges, Coverage, Offerings, Readiness } from "@/components/Services/QualityEngineering/Sections";
import { Automation, FAQ, Industries, Methodology, RELATED } from "@/components/Services/QualityEngineering/More";
import heroBg from "@/assets/Services/QualityEngineering/hero.webp";

// Quality Engineering & Testing (playbook section 53), on the standard service
// page template. One example runs through it: a release that changes how SAP
// sends invoices and credit notes to the e-invoicing platform.
export default function PageClient() {
    return (
        <div className="flex min-h-screen flex-col bg-white font-switzer">
            <Navbar />
            <StickyHero
                background={<HeroBackground src={heroBg} position="object-[60%_50%]" />}
                overlay={
                    <HeroText
                        crumb="Quality Engineering & Testing"
                        title="Find issues earlier. "
                        accent="Release with greater confidence"
                        intro="Testing should be integrated into delivery and validate business workflows, integrations and performance. We build test scope around the journeys your business depends on."
                        primary={{ label: "Discuss your quality engineering needs", href: "/contact/" }}
                        secondary={{ label: "See a risk-based test plan", href: "#coverage" }}
                    />
                }
            >
                <Challenges />
                <Coverage />
                <Offerings />
                <Readiness />
                <Automation />
                <Industries />
                <Methodology />
                <RelatedServices items={RELATED} lead="Quality engineering works best alongside the teams that build and run the software." />
                <Faq items={FAQ} />
            </StickyHero>
            <PageCta stacked
                title="Discuss Your Quality Engineering Needs."
                description="Tell us about the next release that worries you. We will show you where testing should start."
                ctaLabel="Book a Consultation"
                href="/contact/"
            />
            <Footer />
        </div>
    );
}
