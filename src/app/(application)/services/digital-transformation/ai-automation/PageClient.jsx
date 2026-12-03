"use client";

import Navbar from "@/components/Navbar/Navbar";
import Footer from "@/components/Footer/Footer";
import StickyHero from "@/components/CommonComponents/StickyHero";
import PageCta from "@/components/CommonComponents/PageCta";
import { Faq, HeroBackground, HeroText, RelatedServices } from "@/components/Services/DigitalEngineering/Common";
import { Industries } from "@/components/Services/EnterpriseApplications/More";
import { DataReady, PilotToProduction, Platforms, Spending, TwoPaths, UseCases } from "@/components/Services/AiAutomation/Sections";
import { FAQ, INDUSTRIES, RELATED } from "@/components/Services/AiAutomation/More";
import heroBg from "@/assets/Services/AiAutomation/hero.webp";

// AI & Intelligent Automation (playbook section 58).
export default function PageClient() {
    return (
        <div className="flex min-h-screen flex-col bg-white font-switzer">
            <Navbar />
            <StickyHero
                background={<HeroBackground src={heroBg} position="object-[70%_50%]" />}
                overlay={
                    <HeroText
                        parent={{ label: "Digital Transformation", href: "/services/digital-transformation/" }}
                        crumb="AI & Intelligent Automation"
                        title="Move from AI Experimentation to "
                        accent="Governed Business Value"
                        intro="AI initiatives need a defined business case, usable data, integration, governance and human oversight."
                        primary={{ label: "Identify an AI or automation use case", href: "/contact/" }}
                        secondary={{ label: "See one document, two paths", href: "#two-paths" }}
                    />
                }
            >
                <Spending />
                <UseCases />
                <TwoPaths />
                <DataReady />
                <Platforms />
                <PilotToProduction />
                <Industries {...INDUSTRIES} bg="bg-white" />
                <RelatedServices items={RELATED} bg="bg-[#F3F6F9]" lead="AI and automation depend on the process, the data and the platform around them. These services cover each." />
                <Faq items={FAQ} bg="bg-white" />
            </StickyHero>
            <PageCta stacked
                title="Identify an AI or Automation Use Case."
                description="Start with a measurable process problem. We will check it against data readiness, system fit and a clear measure of return."
                ctaLabel="Book a Consultation"
                href="/contact/"
            />
            <Footer />
        </div>
    );
}
