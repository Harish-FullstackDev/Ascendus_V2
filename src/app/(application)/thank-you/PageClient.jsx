"use client";

import Image from "next/image";
import Link from "next/link";
import { m as motion } from "framer-motion";

import Navbar from "@/components/Navbar/Navbar";
import Footer from "@/components/Footer/Footer";
import headerImg from "@/assets/Contact-us/contact_hero.webp";

const NEXT_STEPS = [
    { title: "We review your message", desc: "The right specialist on our team reads the details you shared." },
    { title: "We get in touch", desc: "We contact you at the email address you provided." },
    { title: "We agree next steps", desc: "Together we decide how best to take the conversation forward." },
];

const EXPLORE = [
    { title: "Our Services", desc: "SAP, e-invoicing, Microsoft, cloud and digital engineering.", href: "/services/" },
    { title: "Case Studies", desc: "How we have helped organisations solve similar challenges.", href: "/case-studies/" },
    { title: "Why Ascendus", desc: "What sets our approach and our people apart.", href: "/why-ascendus/" },
];

const reveal = (delay = 0) => ({
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6, ease: "easeOut", delay },
});

export default function ThankYouPage() {
    return (
        <div className="min-h-screen bg-white flex flex-col font-sans">
            <Navbar />

            <section className="relative -mt-[64px] lg:-mt-[68px] overflow-hidden bg-[#10161d]">
                <Image src={headerImg} alt="" fill priority className="object-cover object-center" />
                <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/60 to-black/30" />
                <motion.div {...reveal()} className="relative px-8 sm:px-[64px] pt-[130px] sm:pt-[170px] pb-14 sm:pb-24 max-w-[1000px]">
                    <span className="flex h-12 w-12 items-center justify-center rounded-full border border-white/60 text-white">
                        <svg viewBox="0 0 24 24" aria-hidden className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M5 12.5l4.5 4.5L19 7.5" />
                        </svg>
                    </span>
                    <h1 className="mt-6 text-white text-[28px] sm:text-4xl lg:text-5xl font-medium leading-tight">
                        Thank You. We Have Received Your Message.
                    </h1>
                    <p className="mt-4 text-white/80 text-base sm:text-xl font-normal leading-[1.5] max-w-[640px]">
                        A member of our team will be in touch shortly. In the meantime, you are welcome to explore more
                        about how we work.
                    </p>
                </motion.div>
            </section>

            <section className="w-full bg-[#f3f6f9] px-8 sm:px-[64px] py-12 sm:py-16">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16">
                    <motion.div {...reveal(0.1)} className="lg:col-span-5 flex flex-col gap-6">
                        <h2 className="text-[#2E3033] text-2xl sm:text-[28px] font-medium">What Happens Next</h2>
                        <ol className="flex flex-col">
                            {NEXT_STEPS.map((step, i) => (
                                <li key={step.title} className="relative grid grid-cols-[40px_1fr] gap-4 pb-8 last:pb-0">
                                    {i < NEXT_STEPS.length - 1 && (
                                        <span aria-hidden className="absolute left-[19px] top-10 bottom-1 w-px bg-[#C9CFD6]" />
                                    )}
                                    <span className="flex h-10 w-10 items-center justify-center rounded-full border border-[#2D8EC5] bg-white text-base text-[#2D8EC5]">
                                        {i + 1}
                                    </span>
                                    <div className="flex flex-col gap-1 pt-1.5">
                                        <h3 className="text-[#2E3033] text-lg font-medium">{step.title}</h3>
                                        <p className="text-[#55595E] text-base font-normal leading-[1.5]">{step.desc}</p>
                                    </div>
                                </li>
                            ))}
                        </ol>
                    </motion.div>

                    <motion.div {...reveal(0.2)} className="lg:col-span-7 flex flex-col gap-6">
                        <h2 className="text-[#2E3033] text-2xl sm:text-[28px] font-medium">While You Wait</h2>
                        <div className="flex flex-col">
                            {EXPLORE.map((item) => (
                                <Link
                                    key={item.href}
                                    href={item.href}
                                    className="group flex items-center justify-between gap-6 border-t border-[#C9CFD6] py-6 last:border-b"
                                >
                                    <div className="flex flex-col gap-1">
                                        <span className="text-[#2E3033] text-lg sm:text-xl font-medium transition-colors group-hover:text-[#2D8EC5]">
                                            {item.title}
                                        </span>
                                        <span className="text-[#55595E] text-base font-normal">{item.desc}</span>
                                    </div>
                                    <span aria-hidden className="text-2xl text-[#8A9099] transition-all group-hover:translate-x-1 group-hover:text-[#2D8EC5]">
                                        →
                                    </span>
                                </Link>
                            ))}
                        </div>
                        <div className="flex flex-wrap gap-4 pt-2">
                            <Link
                                href="/"
                                className="rounded-ui-sm bg-[#2D8EC5] px-6 py-3 text-base text-white transition-colors hover:bg-[#2479AB]"
                            >
                                Back to Home
                            </Link>
                            <a
                                href="mailto:info@ascendus.sa"
                                className="rounded-ui-sm border border-[#2E3033]/30 px-6 py-3 text-base font-normal text-[#2E3033] transition-colors hover:border-[#2D8EC5] hover:text-[#2D8EC5]"
                            >
                                Email info@ascendus.sa
                            </a>
                        </div>
                    </motion.div>
                </div>
            </section>

            <Footer />
        </div>
    );
}
