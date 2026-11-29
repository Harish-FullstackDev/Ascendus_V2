"use client";

import { CARD_MOTION, ServiceCard } from "@/components/HomePage/Services";

// Related SAP services, drawn with the home page's own navy service card
// (gradient face, hairline frame, light sweep, icon-out / summary-in hover).
// cards: [{ icon, title, desc, href }]
export default function RelatedServices({ title, highlight, intro, cards, bg = "bg-white" }) {
    return (
        <section className={`w-full ${bg} px-8 py-16 sm:px-[64px] sm:py-20`}>
            <style>{CARD_MOTION}</style>
            <div className="flex flex-col gap-10 sm:gap-14">
                <div className="flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between lg:gap-16">
                    <h2 className="max-w-[640px] text-2xl font-semibold leading-tight text-[#2E3033] sm:text-[28px]">
                        {title}
                        <span className="text-[#2D8EC5]">{highlight}</span>
                    </h2>
                    {intro && <p className="max-w-[520px] text-base font-light leading-[1.5] text-[#55595E] sm:text-lg">{intro}</p>}
                </div>

                <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
                    {cards.map((card) => (
                        <li key={card.title}>
                            <ServiceCard card={card} />
                        </li>
                    ))}
                </ul>
            </div>
        </section>
    );
}
