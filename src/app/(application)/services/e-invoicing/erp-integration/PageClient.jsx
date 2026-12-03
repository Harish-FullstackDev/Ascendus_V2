"use client";

import Navbar from "@/components/Navbar/Navbar";
import Footer from "@/components/Footer/Footer";
import StickyHero from "@/components/CommonComponents/StickyHero";
import PageCta from "@/components/CommonComponents/PageCta";
import { Faq, HeroBackground, HeroText, RelatedServices } from "@/components/Services/DigitalEngineering/Common";
import { IndustryCards } from "@/components/Services/MicrosoftSecurity/Sections";
import { BreaksDown, Connected, FAQ, INDUSTRIES, Protected, RELATED, Scale, WhatChanges } from "@/components/Services/ErpEInvoicing/Sections";
import heroBg from "@/assets/Services/EInvoicing/hero-bg.webp";

const PARENT = { label: "E-Invoicing", href: "/services/e-invoicing/" };

// ERP E-Invoicing Integration, on the standard service page template.
export default function PageClient() {
    return (
        <div className="flex min-h-screen flex-col bg-white font-switzer">
            <Navbar />
            <StickyHero
                background={<HeroBackground src={heroBg} />}
                overlay={
                    <HeroText
                        parent={PARENT}
                        crumb="ERP E-Invoicing Integration"
                        title="Connect Your ERP To The "
                        accent="E-Invoicing Process"
                        intro="E-invoicing must work with systems that create, approve, send and record invoices across entities, invoice types and data sources."
                        primary={{ label: "Review your ERP integration requirements", href: "/contact/" }}
                        secondary={{ label: "E-Invoicing overview", href: "/services/e-invoicing/" }}
                    />
                }
            >
                <Connected />
                <Protected />
                <BreaksDown />
                <WhatChanges />
                <IndustryCards {...INDUSTRIES} bg="bg-[#F3F6F9]" />
                <Scale />
                <RelatedServices items={RELATED} bg="bg-[#F3F6F9]" />
                <Faq items={FAQ} bg="bg-white" />
            </StickyHero>
            <PageCta
                title="Discuss Your ERP E-Invoicing Integration."
                description="Bring the systems that create and approve your invoices. We will show you where the data breaks and how one flow could carry it."
                ctaLabel="Book a Consultation"
                href="/contact/"
            />
            <Footer />
        </div>
    );
}
