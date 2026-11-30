"use client";

import Navbar from "@/components/Navbar/Navbar";
import Footer from "@/components/Footer/Footer";
import StickyHero from "@/components/CommonComponents/StickyHero";
import PageCta from "@/components/CommonComponents/PageCta";
import { Chapters, HeroBackground, HeroText, Landscape, Problems } from "@/components/Services/SapOverview/Sections";

// Middle sections alternate white / #F3F6F9; only the hero, CTA and footer
// are dark.
export default function PageClient() {
    return (
        <div className="flex min-h-screen flex-col bg-white font-switzer">
            <Navbar />
            <StickyHero background={<HeroBackground />} overlay={<HeroText />}>
                <Problems />
                <Chapters />
                <Landscape />
            </StickyHero>
            <PageCta
                title="Discuss Your SAP Requirements."
                description="Tell us what needs to improve, from one support backlog to a full S/4HANA programme. We will help frame the next step."
                ctaLabel="Discuss Your SAP Requirements"
                href="/contact/"
            />
            <Footer />
        </div>
    );
}
