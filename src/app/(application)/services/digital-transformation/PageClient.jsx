"use client";

import HubPage from "@/components/Services/Hub/HubPage";
import { CTA, hub } from "@/components/Services/Hub/data/digitalTransformation";

export default function PageClient() {
    return <HubPage hub={hub} cta={CTA} />;
}
