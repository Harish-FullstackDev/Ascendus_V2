"use client";

import Navbar from "@/components/Navbar/Navbar";
import Footer from "@/components/Footer/Footer";
import StickyHero from "@/components/CommonComponents/StickyHero";
import PageCta from "@/components/CommonComponents/PageCta";
import { Faq, HeroBackground, HeroText, RelatedServices } from "@/components/Services/DigitalEngineering/Common";
import { IndustryCards } from "@/components/Services/MicrosoftSecurity/Sections";
import { AccessCreep, Exposure, FAQ, INDUSTRIES, Platforms, Posture, RELATED, Recover, Roadmap, Suppliers } from "@/components/Services/CybersecuritySolutions/Sections";
import heroBg from "@/assets/Services/CyberSecurity/hero-bg.webp";

const PARENT = { label: "Digital Transformation", href: "/services/digital-transformation/" };

// Cybersecurity Solutions, on the standard service page template.
export default function PageClient() {
    return (
        <div className="flex min-h-screen flex-col bg-white font-switzer">
            <Navbar />
            <StickyHero
                background={<HeroBackground src={heroBg} />}
                overlay={
                    <HeroText
                        parent={PARENT}
                        crumb="Cybersecurity Solutions"
                        title="Protect Business Operations "
                        accent="While Enabling Digital Growth"
                        intro="Cybersecurity is an enterprise risk and continuity issue across identity, endpoints, cloud, applications and data."
                        primary={{ label: "Discuss your security priorities", href: "/contact/" }}
                        secondary={{ label: "See where the exposure sits", href: "#where-the-exposure-sits" }}
                    />
                }
            >
                <Exposure />
                <Posture />
                <AccessCreep />
                <Recover />
                <Suppliers />
                <Roadmap />
                <Platforms />
                <IndustryCards {...INDUSTRIES} bg="bg-[#F3F6F9]" />
                <RelatedServices items={RELATED} bg="bg-white" />
                <Faq items={FAQ} bg="bg-[#F3F6F9]" />
            </StickyHero>
            <PageCta stacked
                title="Discuss Your Security Priorities."
                description="Tell us what you run and what concerns you. We will help scope a first review."
                ctaLabel="Request a Consultation"
                href="/contact/"
            />
            <Footer />
        </div>
    );
}
