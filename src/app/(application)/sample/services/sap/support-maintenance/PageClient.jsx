"use client";

import { ArrowRightLeft, Layers, LifeBuoy } from "lucide-react";
import Navbar from "@/components/Navbar/Navbar";
import Footer from "@/components/Footer/Footer";
import StickyHero from "@/components/CommonComponents/StickyHero";
import PageCta from "@/components/CommonComponents/PageCta";
import { Coverage, HeroBackground, HeroText, Problems } from "@/components/Sample/SapSupport/Sections";
import { EngagementModels, Governance, WhyAscendus } from "@/components/Sample/SapSupport/More";
import Process from "@/components/Sample/SapSupport/Process";
import { Statement } from "@/components/Sample/SapBtp/Sections";
import RelatedServices from "@/components/Sample/shared/RelatedServices";

// Related services: copy from playbook sections 17, 16 and 14.
const RELATED = [
    {
        icon: LifeBuoy,
        title: "SAP Application Management",
        desc: "After go-live, SAP must keep supporting daily operations, regulatory change and evolving business needs.",
        href: "/services/sap/application-management/",
    },
    {
        icon: ArrowRightLeft,
        title: "SAP Migration & System Conversion",
        desc: "Move your SAP environment with a clearer plan across data, custom code, integrations and continuity.",
        href: "/services/sap/migration-conversion/",
    },
    {
        icon: Layers,
        title: "SAP S/4HANA Transformation",
        desc: "An S/4HANA programme is a business transformation decision, not simply a technical upgrade.",
        href: "/services/sap/s4hana-transformation/",
    },
];

// Middle sections alternate white / #F3F6F9, with one fixed-photo section;
// only the hero, CTA and footer are dark.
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
                <WhyAscendus />
                <RelatedServices
                    title="Related "
                    highlight="SAP services"
                    intro="When support is part of a bigger change, these are the services that usually come next."
                    cards={RELATED}
                />
            </StickyHero>
            <PageCta
                title="Talk to an SAP Support Specialist."
                description="Tell us what keeps coming back in your SAP environment, and we will show you where structure will help first."
                ctaLabel="Book a Consultation"
                href="/contact/"
            />
            <Footer />
        </div>
    );
}
