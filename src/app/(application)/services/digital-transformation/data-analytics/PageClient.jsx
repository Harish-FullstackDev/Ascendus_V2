"use client";

import Navbar from "@/components/Navbar/Navbar";
import Footer from "@/components/Footer/Footer";
import StickyHero from "@/components/CommonComponents/StickyHero";
import PageCta from "@/components/CommonComponents/PageCta";
import { Faq, HeroBackground, HeroText, RelatedServices } from "@/components/Services/DigitalEngineering/Common";
import { IndustryCards } from "@/components/Services/MicrosoftSecurity/Sections";
import { FAQ, INDUSTRIES, LeadersSee, Owners, Platforms, RELATED, StartFromDecision, Traced, TwoReports } from "@/components/Services/DataAnalytics/Sections";
import heroBg from "@/assets/Services/BigData/hero-bg.webp";

const PARENT = { label: "Digital Transformation", href: "/services/digital-transformation/" };

// Data & Analytics, on the standard service page template.
export default function PageClient() {
    return (
        <div className="flex min-h-screen flex-col bg-white font-switzer">
            <Navbar />
            <StickyHero
                background={<HeroBackground src={heroBg} />}
                overlay={
                    <HeroText
                        parent={PARENT}
                        crumb="Data & Analytics"
                        title="Turn Business Data into a More "
                        accent="Reliable Decision Asset"
                        intro="Data value depends on quality, governance, access and the questions leaders need answered."
                        primary={{ label: "Discuss your data and analytics priorities", href: "/contact/" }}
                        secondary={{ label: "See the two revenue figures", href: "#two-revenue-figures" }}
                    />
                }
            >
                <TwoReports />
                <Traced />
                <LeadersSee />
                <Platforms />
                <Owners />
                <StartFromDecision />
                <IndustryCards {...INDUSTRIES} />
                <RelatedServices items={RELATED} />
                <Faq items={FAQ} />
            </StickyHero>
            <PageCta stacked
                title="Discuss Your Data and Analytics Priorities."
                description="Bring the report that causes the most arguments. We will show you where the numbers part ways."
                ctaLabel="Request a Consultation"
                href="/contact/"
            />
            <Footer />
        </div>
    );
}
