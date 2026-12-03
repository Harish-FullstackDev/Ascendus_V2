"use client";

import Navbar from "@/components/Navbar/Navbar";
import Footer from "@/components/Footer/Footer";
import StickyHero from "@/components/CommonComponents/StickyHero";
import PageCta from "@/components/CommonComponents/PageCta";
import { HeroBackground, HeroText, RelatedServices } from "@/components/Services/DigitalEngineering/Common";
import { IndustryCards, ReviewCovers, ReviewRuns, SecurityFaq, Tools, WeakSpots, WhoOwns } from "@/components/Services/MicrosoftSecurity/Sections";
import { FAQ, INDUSTRY_RISKS, RELATED } from "@/components/Services/MicrosoftSecurity/More";
import heroBg from "@/assets/Services/MicrosoftSecurity/hero.webp";

// Microsoft Security, on the standard service page template.
export default function PageClient() {
    return (
        <div className="flex min-h-screen flex-col bg-white font-switzer">
            <Navbar />
            <StickyHero
                background={<HeroBackground src={heroBg} position="object-[50%_45%]" />}
                overlay={
                    <HeroText
                        parent={{ label: "Microsoft & Cloud Solutions", href: "/services/microsoft/" }}
                        crumb="Microsoft Security"
                        title="Strengthen the Security Practices Around "
                        accent="Your Microsoft Environment"
                        intro="Security is an operating requirement. Identity, endpoints, email, data and cloud controls need to work together."
                        primary={{ label: "Discuss your Microsoft security priorities", href: "/contact/" }}
                        secondary={{ label: "See what the review covers", href: "#what-the-review-covers" }}
                    />
                }
            >
                <WeakSpots />
                <ReviewCovers />
                <Tools />
                <WhoOwns />
                <ReviewRuns />
                <IndustryCards {...INDUSTRY_RISKS} />
                <RelatedServices items={RELATED} lead="Security runs through the rest of your Microsoft landscape. These services cover it." />
                <SecurityFaq items={FAQ} />
            </StickyHero>
            <PageCta stacked
                title="Discuss Your Microsoft Security Priorities."
                description="Tell us which Microsoft tools you use today, and we will show you where the weak spots are and what to tighten first."
                ctaLabel="Book a Consultation"
                href="/contact/"
            />
            <Footer />
        </div>
    );
}
