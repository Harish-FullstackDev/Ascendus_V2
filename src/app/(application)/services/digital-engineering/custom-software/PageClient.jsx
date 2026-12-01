"use client";

import Navbar from "@/components/Navbar/Navbar";
import Footer from "@/components/Footer/Footer";
import StickyHero from "@/components/CommonComponents/StickyHero";
import PageCta from "@/components/CommonComponents/PageCta";
import { HeroBackground, HeroText, PackageGap, Workaround } from "@/components/Services/CustomSoftware/Sections";
import Blueprint from "@/components/Services/CustomSoftware/Blueprint";
import { BuildLog, Connections, FirstConversation, Governance, Releases } from "@/components/Services/CustomSoftware/More";
import "@/components/Services/CustomSoftware/custom-software.css";

// One example runs down the page: a purchase request process that has
// outgrown its tools. Middle sections alternate white / #F3F6F9; only the
// hero, CTA and footer are dark.
export default function PageClient() {
    return (
        <div className="flex min-h-screen flex-col bg-white font-switzer">
            <Navbar />
            <StickyHero background={<HeroBackground />} overlay={<HeroText />}>
                <PackageGap />
                <Workaround />
                <Blueprint />
                <BuildLog />
                <Connections />
                <Governance />
                <Releases />
                <FirstConversation />
            </StickyHero>
            <PageCta stacked
                title="Scope Your Custom Software Requirement."
                description="Bring one process that runs on workarounds. We will show you what a first release could look like."
                ctaLabel="Scope a Digital Engineering Project"
                href="/contact/"
            />
            <Footer />
        </div>
    );
}
