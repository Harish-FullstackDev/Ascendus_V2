"use client";

import Navbar from "@/components/Navbar/Navbar";
import Footer from "@/components/Footer/Footer";
import StickyHero from "@/components/CommonComponents/StickyHero";
import PageCta from "@/components/CommonComponents/PageCta";
import { Faq, HeroBackground, HeroText, RelatedServices } from "@/components/Services/DigitalEngineering/Common";
import { Industries } from "@/components/Services/ApiIntegration/More";
import { Coverage, Engagement, Problems, TeamsSharePoint, ToolsAround, WhoItHelps } from "@/components/Services/Microsoft365/Sections";
import { FAQ, INDUSTRY_TEAMS, RELATED } from "@/components/Services/Microsoft365/More";
import heroBg from "@/assets/Careers/collaborative-teams.webp";

// Microsoft 365 (playbook section 37), on the standard service page template.
export default function PageClient() {
    return (
        <div className="flex min-h-screen flex-col bg-white font-switzer">
            <Navbar />
            <StickyHero
                background={<HeroBackground src={heroBg} position="object-[50%_40%]" />}
                overlay={
                    <HeroText
                        parent={{ label: "Microsoft & Cloud Solutions", href: "/services/microsoft/" }}
                        crumb="Microsoft 365"
                        title="Help Your Teams Work Together with "
                        accent="Better Structure and Control"
                        intro="Productivity platforms create value when collaboration, information management and security reflect how people work."
                        primary={{ label: "Discuss your Microsoft 365 environment", href: "/contact/" }}
                        secondary={{ label: "See what we cover", href: "#what-we-cover" }}
                    />
                }
            >
                <Problems />
                <Coverage />
                <TeamsSharePoint />
                <Engagement />
                <ToolsAround />
                <WhoItHelps />
                <Industries {...INDUSTRY_TEAMS} bg="bg-white" />
                <RelatedServices items={RELATED} lead="Microsoft 365 sits at the centre of your Microsoft landscape. These services cover the rest of it." />
                <Faq items={FAQ} />
            </StickyHero>
            <PageCta stacked
                title="Discuss Your Microsoft 365 Environment."
                description="Tell us how your teams work today, and we will show you where structure and control will help most."
                ctaLabel="Book a Consultation"
                href="/contact/"
            />
            <Footer />
        </div>
    );
}
