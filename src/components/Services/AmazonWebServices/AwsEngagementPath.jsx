"use client";

import Image from "next/image";
import { m as motion } from "framer-motion";
import assessIcon from "@/assets/Services/AmazonWebServices/icons/path-assess.svg";
import foundationIcon from "@/assets/Services/AmazonWebServices/icons/path-prioritize.svg";
import migrateIcon from "@/assets/Services/AmazonWebServices/icons/path-execute.svg";
import operateIcon from "@/assets/Services/AmazonWebServices/icons/path-govern.svg";

const STEPS = [
    {
        icon: assessIcon,
        title: "Discover & Assess",
        desc: "Inventory current servers, applications, and dependencies, and build the business case and migration plan for each workload.",
    },
    {
        icon: foundationIcon,
        title: "Build the Landing Zone",
        desc: "Set up a multi-account foundation with AWS Control Tower, covering networking, identity, logging, and guardrails.",
    },
    {
        icon: migrateIcon,
        title: "Migrate & Modernize",
        desc: "Move workloads in waves with AWS Application Migration Service and AWS Database Migration Service, modernizing to managed or serverless services where it pays off.",
    },
    {
        icon: operateIcon,
        title: "Operate & Optimize",
        desc: "Monitor with Amazon CloudWatch, review spend in AWS Cost Explorer, and run regular AWS Well-Architected reviews to keep improving.",
    },
];

// Sticky, percentage-width intro column next to a flexible icon + text list
// with a trailing divider per row.
export default function AwsEngagementPath() {
    return (
        <section className="w-full bg-[#f3f6f9] px-8 py-10 sm:px-[64px] sm:py-[64px]">
            <div className="flex flex-col lg:flex-row items-start gap-10 lg:gap-12">
                <motion.div
                    initial={{ opacity: 0, x: -24 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ duration: 0.6, ease: "easeOut" }}
                    className="flex flex-col gap-4 w-full lg:w-[43%] shrink-0 lg:sticky lg:top-28"
                >
                    <h2 className="text-[#2E3033] text-2xl sm:text-[28px] font-medium">Our Path to <span className="text-[#5189C5]">AWS</span></h2>
                    <p className="text-[#55595E] text-base sm:text-lg font-normal">
                        A structured sequence that gets workloads onto AWS safely, then keeps them secure, efficient, and
                        cost-effective once they are there.
                    </p>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, x: 24 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ duration: 0.6, ease: "easeOut", delay: 0.1 }}
                    className="flex flex-col gap-8 sm:gap-10 w-full lg:flex-1 lg:min-w-0"
                >
                    {STEPS.map((step, index) => (
                        <div key={step.title} className="flex flex-col gap-4 sm:gap-[18px]">
                            <div className="flex max-sm:flex-col items-start gap-x-[clamp(1.5rem,5vw,4rem)] gap-y-2 max-sm:gap-y-3">
                                {/* Mobile: icon on a rail line, then title and description (as in CRM's How We Deliver) */}
                                <div className="flex items-center gap-3 shrink-0 max-sm:w-full">
                                    <div className="relative size-8 sm:size-10 shrink-0">
                                        <Image src={step.icon} alt="" fill sizes="(min-width: 640px) 40px, 32px" className="object-contain" />
                                    </div>
                                    <div className="sm:hidden h-px flex-1 bg-[#d3dae2]" />
                                </div>
                                <div className="flex-1 min-w-0 max-sm:w-full flex flex-col gap-2 sm:gap-3">
                                    <h3 className="font-switzer text-[#2E3033] text-xl sm:text-2xl font-medium">{step.title}</h3>
                                    <p className="text-[#55595E] text-base sm:text-lg font-normal">{step.desc}</p>
                                </div>
                            </div>
                            {index < STEPS.length - 1 && <div className="h-px w-full bg-[#d3dae2] max-sm:hidden" />}
                        </div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
}
