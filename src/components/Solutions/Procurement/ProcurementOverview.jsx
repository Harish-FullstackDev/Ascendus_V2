"use client";

import Image from "next/image";
import { m as motion } from "framer-motion";
import overviewImage from "@/assets/Solutions/Procurement/overview.webp";

export default function ProcurementOverview() {
    return (
        <section className="w-full bg-white px-8 py-8 sm:px-[64px] sm:py-[64px] flex flex-col sm:flex-row gap-8 sm:gap-[48px] items-start">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.6, ease: "easeOut" }}
                className="flex flex-col gap-4 w-full sm:flex-1"
            >
                <h2 className="text-[#2E3033] text-2xl sm:text-[28px] font-medium">SSM <span className="text-[#5189C5]">Procurement</span></h2>
                <p className="text-[#55595E] text-base sm:text-lg font-normal leading-[1.5]">
                    Revolutionize your procurement journey with SAP SSM (Supply Spend Management), the ultimate ERP
                    solution engineered to revolutionize how your organization manages spending.
                </p>
                <p className="text-[#55595E] text-base sm:text-lg font-normal leading-[1.5]">
                    SAP SSM empowers businesses to soar to new heights by enhancing visibility, nurturing supplier
                    relationships, and unlocking substantial cost savings across your entire supply chain.
                </p>
            </motion.div>

            <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.6, ease: "easeOut", delay: 0.1 }}
                className="relative w-full sm:w-[518px] aspect-[518/325] shrink-0 self-start overflow-hidden rounded-ui-md"
            >
                <Image src={overviewImage} alt="Warehouse worker checking a shipment against the procurement system" fill sizes="(min-width: 640px) 518px, 100vw" className="object-cover" />
            </motion.div>
        </section>
    );
}