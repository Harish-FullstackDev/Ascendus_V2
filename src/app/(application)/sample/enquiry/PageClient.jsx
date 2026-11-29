"use client";

import Image from "next/image";
import { m as motion } from "framer-motion";

import Navbar from "@/components/Navbar/Navbar";
import Footer from "@/components/Footer/Footer";
import EnquiryForm from "@/components/Enquiry/EnquiryForm";
import headerImg from "@/assets/Contact-us/contact_hero.webp";
import sideImg from "@/assets/Contact-us/contact_general_enquiry.webp";

const NEXT_STEPS = [
    { title: "We review your enquiry", desc: "A specialist in the service you selected reads the details you share." },
    { title: "We get in touch", desc: "We contact you to understand the challenge and answer first questions." },
    { title: "We agree next steps", desc: "Together we decide whether a workshop, assessment or proposal makes sense." },
];

const page = () => {
    return (
        <div className="min-h-screen bg-white flex flex-col font-sans">
            <Navbar />

            {/* Header band */}
            <section className="relative -mt-[64px] lg:-mt-[68px] overflow-hidden bg-[#10161d]">
                <Image src={headerImg} alt="" fill priority className="object-cover object-center" />
                <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/60 to-black/30" />
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7, ease: "easeOut" }}
                    className="relative px-8 sm:px-[64px] pt-[130px] sm:pt-[170px] pb-14 sm:pb-24 max-w-[1000px]"
                >
                    <p className="text-white/90 text-sm sm:text-lg uppercase tracking-wide font-light">Enquiry</p>
                    <div className="mt-3 h-px w-full max-w-[640px] bg-white/40" />
                    <h1 className="mt-6 text-white text-[28px] sm:text-4xl lg:text-5xl font-medium leading-tight">
                        Tell Us About Your Business Challenge.
                    </h1>
                    <p className="mt-4 text-white/80 text-base sm:text-xl font-normal leading-[1.5] max-w-[640px]">
                        Share a few details and the right specialist from our team will get back to you.
                    </p>
                </motion.div>
            </section>

            {/* Form and side panel */}
            <section className="w-full bg-[#f3f6f9] px-6 sm:px-[64px] py-10 sm:py-16">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
                    <motion.div
                        initial={{ opacity: 0, y: 24 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, ease: "easeOut", delay: 0.15 }}
                        className="lg:col-span-8 rounded-ui-lg bg-white p-6 sm:p-10 shadow-[0_6px_30px_rgba(0,0,0,0.06)]"
                    >
                        <h2 className="text-[#2E3033] text-xl sm:text-2xl font-medium">Enquiry Form</h2>
                        <p className="mt-1 mb-8 text-[#55595E] text-base font-normal">
                            Fields marked <span className="text-[#D14343]">*</span> are required.
                        </p>
                        <EnquiryForm />
                    </motion.div>

                    <motion.aside
                        initial={{ opacity: 0, y: 24 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, ease: "easeOut", delay: 0.25 }}
                        className="lg:col-span-4 lg:sticky lg:top-28 flex flex-col gap-6"
                    >
                        <div className="relative w-full aspect-[16/10] overflow-hidden rounded-ui-lg bg-[#565656]">
                            <Image src={sideImg} alt="Ascendus team in a meeting room" fill sizes="(min-width: 1024px) 34vw, 100vw" className="object-cover" />
                        </div>

                        <div className="rounded-ui-lg bg-white p-6 sm:p-8 shadow-[0_6px_30px_rgba(0,0,0,0.06)]">
                            <h3 className="text-[#2E3033] text-lg font-medium">What Happens Next</h3>
                            <ol className="mt-5 flex flex-col">
                                {NEXT_STEPS.map((step, i) => (
                                    <li key={step.title} className="relative grid grid-cols-[32px_1fr] gap-3 pb-6 last:pb-0">
                                        {i < NEXT_STEPS.length - 1 && (
                                            <span aria-hidden className="absolute left-[15px] top-8 bottom-1 w-px bg-[#D3DAE2]" />
                                        )}
                                        <span className="flex h-8 w-8 items-center justify-center rounded-full border border-[#2D8EC5] text-sm text-[#2D8EC5]">
                                            {i + 1}
                                        </span>
                                        <div className="flex flex-col gap-1 pt-1">
                                            <p className="text-[#2E3033] text-base font-normal">{step.title}</p>
                                            <p className="text-[#55595E] text-sm font-normal leading-[1.5]">{step.desc}</p>
                                        </div>
                                    </li>
                                ))}
                            </ol>
                        </div>

                        <div className="rounded-ui-lg bg-[#10161d] p-6 sm:p-8 text-white">
                            <h3 className="text-lg font-medium">Prefer to Talk Directly?</h3>
                            <div className="mt-4 flex flex-col gap-2 text-base font-normal">
                                <a href="mailto:info@ascendus.sa" className="text-white/85 hover:text-white">info@ascendus.sa</a>
                                <a href="tel:+966573956334" className="text-white/85 hover:text-white">+966 573956334</a>
                            </div>
                        </div>
                    </motion.aside>
                </div>
            </section>

            <Footer />
        </div>
    );
};

export default page;
