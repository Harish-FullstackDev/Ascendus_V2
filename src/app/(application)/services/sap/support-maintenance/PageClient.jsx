"use client";

import Navbar from "@/components/Navbar/Navbar";
import Footer from "@/components/Footer/Footer";
import StickyHero from "@/components/CommonComponents/StickyHero";
import PageCta from "@/components/CommonComponents/PageCta";
import { Coverage, HeroBackground, HeroText, Problems } from "@/components/Services/SapSupport/Sections";
import { EngagementModels, Governance } from "@/components/Services/SapSupport/More";
import Process from "@/components/Services/SapSupport/Process";
import { Statement } from "@/components/Services/SapBtp/Sections";

// Middle sections alternate white / #F3F6F9; only the hero, CTA and footer
// are dark.
export default function PageClient() {
    return (
        <div className="flex min-h-screen flex-col bg-white font-switzer">
            <Navbar />
            <StickyHero background={<HeroBackground />} overlay={<HeroText />}>
                <Statement
                    text="When SAP processes are disrupted, finance, procurement, supply chain and operations can be affected."
                    accent="finance,"
                />
                <Problems />
                <Process />
                <Coverage />
                <EngagementModels />
                <Governance />
            </StickyHero>
            <PageCta
                title="Talk to an SAP Support Specialist."
                description="Tell us what keeps coming back in your SAP environment, and we will show you where structure will help first."
                ctaLabel="Discuss Your SAP Support Requirements"
                href="/contact/"
            />
            <Footer />
        </div>
    );
}
