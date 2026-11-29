"use client";

import Navbar from "@/components/Navbar/Navbar";
import Footer from "@/components/Footer/Footer";
import StickyHero from "@/components/CommonComponents/StickyHero";
import PageCta from "@/components/CommonComponents/PageCta";

import Hero from "@/components/Services/Microsoft365/Hero";
import HeroText from "@/components/Services/Microsoft365/HeroText";
import M365Overview from "@/components/Services/Microsoft365/M365Overview";
import M365Challenges from "@/components/Services/Microsoft365/M365Challenges";
import M365Approach from "@/components/Services/Microsoft365/M365Approach";
import M365Capabilities from "@/components/Services/Microsoft365/M365Capabilities";

const page = () => {
    return (
        <div className="flex min-h-screen flex-col bg-white font-switzer">
            <Navbar />

            <StickyHero background={<Hero />} overlay={<HeroText />}>
                <M365Overview />
                <M365Challenges />
                <M365Approach />
                <M365Capabilities />
            </StickyHero>

            <PageCta
                title="Discuss Your Microsoft 365 Environment."
                description="Tell us how your teams work today, and we will show you where structure and control will help most."
                ctaLabel="Book a Consultation"
                href="/contact/"
            />
            <Footer />
        </div>
    );
};

export default page;
