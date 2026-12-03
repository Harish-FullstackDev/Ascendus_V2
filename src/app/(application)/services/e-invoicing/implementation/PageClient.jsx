"use client";

import Navbar from "@/components/Navbar/Navbar";
import Footer from "@/components/Footer/Footer";
import StickyHero from "@/components/CommonComponents/StickyHero";
import PageCta from "@/components/CommonComponents/PageCta";
import { Faq, HeroBackground, HeroText, RelatedServices } from "@/components/Services/DigitalEngineering/Common";
import { Blockers, Dates, Flow, Handover, Reporting, Sectors, Stages } from "@/components/Services/EInvoicingImplementation/Sections";
import { Industries } from "@/components/Services/EnterpriseApplications/More";
import { FAQ, INDUSTRY_PANELS, RELATED } from "@/components/Services/EInvoicingImplementation/More";
import heroBg from "@/assets/Services/EInvoicing/why-e-invoicing-bg.webp";

// E-Invoicing Implementation (playbook section 33).
export default function PageClient() {
    return (
        <div className="flex min-h-screen flex-col bg-white font-switzer">
            <Navbar />
            <StickyHero
                background={<HeroBackground src={heroBg} position="object-[70%_40%]" />}
                overlay={
                    <HeroText
                        parent={{ label: "E-Invoicing", href: "/services/e-invoicing/" }}
                        crumb="E-Invoicing Implementation"
                        title={<>Move from <span className="whitespace-nowrap">E-Invoicing</span> Readiness to </>}
                        accent="a Controlled Implementation"
                        intro="Implementation connects regulatory interpretation, process, data, technology and operational ownership."
                        primary={{ label: "Plan your e-invoicing implementation", href: "/contact/" }}
                        secondary={{ label: "See the delivery stages", href: "#stages" }}
                    />
                }
            >
                <Blockers />
                <Flow />
                <Reporting />
                <Sectors />
                <Industries {...INDUSTRY_PANELS} bg="bg-[#F3F6F9]" />
                <Handover />
                <Stages />
                <Dates />
                <RelatedServices items={RELATED} bg="bg-[#F3F6F9]" lead="Implementation sits alongside country rules, ERP integration and support after go-live." />
                <Faq items={FAQ} bg="bg-white" />
            </StickyHero>
            <PageCta stacked
                title="Plan Your E-Invoicing Implementation."
                description="Tell us your entities, systems and deadline. We will outline scope, owners and a realistic plan."
                ctaLabel="Book a Consultation"
                href="/contact/"
            />
            <Footer />
        </div>
    );
}
