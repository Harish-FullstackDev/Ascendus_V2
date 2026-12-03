"use client";

import Navbar from "@/components/Navbar/Navbar";
import Footer from "@/components/Footer/Footer";
import StickyHero from "@/components/CommonComponents/StickyHero";
import PageCta from "@/components/CommonComponents/PageCta";
import { Faq, HeroBackground, HeroText, RelatedServices } from "@/components/Services/DigitalEngineering/Common";
import { Industries } from "@/components/Services/AppModernisation/More";
import { Activities, CommonLanguage, Friction, Measures, Redesigned, RootCause } from "@/components/Services/ProcessOptimisation/Sections";
import { FAQ, INDUSTRIES, RELATED } from "@/components/Services/ProcessOptimisation/More";
import heroBg from "@/assets/Services/SapTm/process-flow.webp";

// Business Process Optimisation (playbook section 55).
export default function PageClient() {
    return (
        <div className="flex min-h-screen flex-col bg-white font-switzer">
            <Navbar />
            <StickyHero
                background={<HeroBackground src={heroBg} position="object-[60%_55%]" />}
                overlay={
                    <HeroText
                        parent={{ label: "Digital Transformation", href: "/services/digital-transformation/" }}
                        crumb="Business Process Optimisation"
                        title="Remove Process Friction "
                        accent="Before Automating It"
                        intro="Sustainable improvement starts by understanding how work moves across departments and where decisions are delayed."
                        primary={{ label: "Review a business process with us", href: "/contact/" }}
                        secondary={{ label: "See the invoice, step by step", href: "#invoice" }}
                    />
                }
            >
                <Friction />
                <RootCause />
                <Activities />
                <Redesigned />
                <Measures />
                <CommonLanguage />
                <Industries {...INDUSTRIES} bg="bg-white" />
                <RelatedServices items={RELATED} bg="bg-[#F3F6F9]" lead="Process work rarely ends with the map. These services take the target process further." />
                <Faq items={FAQ} bg="bg-white" />
            </StickyHero>
            <PageCta stacked
                title="Review a Business Process with Us."
                description="Bring one process that causes friction. We will map it and show you where to start."
                ctaLabel="Book a Consultation"
                href="/contact/"
            />
            <Footer />
        </div>
    );
}
