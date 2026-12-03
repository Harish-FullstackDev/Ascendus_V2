"use client";

import Navbar from "@/components/Navbar/Navbar";
import Footer from "@/components/Footer/Footer";
import StickyHero from "@/components/CommonComponents/StickyHero";
import PageCta from "@/components/CommonComponents/PageCta";
import { Faq, HeroBackground, HeroText, RelatedServices } from "@/components/Services/DigitalEngineering/Common";
import { IndustryCards } from "@/components/Services/MicrosoftSecurity/Sections";
import { BuyerQuestions, CoreWebVitals, FAQ, FewerFields, FiveReasons, INDUSTRIES, Platforms, Publishes, RELATED, SearchToConsultation } from "@/components/Services/WebsiteDevelopment/Sections";
import heroBg from "@/assets/Services/UiUxDesign/hero.webp";

const PARENT = { label: "Digital Transformation", href: "/services/digital-transformation/" };

// Enterprise Website Development, on the standard service page template.
export default function PageClient() {
    return (
        <div className="flex min-h-screen flex-col bg-white font-switzer">
            <Navbar />
            <StickyHero
                background={<HeroBackground src={heroBg} />}
                overlay={
                    <HeroText
                        parent={PARENT}
                        crumb="Enterprise Website Development"
                        title="Build a Digital Experience "
                        accent="That Supports Business Growth"
                        intro="An enterprise website should help buyers understand capabilities, build trust and take the next step."
                        primary={{ label: "Discuss your website project", href: "/contact/" }}
                        secondary={{ label: "See five reasons a buyer leaves", href: "#five-reasons" }}
                    />
                }
            >
                <FiveReasons />
                <BuyerQuestions />
                <SearchToConsultation />
                <CoreWebVitals />
                <FewerFields />
                <Publishes />
                <Platforms />
                <IndustryCards {...INDUSTRIES} bg="bg-[#F3F6F9]" />
                <RelatedServices items={RELATED} bg="bg-white" />
                <Faq items={FAQ} bg="bg-[#F3F6F9]" />
            </StickyHero>
            <PageCta stacked
                title="Discuss Your Website Project."
                description="Tell us who your buyers are and what the site should help them do. We will review what you have and where to start."
                ctaLabel="Request a Consultation"
                href="/contact/"
            />
            <Footer />
        </div>
    );
}
