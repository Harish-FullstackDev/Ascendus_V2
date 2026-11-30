"use client";

import Navbar from "@/components/Navbar/Navbar";
import Footer from "@/components/Footer/Footer";
import StickyHero from "@/components/CommonComponents/StickyHero";
import PageCta from "@/components/CommonComponents/PageCta";
import { Capabilities, CleanCore, HeroBackground, HeroText, Matrix, Statement } from "@/components/Services/SapBtp/Sections";
import { DeliveryRoute, MarketBand } from "@/components/Services/SapBtp/More";
import "@/components/Services/SapBtp/sap-btp.css";

// Middle sections alternate white / #F3F6F9; only the hero, CTA and footer
// are dark.
export default function PageClient() {
    return (
        <div className="flex min-h-screen flex-col bg-white font-switzer">
            <Navbar />
            <StickyHero background={<HeroBackground />} overlay={<HeroText />}>
                <Statement />
                <CleanCore />
                <MarketBand />
                <Matrix />
                <DeliveryRoute />
                <Capabilities />
            </StickyHero>
            <PageCta
                title="Explore an SAP BTP Use Case."
                description="Bring one process problem. We will show where BTP could help, and where it would only add complexity."
                ctaLabel="Book a Consultation"
                href="/contact/"
            />
            <Footer />
        </div>
    );
}
