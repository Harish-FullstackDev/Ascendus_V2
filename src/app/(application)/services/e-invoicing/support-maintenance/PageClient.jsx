"use client";

import Navbar from "@/components/Navbar/Navbar";
import Footer from "@/components/Footer/Footer";
import StickyHero from "@/components/CommonComponents/StickyHero";
import PageCta from "@/components/CommonComponents/PageCta";
import { Faq, HeroBackground, HeroText, RelatedServices } from "@/components/Services/DigitalEngineering/Common";
import { Industries } from "@/components/Services/EnterpriseApplications/More";
import { Board, Breaks, Chain, Escalation, Transition, Triage } from "@/components/Services/EInvoicingSupport/Sections";
import { FAQ, INDUSTRY_PANELS, RELATED } from "@/components/Services/EInvoicingSupport/More";
import heroBg from "@/assets/Services/EInvoicing/benefits.webp";

// E-Invoicing Support & Maintenance (playbook section 34).
export default function PageClient() {
    return (
        <div className="flex min-h-screen flex-col bg-white font-switzer">
            <Navbar />
            <StickyHero
                background={<HeroBackground src={heroBg} position="object-[60%_50%]" />}
                overlay={
                    <HeroText
                        parent={{ label: "E-Invoicing", href: "/services/e-invoicing/" }}
                        crumb="E-Invoicing Support & Maintenance"
                        title={<>Keep Your <span className="whitespace-nowrap">E-Invoicing</span> Process </>}
                        accent="Working After Go-Live"
                        intro="E-invoicing operations need ongoing attention as processes, interfaces and specifications evolve."
                        primary={{ label: "Discuss your e-invoicing support needs", href: "/contact/" }}
                        secondary={{ label: "See what support covers", href: "#support" }}
                    />
                }
            >
                <Breaks />
                <Chain />
                <Board />
                <Triage />
                <Escalation />
                <Transition />
                <Industries {...INDUSTRY_PANELS} bg="bg-white" />
                <RelatedServices items={RELATED} bg="bg-[#F3F6F9]" lead="Support builds on a working integration. These services cover getting there." />
                <Faq items={FAQ} bg="bg-white" />
            </StickyHero>
            <PageCta stacked
                title="Discuss Your E-Invoicing Support Needs."
                description="Tell us your ERP, your provider and where invoices get stuck today. We will propose a support scope with clear owners."
                ctaLabel="Book a Consultation"
                href="/contact/"
            />
            <Footer />
        </div>
    );
}
