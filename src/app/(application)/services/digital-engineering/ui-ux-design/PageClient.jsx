"use client";

import Navbar from "@/components/Navbar/Navbar";
import Footer from "@/components/Footer/Footer";
import StickyHero from "@/components/CommonComponents/StickyHero";
import PageCta from "@/components/CommonComponents/PageCta";
import { Faq, HeroBackground, HeroText, RelatedServices } from "@/components/Services/DigitalEngineering/Common";
import { Approach, Challenges, Offerings, Outcomes } from "@/components/Services/UiUxDesign/Sections";
import { FAQ, Industries, Methodology, Platforms, RELATED } from "@/components/Services/UiUxDesign/More";
import heroBg from "@/assets/Services/UiUxDesign/hero.webp";

// UI/UX Design (playbook section 51), on the standard service page template:
// challenges, solution and capabilities, offerings, outcomes, platforms,
// industries, methodology, related services, FAQ, consultation CTA. One
// example runs through it: a manager approving a supplier invoice.
export default function PageClient() {
    return (
        <div className="flex min-h-screen flex-col bg-white font-switzer">
            <Navbar />
            <StickyHero
                background={<HeroBackground src={heroBg} position="object-[50%_60%]" />}
                overlay={
                    <HeroText
                        crumb="UI/UX Design"
                        title="Make complex digital workflows "
                        accent="easier to use"
                        intro="Enterprise software can reflect system complexity rather than the user's actual task. We start from the people and the process, then shape the screens around them."
                        primary={{ label: "Improve your application experience", href: "/contact/" }}
                        secondary={{ label: "See how we design", href: "#approach" }}
                    />
                }
            >
                <Challenges />
                <Approach />
                <Offerings />
                <Outcomes />
                <Platforms />
                <Industries />
                <Methodology />
                <RelatedServices items={RELATED} lead="Design is usually the first step. These services take it into a working product." />
                <Faq items={FAQ} />
            </StickyHero>
            <PageCta stacked
                title="Improve Your Application Experience."
                description="Show us the screen people avoid. We will show you where the time goes and what to change first."
                ctaLabel="Book a Consultation"
                href="/contact/"
            />
            <Footer />
        </div>
    );
}
