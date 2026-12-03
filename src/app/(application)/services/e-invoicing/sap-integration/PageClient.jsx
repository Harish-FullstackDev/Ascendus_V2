"use client";

import Navbar from "@/components/Navbar/Navbar";
import Footer from "@/components/Footer/Footer";
import StickyHero from "@/components/CommonComponents/StickyHero";
import PageCta from "@/components/CommonComponents/PageCta";
import { Faq, HeroBackground, HeroText, RelatedServices } from "@/components/Services/DigitalEngineering/Common";
import { Industries } from "@/components/Services/EnterpriseApplications/More";
import { Breaks, Decisions, Establish, Frameworks, Freezes, Payload, Route, Stages } from "@/components/Services/SapEInvoicing/Sections";
import { FAQ, INDUSTRY_PANELS, RELATED } from "@/components/Services/SapEInvoicing/More";
import heroBg from "@/assets/Services/SapConversionEccToS4hana/why-switch.webp";

// SAP E-Invoicing Integration (playbook section 30).
export default function PageClient() {
    return (
        <div className="flex min-h-screen flex-col bg-white font-switzer">
            <Navbar />
            <StickyHero
                background={<HeroBackground src={heroBg} position="object-[70%_50%]" />}
                overlay={
                    <HeroText
                        parent={{ label: "E-Invoicing", href: "/services/e-invoicing/" }}
                        crumb="SAP E-Invoicing Integration"
                        title={<>Connect SAP Invoicing Processes to the </>}
                        accent={<>Required <span className="whitespace-nowrap">E-Invoicing</span> Framework</>}
                        intro="For SAP users, readiness depends on billing, tax determination, master data, output management and external integration working together."
                        primary={{ label: "Discuss SAP e-invoicing integration", href: "/contact/" }}
                        secondary={{ label: "See ERP e-invoicing integration", href: "/services/e-invoicing/erp-integration" }}
                    />
                }
            >
                <Stages />
                <Breaks />
                <Payload />
                <Establish />
                <Frameworks />
                <Decisions />
                <Freezes />
                <Industries {...INDUSTRY_PANELS} bg="bg-[#F3F6F9]" />
                <Route />
                <RelatedServices items={RELATED} bg="bg-[#F3F6F9]" lead="SAP integration is one part of e-invoicing. These services cover the frameworks and life after go-live." />
                <Faq items={FAQ} bg="bg-white" />
            </StickyHero>
            <PageCta stacked
                title="Discuss SAP E-Invoicing Integration."
                description="Tell us your SAP release, your billing setup and the countries you invoice in. We will map the invoice path and the gaps to close first."
                ctaLabel="Book a Consultation"
                href="/contact/"
            />
            <Footer />
        </div>
    );
}
