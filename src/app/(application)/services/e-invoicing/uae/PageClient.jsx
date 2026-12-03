"use client";

import Navbar from "@/components/Navbar/Navbar";
import Footer from "@/components/Footer/Footer";
import StickyHero from "@/components/CommonComponents/StickyHero";
import PageCta from "@/components/CommonComponents/PageCta";
import { Faq, HeroBackground, HeroText, RelatedServices } from "@/components/Services/DigitalEngineering/Common";
import { Industries } from "@/components/Services/QualityEngineering/More";
import { Early, Parties, Phases, Route, Workshop } from "@/components/Services/UaeEInvoicing/Sections";
import { FAQ, INDUSTRY_CARDS, RELATED } from "@/components/Services/UaeEInvoicing/More";
import heroBg from "@/assets/Services/GrowWithSap/statement-bg.webp";

// UAE E-Invoicing (playbook section 29).
export default function PageClient() {
    return (
        <div className="flex min-h-screen flex-col bg-white font-switzer">
            <Navbar />
            <StickyHero
                background={<HeroBackground src={heroBg} />}
                overlay={
                    <HeroText
                        parent={{ label: "E-Invoicing", href: "/services/e-invoicing/" }}
                        crumb="UAE E-Invoicing"
                        title={<>Get Your Finance and ERP Landscape Ready for </>}
                        accent={<span className="whitespace-nowrap">UAE E-Invoicing</span>}
                        intro="The UAE is rolling out electronic invoicing in phases. Businesses need to understand applicability, timelines, data requirements, ERP integration and the role of an Accredited Service Provider."
                        primary={{ label: "Start your UAE e-invoicing readiness review", href: "/contact/" }}
                        secondary={{ label: "See your timeline", href: "#timeline" }}
                    />
                }
            >
                <Phases />
                <Parties />
                <Early />
                <Workshop />
                <Route />
                <Industries {...INDUSTRY_CARDS} bg="bg-white" />
                <RelatedServices items={RELATED} bg="bg-[#F3F6F9]" lead="Readiness is the first step. These services take you through integration and beyond go-live." />
                <Faq items={FAQ} bg="bg-white" />
            </StickyHero>
            <PageCta stacked
                title="Start Your UAE E-Invoicing Readiness Review."
                description="Tell us your entities, your ERP and how you bill today. We will confirm your timeline and the gaps to close first."
                ctaLabel="Book a Readiness Review"
                href="/contact/"
            />
            <Footer />
        </div>
    );
}
