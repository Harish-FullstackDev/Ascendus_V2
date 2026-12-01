"use client";

import Navbar from "@/components/Navbar/Navbar";
import Footer from "@/components/Footer/Footer";
import StickyHero from "@/components/CommonComponents/StickyHero";
import PageCta from "@/components/CommonComponents/PageCta";
import { Faq, HeroBackground, HeroText, RelatedServices } from "@/components/Services/DigitalEngineering/Common";
import { Access, Challenges, Offerings, Ownership } from "@/components/Services/EnterpriseApplications/Sections";
import { Architecture, FAQ, Industries, Lifecycle, RELATED } from "@/components/Services/EnterpriseApplications/More";
import heroBg from "@/assets/Careers/careers-hero.webp";

// Enterprise Application Development (playbook section 45), on the standard
// service page template. One example runs through it: onboarding a new joiner
// across HR, IT, Facilities, Payroll and the line manager.
export default function PageClient() {
    return (
        <div className="flex min-h-screen flex-col bg-white font-switzer">
            <Navbar />
            <StickyHero
                background={<HeroBackground src={heroBg} position="object-[60%_50%]" />}
                overlay={
                    <HeroText
                        crumb="Enterprise Application Development"
                        title="Connect Enterprise Workflows with "
                        accent="Purpose-Built Applications"
                        intro="Enterprise applications must fit systems, user roles, security and business processes. We design around how your organisation actually works, then connect it end to end."
                        primary={{ label: "Discuss an enterprise application", href: "/contact/" }}
                        secondary={{ label: "See who owns what", href: "#ownership" }}
                    />
                }
            >
                <Challenges />
                <Ownership />
                <Offerings />
                <Access />
                <Architecture />
                <Industries />
                <Lifecycle />
                <RelatedServices items={RELATED} lead="Enterprise applications sit among your other systems. These services connect and protect them." />
                <Faq items={FAQ} />
            </StickyHero>
            <PageCta stacked
                title="Discuss an Enterprise Application."
                description="Bring one process that crosses departments. We will show you where it waits and how one application could carry it."
                ctaLabel="Book a Consultation"
                href="/contact/"
            />
            <Footer />
        </div>
    );
}
