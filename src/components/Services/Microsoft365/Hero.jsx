"use client";

import Image from "next/image";
// Shared with Microsoft AMS until a dedicated Microsoft 365 photo is supplied.
import heroBg from "@/assets/Services/MicrosoftAms/tier-service-desk.webp";

export default function Hero() {
    return (
        <div className="relative w-full h-full overflow-hidden bg-black">
            <Image src={heroBg} alt="" fill priority className="object-cover object-center" />
            <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/45 to-black/10" />
        </div>
    );
}
