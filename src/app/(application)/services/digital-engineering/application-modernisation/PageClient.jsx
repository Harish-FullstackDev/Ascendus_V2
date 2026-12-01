"use client";

import Navbar from "@/components/Navbar/Navbar";
import Footer from "@/components/Footer/Footer";
import StickyHero from "@/components/CommonComponents/StickyHero";
import PageCta from "@/components/CommonComponents/PageCta";
import { Faq, HeroBackground, HeroText, RelatedServices } from "@/components/Services/DigitalEngineering/Common";
import { Assessment, Challenges, Offerings, Phased } from "@/components/Services/AppModernisation/Sections";
import { Continuity, FAQ, Industries, RELATED, Stack } from "@/components/Services/AppModernisation/More";
import heroBg from "@/assets/Services/AmazonWebServices/best-cloud.webp";

// Application Modernisation (playbook section 52), on the standard service
// page template. One example runs through it: a warehouse management
// application built in-house in 2009 that three warehouses still depend on.
export default function PageClient() {
    return (
        <div className="flex min-h-screen flex-col bg-white font-switzer">
            <Navbar />
            <StickyHero
                background={<HeroBackground src={heroBg} position="object-[50%_50%]" />}
                overlay={
                    <HeroText
                        crumb="Application Modernisation"
                        title="Modernise Legacy Applications "
                        accent="Without Losing Sight of Continuity"
                        intro="Legacy applications may be costly to maintain, difficult to integrate and slow to change. We assess every module first, then modernise in phases while the business keeps running."
                        primary={{ label: "Assess your modernisation options", href: "/contact/" }}
                        secondary={{ label: "See a module-by-module assessment", href: "#assessment" }}
                    />
                }
            >
                <Challenges />
                <Assessment />
                <Offerings />
                <Phased />
                <Stack />
                <Industries />
                <Continuity />
                <RelatedServices items={RELATED} lead="Modernisation touches integration, hosting and testing. These services cover them." />
                <Faq items={FAQ} />
            </StickyHero>
            <PageCta stacked
                title="Assess Your Modernisation Options."
                description="Tell us about the application nobody wants to touch. We will show you what to keep, what to change and in what order."
                ctaLabel="Book a Consultation"
                href="/contact/"
            />
            <Footer />
        </div>
    );
}
