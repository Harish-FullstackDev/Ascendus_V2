"use client";

import Navbar from "@/components/Navbar/Navbar";
import Footer from "@/components/Footer/Footer";
import StickyHero from "@/components/CommonComponents/StickyHero";
import PageCta from "@/components/CommonComponents/PageCta";
import { Faq, HeroBackground, HeroText, RelatedServices } from "@/components/Services/DigitalEngineering/Common";
import { Challenges, Journeys, LiveStatus, Offerings } from "@/components/Services/WebApplications/Sections";
import { FAQ, Industries, RELATED, Responsive, Sprints } from "@/components/Services/WebApplications/More";
import heroBg from "@/assets/Services/WebApplications/hero.webp";

// Web Application Development (playbook section 48), on the standard service
// page template. One example runs through it: a customer order portal for a
// building materials distributor.
export default function PageClient() {
    return (
        <div className="flex min-h-screen flex-col bg-white font-switzer">
            <Navbar />
            <StickyHero
                background={<HeroBackground src={heroBg} position="object-[50%_50%]" />}
                overlay={
                    <HeroText
                        crumb="Web Application Development"
                        title="Create Web Applications That "
                        accent="Improve How Work Gets Done"
                        intro="A web application should simplify a process, give users the right information and integrate with supporting systems. We start from the journeys, then choose the technology."
                        primary={{ label: "Discuss your web application", href: "/contact/" }}
                        secondary={{ label: "See it by role", href: "#journeys" }}
                    />
                }
            >
                <Challenges />
                <Journeys />
                <Offerings />
                <LiveStatus />
                <Responsive />
                <Industries />
                <Sprints />
                <RelatedServices items={RELATED} lead="A web application is often one part of a wider change. These services cover the rest." />
                <Faq items={FAQ} />
            </StickyHero>
            <PageCta stacked
                title="Discuss Your Web Application."
                description="Tell us which questions fill your inbox. We will show you which ones a web application could answer."
                ctaLabel="Book a Consultation"
                href="/contact/"
            />
            <Footer />
        </div>
    );
}
