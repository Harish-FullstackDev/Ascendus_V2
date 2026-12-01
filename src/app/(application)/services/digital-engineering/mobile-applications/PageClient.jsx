"use client";

import Navbar from "@/components/Navbar/Navbar";
import Footer from "@/components/Footer/Footer";
import StickyHero from "@/components/CommonComponents/StickyHero";
import PageCta from "@/components/CommonComponents/PageCta";
import { HeroBackground, HeroText } from "@/components/Services/DigitalEngineering/Common";
import { FieldGap, JobFlow, PlatformChoice, UserContext } from "@/components/Services/MobileApplications/Sections";
import { Capabilities, FieldUx, OfflineSync, TestRelease } from "@/components/Services/MobileApplications/More";
import "@/components/Services/MobileApplications/mobile-applications.css";
import heroBg from "@/assets/HomePage/Industries/energy_utilities.webp";

// One example job runs down the page: a technician's chiller service visit.
// Middle sections alternate white / #F3F6F9.
export default function PageClient() {
    return (
        <div className="flex min-h-screen flex-col bg-white font-switzer">
            <Navbar />
            <StickyHero
                background={<HeroBackground src={heroBg} position="object-[60%_40%]" />}
                overlay={
                    <HeroText
                        crumb="Mobile Application Development"
                        title="Put essential business workflows "
                        accent="in the hands of your users"
                        intro="Mobile apps can support field teams, customers, suppliers and employees when access, usability and integration are planned. We plan all three before we build."
                        primary={{ label: "Discuss your mobile application", href: "/contact/" }}
                        secondary={{ label: "Follow one job on the phone", href: "#job" }}
                    />
                }
            >
                <FieldGap />
                <UserContext />
                <JobFlow />
                <PlatformChoice />
                <OfflineSync />
                <FieldUx />
                <TestRelease />
                <Capabilities />
            </StickyHero>
            <PageCta stacked
                title="Discuss Your Mobile Application."
                description="Tell us who will use it and where. We will show you which workflows belong on the phone first."
                ctaLabel="Scope a Digital Engineering Project"
                href="/contact/"
            />
            <Footer />
        </div>
    );
}
