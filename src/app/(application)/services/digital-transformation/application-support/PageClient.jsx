"use client";

import Navbar from "@/components/Navbar/Navbar";
import Footer from "@/components/Footer/Footer";
import StickyHero from "@/components/CommonComponents/StickyHero";
import PageCta from "@/components/CommonComponents/PageCta";
import { Faq, HeroBackground, HeroText, RelatedServices } from "@/components/Services/DigitalEngineering/Common";
import { Industries } from "@/components/Services/AppModernisation/More";
import { Coverage, Handoffs, Knowledge, Platforms, Priority, Recurrence } from "@/components/Services/ApplicationSupport/Sections";
import { FAQ, INDUSTRIES, RELATED } from "@/components/Services/ApplicationSupport/More";
import heroBg from "@/assets/Services/ApplicationSupport/hero.webp";

// Application Support Services (playbook section 62).
export default function PageClient() {
    return (
        <div className="flex min-h-screen flex-col bg-white font-switzer">
            <Navbar />
            <StickyHero
                background={<HeroBackground src={heroBg} position="object-[60%_50%]" />}
                overlay={
                    <HeroText
                        parent={{ label: "Digital Transformation", href: "/services/digital-transformation/" }}
                        crumb="Application Support Services"
                        title="Keep Critical Business Applications Working "
                        accent="for the People Who Depend on Them"
                        intro="Business applications support finance, procurement, sales, HR and operations."
                        primary={{ label: "Discuss your application support needs", href: "/contact/" }}
                        secondary={{ label: "See a ticket passed around", href: "#ticket" }}
                    />
                }
            >
                <Handoffs />
                <Coverage />
                <Recurrence />
                <Priority />
                <Knowledge />
                <Platforms />
                <Industries {...INDUSTRIES} bg="bg-white" />
                <RelatedServices items={RELATED} bg="bg-[#F3F6F9]" lead="Applications depend on the infrastructure, security and processes around them. These services cover each." />
                <Faq items={FAQ} bg="bg-white" />
            </StickyHero>
            <PageCta stacked
                title="Discuss Your Application Support Needs."
                description="Tell us which applications your teams depend on. We will help define scope, owners and escalation."
                ctaLabel="Book a Consultation"
                href="/contact/"
            />
            <Footer />
        </div>
    );
}
