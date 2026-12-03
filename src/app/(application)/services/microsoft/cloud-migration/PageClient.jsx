"use client";

import Navbar from "@/components/Navbar/Navbar";
import Footer from "@/components/Footer/Footer";
import StickyHero from "@/components/CommonComponents/StickyHero";
import PageCta from "@/components/CommonComponents/PageCta";
import { Faq, HeroBackground, HeroText, RelatedServices } from "@/components/Services/DigitalEngineering/Common";
import { Industries } from "@/components/Services/EnterpriseApplications/More";
import { AfterTheMove, Problems, Route, Tools, Waves } from "@/components/Services/CloudMigration/Sections";
import { FAQ, INDUSTRIES, RELATED } from "@/components/Services/CloudMigration/More";
import heroBg from "@/assets/Services/CloudMigration/hero.webp";

// Cloud Migration & Management (playbook section 41), on the standard service
// page template.
export default function PageClient() {
    return (
        <div className="flex min-h-screen flex-col bg-white font-switzer">
            <Navbar />
            <StickyHero
                background={<HeroBackground src={heroBg} position="object-[70%_50%]" />}
                overlay={
                    <HeroText
                        parent={{ label: "Microsoft & Cloud Solutions", href: "/services/microsoft/" }}
                        crumb="Cloud Migration & Management"
                        title="Move Workloads with a Plan for "
                        accent="What Comes After Migration"
                        intro="Migration is not complete when workloads move. Security, performance, cost, backup, monitoring and ownership matter after transition."
                        primary={{ label: "Plan your cloud migration", href: "/contact/" }}
                        secondary={{ label: "See the route", href: "#route" }}
                    />
                }
            >
                <Problems />
                <Route />
                <Waves />
                <Tools />
                <AfterTheMove />
                <Industries {...INDUSTRIES} bg="bg-[#F3F6F9]" />
                <RelatedServices items={RELATED} bg="bg-white" lead="A migration touches the rest of your landscape. These services cover what sits around it." />
                <Faq items={FAQ} bg="bg-[#F3F6F9]" />
            </StickyHero>
            <PageCta stacked
                title="Plan Your Cloud Migration."
                description="Tell us which workloads you want to move. We will show you what discovery would look at first."
                ctaLabel="Book a Consultation"
                href="/contact/"
            />
            <Footer />
        </div>
    );
}
