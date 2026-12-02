"use client";

import Image from "next/image";
import { m as motion } from "framer-motion";

import EnquiryForm from "@/components/Enquiry/EnquiryForm";
import meetingRoomImg from "@/assets/Contact-us/contact_general_enquiry.webp";
import mailIcon from "@/assets/Contact-us/icons/mail.svg";
import phoneIcon from "@/assets/Contact-us/icons/phone.svg";

// General enquiry band. The form is the shared EnquiryForm (same fields,
// validation, privacy acknowledgement and /thank-you/ redirect as the enquiry
// page), framed in a white card so its fields stand out from the grey band.
// The enquiry band sits on primary/0 rather than white, and closes with the
// hairline rule that separates it from the locations section below.
export default function TellUsWhatYoureLookingToAchieve() {
    return (
        <section
            id="tell-us-what-youre-looking-to-achieve"
            className="w-full scroll-mt-24 border-b-[0.5px] border-[#8695a7] bg-[#f8f8f8] px-6 sm:px-[64px] py-10 sm:py-[48px]"
        >
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                className="max-w-[811px]"
                transition={{ duration: 0.6, ease: "easeOut" }}
            >
                <p className="text-[14px] font-semibold uppercase tracking-[0.7px] text-[#0061af] leading-4">
                    General Enquiry
                </p>
                <h2 className="mt-4 text-[26px] sm:text-[32px] font-medium text-[#003056] leading-[1.2]">
                    Tell Us What You&apos;re Looking to Achieve
                </h2>
                <p className="mt-3 pt-[2px] text-base font-normal text-[#415773] leading-[1.5]">
                    Have a question or need more information?
                    <br className="hidden sm:block" /> Fill in the form and our team will get back to you.
                </p>
            </motion.div>

            {/* Figma splits the row 709 / 519 with an 84px gutter (278:5481). */}
            <div className="mt-8 grid grid-cols-1 lg:grid-cols-[minmax(0,709fr)_minmax(0,519fr)] gap-10 lg:gap-[84px]">
                <motion.div
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.15 }}
                    transition={{ duration: 0.6, ease: "easeOut" }}
                    className="rounded-[16px] bg-white p-6 sm:p-8 shadow-[0px_1px_2px_rgba(0,0,0,0.05)] border border-[#eef1f4]"
                >
                    <p className="mb-6 text-sm font-normal text-[#55595E]">
                        Fields marked <span className="text-[#D14343]">*</span> are required.
                    </p>
                    <EnquiryForm />
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.15 }}
                    transition={{ duration: 0.6, ease: "easeOut" }}
                    className="flex flex-col gap-6"
                >
                    {/* Figma wraps the photo in a 1px primary/50 frame, so the
                        border and the inner radius are drawn separately. */}
                    <div className="w-full rounded-[16px] border border-[#f1f5f9] bg-[#f1f5f9] p-px shadow-[0px_1px_2px_rgba(0,0,0,0.05)]">
                        <div className="relative w-full aspect-[517/256] overflow-hidden rounded-[10px]">
                            <Image
                                src={meetingRoomImg}
                                alt="Ascendus team in a corporate meeting room"
                                fill
                                className="object-cover"
                                sizes="(max-width: 1024px) 100vw, 40vw"
                            />
                        </div>
                    </div>

                    {/* Figma (278:5553) lights the card with a cyan glow on navy: a
                        radial gradient centred at 88.7% / 32.5% of the 519x186 card,
                        with radii of ~399 x 816px (77% / 439% of the box, so it scales
                        with the card). Figma tilts the ellipse about 15deg, which CSS
                        radial-gradient cannot do; unrotated it reads the same. Past
                        the last stop (68%) the card holds #00223d. */}
                    <div
                        className="flex flex-col gap-4 rounded-[16px] bg-[#00223d] p-6"
                        style={{
                            backgroundImage:
                                "radial-gradient(ellipse 76.8% 438.9% at 88.7% 32.5%, #005192 0%, #004174 34%, #003056 51%, #00223D 68%)",
                        }}
                    >
                        {/* The revised design drops the headset icon that used to
                            sit beside this heading — the card leads with the
                            wordmark line alone. */}
                        <h3 className="text-lg font-medium uppercase text-[#f8f8f8] leading-[1.2]">
                            Prefer to speak with us directly?
                        </h3>

                        <p className="text-base font-normal text-[#d3dae2] leading-[1.5]">Call us or email us at</p>

                        <div className="flex flex-col gap-2 pt-1">
                            <a
                                href="mailto:info@ascendus.sa"
                                className="flex items-center gap-2.5 text-base font-normal text-[#e2e8f0] transition-colors duration-200 hover:text-white"
                            >
                                <Image src={mailIcon} alt="" className="w-6 h-6" />
                                info@ascendus.sa
                            </a>

                            <a
                                href="tel:+966573956334"
                                className="flex items-center gap-2.5 text-base font-normal text-[#e2e8f0] transition-colors duration-200 hover:text-white"
                            >
                                <Image src={phoneIcon} alt="" className="w-6 h-6" />
                                +966 573956334
                            </a>
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
