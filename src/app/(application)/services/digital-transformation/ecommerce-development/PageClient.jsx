"use client";

import Navbar from "@/components/Navbar/Navbar";
import Footer from "@/components/Footer/Footer";
import StickyHero from "@/components/CommonComponents/StickyHero";
import PageCta from "@/components/CommonComponents/PageCta";
import { Faq, HeroBackground, HeroText, RelatedServices } from "@/components/Services/DigitalEngineering/Common";
import { IndustryCards } from "@/components/Services/MicrosoftSecurity/Sections";
import { Blueprint, BuyersDrop, Checkout, FAQ, INDUSTRIES, OneOrder, Platforms, ProductRecord, RELATED, SoldOnline } from "@/components/Services/EcommerceDevelopment/Sections";
import heroBg from "@/assets/Services/WebApplications/hero.webp";

const PARENT = { label: "Digital Transformation", href: "/services/digital-transformation/" };

// E-Commerce Development, on the standard service page template.
export default function PageClient() {
    return (
        <div className="flex min-h-screen flex-col bg-white font-switzer">
            <Navbar />
            <StickyHero
                background={<HeroBackground src={heroBg} />}
                overlay={
                    <HeroText
                        parent={PARENT}
                        crumb="E-Commerce Development"
                        title="Create Commerce Experiences "
                        accent="Connected to Your Operations"
                        intro="Commerce platforms must connect product information, customer journeys, payments, fulfilment, inventory and finance."
                        primary={{ label: "Discuss your e-commerce requirements", href: "/contact/" }}
                        secondary={{ label: "See an order that breaks", href: "#sold-online" }}
                    />
                }
            >
                <SoldOnline />
                <Blueprint />
                <ProductRecord />
                <OneOrder />
                <Checkout />
                <BuyersDrop />
                <Platforms />
                <IndustryCards {...INDUSTRIES} bg="bg-[#F3F6F9]" />
                <RelatedServices items={RELATED} bg="bg-white" />
                <Faq items={FAQ} bg="bg-[#F3F6F9]" />
            </StickyHero>
            <PageCta stacked
                title="Discuss Your E-Commerce Requirements."
                description="Tell us how you sell today and where orders break. We will help shape platform, integration and scope."
                ctaLabel="Request a Consultation"
                href="/contact/"
            />
            <Footer />
        </div>
    );
}
