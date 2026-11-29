"use client";

import { Layers, Network, LifeBuoy } from "lucide-react";
import Navbar from "@/components/Navbar/Navbar";
import Footer from "@/components/Footer/Footer";
import StickyHero from "@/components/CommonComponents/StickyHero";
import PageCta from "@/components/CommonComponents/PageCta";
import { Capabilities, CleanCore, HeroBackground, HeroText, Matrix, Statement } from "@/components/Sample/SapBtp/Sections";
import { DeliveryRoute, MarketBand } from "@/components/Sample/SapBtp/More";
import RelatedServices from "@/components/Sample/shared/RelatedServices";
import "@/components/Sample/SapBtp/sap-btp.css";

// Related services: copy from playbook sections 21, 14 and 17.
const RELATED = [
    {
        icon: Network,
        title: "SAP Integration",
        desc: "Connect SAP with the systems that run your business: finance, procurement, customer, logistics and external platforms.",
        href: "/services/sap/integration/",
    },
    {
        icon: Layers,
        title: "SAP S/4HANA Transformation",
        desc: "An S/4HANA programme is a business transformation decision, not simply a technical upgrade.",
        href: "/services/sap/s4hana-transformation/",
    },
    {
        icon: LifeBuoy,
        title: "SAP Application Management",
        desc: "Keep your SAP environment aligned with business operations after go-live.",
        href: "/services/sap/application-management/",
    },
];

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
                <RelatedServices
                    title="Related "
                    highlight="SAP services"
                    intro="BTP rarely works alone. These are the services it most often sits beside."
                    cards={RELATED}
                />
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
