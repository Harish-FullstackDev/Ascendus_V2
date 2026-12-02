"use client";

import Navbar from "@/components/Navbar/Navbar";
import Footer from "@/components/Footer/Footer";
import StickyHero from "@/components/CommonComponents/StickyHero";
import PageCta from "@/components/CommonComponents/PageCta";
import { Faq, HeroBackground, HeroText, RelatedServices } from "@/components/Services/DigitalEngineering/Common";
import { Industries } from "@/components/Services/AppModernisation/More";
import { Engagement, Platforms, ShapeTheMove, Stalls, WorkloadRoute } from "@/components/Services/Azure/Sections";
import { FAQ, INDUSTRY_WORKLOADS, RELATED } from "@/components/Services/Azure/More";
import heroBg from "@/assets/Services/Azure/hero.webp";

// Microsoft Azure (playbook section 36), on the standard service page template.
export default function PageClient() {
    return (
        <div className="flex min-h-screen flex-col bg-white font-switzer">
            <Navbar />
            <StickyHero
                background={<HeroBackground src={heroBg} position="object-[50%_60%]" />}
                overlay={
                    <HeroText
                        parent={{ label: "Microsoft & Cloud Solutions", href: "/services/microsoft/" }}
                        crumb="Microsoft Azure"
                        title="Build a Cloud Foundation for "
                        accent="Resilience, Scale and Innovation"
                        intro="Cloud adoption should be driven by workload needs, security, resilience, cost and operating readiness."
                        primary={{ label: "Assess your Azure opportunities", href: "/contact/" }}
                        secondary={{ label: "Explore Microsoft solutions", href: "/services/microsoft/" }}
                    />
                }
            >
                <WorkloadRoute />
                <Stalls />
                <ShapeTheMove />
                <Platforms />
                <Industries {...INDUSTRY_WORKLOADS} bg="bg-white" />
                <Engagement />
                <RelatedServices items={RELATED} bg="bg-white" lead="Azure work usually connects to the rest of your Microsoft landscape. These services cover it." />
                <Faq items={FAQ} bg="bg-[#F3F6F9]" />
            </StickyHero>
            <PageCta stacked
                title="Assess Your Azure Opportunities."
                description="Tell us which workloads worry you most. We will show you what a readiness review would look at first."
                ctaLabel="Book a Consultation"
                href="/contact/"
            />
            <Footer />
        </div>
    );
}
