"use client";

import Navbar from "@/components/Navbar/Navbar";
import Footer from "@/components/Footer/Footer";
import StickyHero from "@/components/CommonComponents/StickyHero";
import PageCta from "@/components/CommonComponents/PageCta";
import { Faq, HeroBackground, HeroText, RelatedServices } from "@/components/Services/DigitalEngineering/Common";
import { Industries, Lifecycle } from "@/components/Services/EnterpriseApplications/More";
import { Blocks, Challenges, DataRoute, Tools } from "@/components/Services/PowerBi/Sections";
import { ENGAGEMENT, FAQ, INDUSTRY_VIEWS, KpiAgreement, RELATED } from "@/components/Services/PowerBi/More";
import heroBg from "@/assets/Services/PowerBi/hero.webp";

// Power BI & Business Analytics (playbook section 38), on the standard service
// page template. One example runs through it: gross margin, reported three
// ways until it is agreed once and built on one model.
export default function PageClient() {
    return (
        <div className="flex min-h-screen flex-col bg-white font-switzer">
            <Navbar />
            <StickyHero
                background={<HeroBackground src={heroBg} position="object-[50%_50%]" />}
                overlay={
                    <HeroText
                        parent={{ label: "Microsoft & Cloud Solutions", href: "/services/microsoft/" }}
                        crumb="Power BI & Business Analytics"
                        title="Give Business Leaders a "
                        accent="Clearer View of Performance"
                        intro="Executives need trusted measures and timely insight, not dashboards that reproduce inconsistent spreadsheets."
                        primary={{ label: "Discuss your Power BI reporting priorities", href: "/contact/" }}
                        secondary={{ label: "See what we build", href: "#building-blocks" }}
                    />
                }
            >
                <DataRoute />
                <Challenges />
                <Blocks />
                <Tools />
                <KpiAgreement />
                <Lifecycle {...ENGAGEMENT} bg="bg-[#F3F6F9]" numbered={false} />
                <Industries {...INDUSTRY_VIEWS} bg="bg-white" />
                <RelatedServices items={RELATED} lead="Reporting draws on the rest of your Microsoft landscape. These services cover it." />
                <Faq items={FAQ} />
            </StickyHero>
            <PageCta stacked
                title="Discuss Your Power BI Reporting Priorities."
                description="Bring the packs your leaders rely on today. We will show you where the numbers disagree and how one model fixes it."
                ctaLabel="Book a Consultation"
                href="/contact/"
            />
            <Footer />
        </div>
    );
}
