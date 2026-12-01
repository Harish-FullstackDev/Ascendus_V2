"use client";

import Navbar from "@/components/Navbar/Navbar";
import Footer from "@/components/Footer/Footer";
import StickyHero from "@/components/CommonComponents/StickyHero";
import PageCta from "@/components/CommonComponents/PageCta";
import { HeroBackground, HeroText } from "@/components/Services/DigitalEngineering/Common";
import { AfterLaunch, Discovery, MvpCut, Tenancy } from "@/components/Services/SaasDevelopment/Sections";
import { Capabilities, Releases, Roadmap, TenantConsole } from "@/components/Services/SaasDevelopment/More";
import heroBg from "@/assets/Services/GrowWithSap/who-for-bg.webp";

// One example product runs down the page: a supplier onboarding platform sold
// to procurement teams. Middle sections alternate white / #F3F6F9.
export default function PageClient() {
    return (
        <div className="flex min-h-screen flex-col bg-white font-switzer">
            <Navbar />
            <StickyHero
                background={<HeroBackground src={heroBg} position="object-[50%_40%]" />}
                overlay={
                    <HeroText
                        crumb="SaaS Development"
                        title="Build a SaaS platform with "
                        accent="the foundations to grow"
                        intro="SaaS products need architecture, user and tenant management, security, analytics and continuous releases. We shape the product and its foundations together."
                        primary={{ label: "Explore your SaaS product idea", href: "/contact/" }}
                        secondary={{ label: "See the foundations", href: "#foundations" }}
                    />
                }
            >
                <MvpCut />
                <AfterLaunch />
                <Tenancy />
                <Discovery />
                <TenantConsole />
                <Releases />
                <Capabilities />
                <Roadmap />
            </StickyHero>
            <PageCta stacked
                title="Explore Your SaaS Product Idea."
                description="Bring the idea and who it is for. We will help you find the smallest version worth building and the foundations it needs."
                ctaLabel="Scope a Digital Engineering Project"
                href="/contact/"
            />
            <Footer />
        </div>
    );
}
