"use client";

import Image from "next/image";
import { m as motion } from "framer-motion";
import timeIcon from "@/assets/Services/SapTm/icons/ProcessAssessment.svg";
import materialIcon from "@/assets/Services/SapTm/icons/TechnologyAssessment.svg";
import costIcon from "@/assets/Services/SapTm/icons/LeanTransformation.svg";
import billingIcon from "@/assets/Services/SapTm/icons/AutomationOpportunities.svg";
import monitoringIcon from "@/assets/Services/SapTm/icons/WorkflowStandardization.svg";
import reportingIcon from "@/assets/Services/SapTm/icons/ProcessDocumentation.svg";

const ROW_1 = [
    { icon: timeIcon, title: "Time Recording", desc: "Enables precise project and task time tracking for employees' efficiency." },
    { icon: materialIcon, title: "Material Usage Tracking", desc: "Ensures accurate material and resource consumption tracking for cost calculation." },
    { icon: costIcon, title: "Cost Calculation", desc: "Provides clear project expense transparency through time and material calculations." },
];

const ROW_2 = [
    { icon: billingIcon, title: "Billing Integration", desc: "Connects recorded time and materials seamlessly with billing systems for accurate invoicing." },
    { icon: monitoringIcon, title: "Project Monitoring", desc: "Provides tools to monitor project progress, resource utilization, and profitability in real time." },
    { icon: reportingIcon, title: "Compliance & Reporting", desc: "Ensures regulatory compliance and detailed project finance and performance reporting." },
];

const Card = ({ icon, title, desc, index }) => (
    <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.4, delay: index * 0.06 }}
        className="flex flex-col gap-4"
    >
        <div className="relative size-8 sm:size-10 shrink-0">
            <Image src={icon} alt="" fill sizes="(min-width: 640px) 40px, 32px" className="object-contain" />
        </div>
        <h3 className="font-switzer text-[#2E3033] text-xl font-medium">{title}</h3>
        {/* text-pretty keeps the last line from ending on a single word. */}
        <p className="text-[#55595E] text-base sm:text-lg font-normal leading-[1.4] text-pretty">{desc}</p>
    </motion.div>
);

// Phone only: one topic per line, icon on the left with the title and description
// stacked to its right, a hairline under each (as in S/4HANA Private Cloud features).
const PhoneItem = ({ icon, title, desc, index }) => (
    <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.4, delay: index * 0.06 }}
        className="flex flex-col gap-4"
    >
        <div className="flex flex-col gap-3">
            {/* Icon on a rail line, then title and description (as in CRM's How We Deliver) */}
            <div className="flex items-center gap-3">
                <div className="relative size-8 shrink-0">
                    <Image src={icon} alt="" fill sizes="32px" className="object-contain" />
                </div>
                <div className="h-px flex-1 bg-[#d3dae2]" />
            </div>
            <div className="flex flex-col gap-2">
                <h3 className="font-switzer text-[#2E3033] text-xl font-medium">{title}</h3>
                <p className="text-[#55595E] text-base font-normal leading-[1.4] text-pretty">{desc}</p>
            </div>
        </div>
    </motion.div>
);

const FeatureRow = ({ items, lastRow }) => (
    <div className="w-full">
        <div className="flex flex-col gap-8 sm:hidden">
            {items.map((item, index) => (
                <PhoneItem key={item.title} {...item} index={index} last={lastRow && index === items.length - 1} />
            ))}
        </div>
        <div className="hidden sm:grid grid-cols-2 lg:hidden gap-x-8 gap-y-8">
            {items.map((item, index) => (
                <Card key={item.title} {...item} index={index} />
            ))}
        </div>
        <div className="hidden lg:flex lg:items-stretch">
            {items.map((item, index) => (
                <div key={item.title} className="contents">
                    <div className="flex-1 min-w-0">
                        <Card {...item} index={index} />
                    </div>
                    {index < items.length - 1 && (
                        <div className="w-[144px] shrink-0 flex justify-center">
                            <div className="w-px self-stretch bg-[#8794A3]/30" />
                        </div>
                    )}
                </div>
            ))}
        </div>
    </div>
);

export default function TmKeyFactors() {
    return (
        <section className="w-full bg-[#f3f6f9] pt-10 sm:pt-16 pb-10 sm:pb-10 lg:pb-16 px-8 sm:px-[64px]">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.6, ease: "easeOut" }}
                className="flex flex-col items-start sm:items-center gap-2 text-left sm:text-center self-start sm:self-auto mb-10 sm:mb-16 w-full"
            >
                <p className="text-[#2d8ec5] text-base sm:text-lg font-normal">Optimize, Track, Succeed.</p>
                <h2 className="text-[#2E3033] text-2xl sm:text-[28px] font-medium">
                    Key Factors That Enhance <span className="text-[#2D8EC5]">Project Efficiency</span> at Ascendus Through T&amp;M
                </h2>
                <p className="text-[#55595E] text-base sm:text-lg font-normal">
                    Six capabilities that keep every project measured, costed, and billed accurately.
                </p>
            </motion.div>

            <div className="flex flex-col gap-8 sm:gap-10 lg:gap-20 w-full">
                <FeatureRow items={ROW_1} />
                <FeatureRow items={ROW_2} lastRow />
            </div>
        </section>
    );
}
