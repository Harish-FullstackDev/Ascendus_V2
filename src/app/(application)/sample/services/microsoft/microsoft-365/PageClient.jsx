"use client";

import Navbar from "@/components/Navbar/Navbar";
import Footer from "@/components/Footer/Footer";

import Hero from "@/components/Services/Microsoft365/Hero";
import HeroText from "@/components/Services/Microsoft365/HeroText";
import M365Overview from "@/components/Services/Microsoft365/M365Overview";
import M365Challenges from "@/components/Services/Microsoft365/M365Challenges";
import M365Approach from "@/components/Services/Microsoft365/M365Approach";
import M365Capabilities from "@/components/Services/Microsoft365/M365Capabilities";
import ReadyToTransform from "@/components/Services/Azure/ReadyToTransform";
import customBg from "@/assets/cta-bg.webp";

const page = () => {
    return (
        <div className="min-h-screen bg-white flex flex-col font-sans">
            <Navbar />

            <div className="relative -mt-[64px] lg:-mt-[68px] h-[680px] sm:h-[200vh]">
                <div className="sticky top-0 h-[340px] sm:h-screen z-0">
                    <Hero />
                </div>

                <div className="absolute inset-x-0 top-0 h-[340px] sm:h-screen z-[5]">
                    <HeroText />
                </div>
            </div>
            <div className="relative z-10 -mt-[340px] sm:-mt-[100vh] bg-white">
                <M365Overview />
                <M365Challenges />
                <M365Approach />
                <M365Capabilities />
            </div>

            <ReadyToTransform
                title="Discuss Your Microsoft 365 Environment."
                description="Tell us how your teams work today, and we will show you where structure and control will help most."
                buttonLabel="Book a Consultation"
                bgImage={customBg}
            />
            <Footer />
        </div>
    );
};

export default page;
