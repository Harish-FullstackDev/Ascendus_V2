"use client";

import Navbar from "@/components/Navbar/Navbar";
import Footer from "@/components/Footer/Footer";
import StickyHero from "@/components/CommonComponents/StickyHero";
import PageCta from "@/components/CommonComponents/PageCta";
import { Faq, HeroBackground, HeroText, RelatedServices } from "@/components/Services/DigitalEngineering/Common";
import { Challenges, Mapping, Offerings, Resilience } from "@/components/Services/ApiIntegration/Sections";
import { Delivery, FAQ, Industries, Patterns, RELATED } from "@/components/Services/ApiIntegration/More";
import heroBg from "@/assets/Services/CyberSecurity/hero-bg.webp";

// API Development & Integration (playbook section 50), on the standard service
// page template. One example runs through it: web shop orders moving into SAP,
// the warehouse system and the e-invoicing platform.
export default function PageClient() {
    return (
        <div className="flex min-h-screen flex-col bg-white font-switzer">
            <Navbar />
            <StickyHero
                background={<HeroBackground src={heroBg} position="object-[60%_40%]" />}
                overlay={
                    <HeroText
                        crumb="API Development & Integration"
                        title="Connect applications, data and digital services "
                        accent="reliably"
                        intro="Modern business platforms depend on secure and well-governed interfaces. We map how your data moves, then build connections that recover when something fails."
                        primary={{ label: "Discuss your integration challenge", href: "/contact/" }}
                        secondary={{ label: "See an interface, field by field", href: "#mapping" }}
                    />
                }
            >
                <Challenges />
                <Mapping />
                <Offerings />
                <Resilience />
                <Patterns />
                <Industries />
                <Delivery />
                <RelatedServices items={RELATED} lead="Integration touches every system. These services work alongside it." />
                <Faq items={FAQ} />
            </StickyHero>
            <PageCta stacked
                title="Discuss Your Integration Challenge."
                description="Tell us which connection worries you most. We will show you how it fails today and how it could recover."
                ctaLabel="Book a Consultation"
                href="/contact/"
            />
            <Footer />
        </div>
    );
}
