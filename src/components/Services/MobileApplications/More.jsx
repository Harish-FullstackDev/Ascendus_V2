"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Camera, Check, Minus, Plus } from "lucide-react";
import { ExampleLabel, Heading, Lead, Photo, Tag, ease, section, shadow } from "@/components/Services/DigitalEngineering/Common";
import uxPhoto from "@/assets/Solutions/Procurement/strategic-sourcing.webp";
import teamPhoto from "@/assets/Services/EInvoicing/benefits.webp";
import useAutoCycle from "@/components/Services/Hub/useAutoCycle";

// ---------------------------------------------------------------------------
// 5. Built for weak signal: API integration with an offline queue, drawn as a
// left-to-right flow. Work waits on the phone (dashed, amber), passes the API
// layer, then fans out to each system; the blue links draw in once on view.
// ---------------------------------------------------------------------------

const SAVED = ["Reading: supply 6.8 °C", "Photo: coil condition"];
const TARGETS = [
    { name: "SAP Plant Maintenance", gets: "Order status, readings, parts" },
    { name: "Document store", gets: "Photos and the signed report" },
    { name: "Customer portal", gets: "Visit summary for the customer" },
];
const LINKS = ["M 0 137 C 65 137, 85 41, 170 41", "M 0 137 L 170 137", "M 0 137 C 65 137, 85 233, 170 233"];
const HEADS = ["178,41 169,36 169,46", "178,137 169,132 169,142", "178,233 169,228 169,238"];

export function OfflineSync() {
    const reduce = useReducedMotion();
    const draw = (i) =>
        reduce
            ? {}
            : {
                initial: { pathLength: 0 },
                whileInView: { pathLength: 1 },
                viewport: { once: true, amount: 0.5 },
                transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1], delay: i * 0.14 },
            };
    const head = (i) =>
        reduce
            ? {}
            : {
                initial: { opacity: 0 },
                whileInView: { opacity: 1 },
                viewport: { once: true, amount: 0.5 },
                transition: { duration: 0.2, delay: 0.36 + i * 0.14 },
            };
    const card = "rounded-ui-md border border-[#D3DAE2] bg-white shadow-[0_1px_2px_rgba(15,23,42,0.04)] transition-[border-color,box-shadow,background-color] duration-200 hover:border-[#AFC9E6] hover:shadow-[0_6px_16px_rgba(0,97,175,0.08)]";

    return (
        <section className={`${section} bg-white`}>
            <div className="flex flex-col gap-10">
                <div className="flex max-w-[820px] flex-col gap-3">
                    <Heading accent="No Signal">Connected to Your Systems, Even with </Heading>
                    <Lead>Work is saved on the phone first, then delivered to each system once the signal returns.</Lead>
                </div>

                <div className="rounded-ui-lg border border-[#E2E6EC] bg-[#F3F6F9] px-4 pb-6 pt-5 md:px-5 md:pb-7 md:pt-6 lg:px-8 lg:pb-[34px] lg:pt-7">
                    <p className="mb-7 text-[13px] font-medium text-[#55595E]">Illustrative example: the technician&apos;s phone</p>

                    <div className="grid grid-cols-1 items-center md:grid-cols-[minmax(200px,1.1fr)_minmax(90px,0.6fr)_58px_minmax(120px,0.75fr)_minmax(210px,1.1fr)] lg:grid-cols-[minmax(250px,1.15fr)_minmax(130px,0.75fr)_76px_minmax(170px,0.95fr)_minmax(260px,1.15fr)]">
                        {/* Technician's phone */}
                        <div className={`${card} flex flex-col justify-between p-4 md:min-h-[274px] lg:px-5 lg:pb-[18px] lg:pt-5`}>
                            <div>
                                <div className="mb-[18px] flex items-center justify-between gap-2.5 md:flex-col md:items-start md:gap-1.5 lg:flex-row lg:items-center">
                                    <h3 className="text-[15px] font-medium text-[#2E3033]">Technician&apos;s phone</h3>
                                    <span className="inline-flex items-center gap-1.5 whitespace-nowrap text-xs font-medium text-[#1A3454]">
                                        <SignalOff />
                                        No signal
                                    </span>
                                </div>
                                <ul className="mb-[18px] flex flex-col gap-2.5">
                                    {SAVED.map((s) => (
                                        <li key={s} className="rounded-[6px] border border-[#C9D0D8] bg-[#F1F3F5] px-3.5 py-3 text-sm font-medium leading-snug text-[#1A3454]">
                                            {s}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                            <p className="text-xs font-medium text-[#55595E]">Saved on the phone</p>
                        </div>

                        {/* Waits for signal: a broken amber link */}
                        <div className="flex flex-col items-center justify-center py-4 md:px-1.5 md:py-0">
                            <span className="mb-2 text-center text-[11px] font-medium text-[#1A3454] md:mb-2.5 lg:whitespace-nowrap lg:text-xs">Waits for signal</span>
                            <div aria-hidden className="flex h-11 flex-col items-center justify-center gap-2.5 md:h-auto md:w-full md:flex-row md:gap-3.5">
                                <span className="h-4 w-0 border-l-[1.5px] border-dashed border-[#2A4361] md:h-0 md:w-auto md:flex-1 md:border-l-0 md:border-t-[1.5px]" />
                                <span className="h-4 w-0 border-l-[1.5px] border-dashed border-[#2A4361] md:h-0 md:w-auto md:flex-1 md:border-l-0 md:border-t-[1.5px]" />
                            </div>
                        </div>

                        {/* API layer */}
                        <div className="flex items-center justify-center rounded-[8px] border border-[#0061AF] bg-[#ECF2F9] px-5 py-3.5 md:h-[274px] md:px-2 md:py-3">
                            <span className="whitespace-nowrap text-[13px] font-medium tracking-[0.02em] text-[#0061AF] md:rotate-180 md:[writing-mode:vertical-rl]">API layer</span>
                        </div>

                        {/* Delivered: fans out to each system */}
                        <div className="relative hidden h-[274px] items-center justify-center md:flex">
                            <span className="absolute left-1/2 top-2.5 z-10 w-[104px] -translate-x-1/2 bg-[#F3F6F9] px-1 py-0.5 text-center text-[11px] font-medium leading-snug text-[#00794C] lg:w-[140px] lg:text-xs">
                                Delivered when signal returns
                            </span>
                            <svg viewBox="0 0 180 274" preserveAspectRatio="none" aria-hidden className="block size-full overflow-visible">
                                {LINKS.map((d, i) => (
                                    <motion.path key={d} d={d} {...draw(i)} fill="none" stroke="#0061AF" strokeWidth="1.5" strokeLinecap="round" />
                                ))}
                                {HEADS.map((p, i) => (
                                    <motion.polygon key={p} points={p} {...head(i)} fill="#0061AF" />
                                ))}
                            </svg>
                        </div>
                        <div aria-hidden className="flex flex-col items-center gap-2 py-3.5 md:hidden">
                            <span className="text-xs font-medium text-[#00794C]">Delivered when signal returns</span>
                            <svg viewBox="0 0 16 28" fill="none" stroke="#0061AF" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="h-7 w-4">
                                <path d="M8 2v22" />
                                <path d="M3.5 19.5L8 24.5l4.5-5" />
                            </svg>
                        </div>

                        {/* Systems */}
                        <ul className="flex flex-col justify-between gap-2.5 md:h-[274px] md:gap-3.5">
                            {TARGETS.map((t) => (
                                <li key={t.name} className={`${card} flex flex-1 flex-col justify-center gap-1 border-l-[3px] border-l-[#0061AF] hover:border-l-[#0061AF] px-4 py-3.5 md:px-3.5 md:py-3 lg:px-[18px] lg:py-3.5`}>
                                    <h3 className="text-[15px] font-medium leading-snug text-[#2E3033]">{t.name}</h3>
                                    <p className="text-[13px] leading-snug text-[#55595E]">{t.gets}</p>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            </div>
        </section>
    );
}

function SignalOff() {
    return (
        <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden className="size-[15px] shrink-0">
            <path d="M2.5 13.5v-2" />
            <path d="M5.8 13.5v-4.5" />
            <path d="M9.2 13.5v-7" />
            <path d="M12.5 13.5v-9.5" />
            <path d="M2 2l12 12" />
        </svg>
    );
}

// ---------------------------------------------------------------------------
// 6. UX for the field: a photograph from the floor beside one annotated screen.
// The language switch mirrors the whole screen for Arabic.
// ---------------------------------------------------------------------------

const COPY = {
    en: { job: "Chiller service", where: "Building C, plant room", check: "Checklist", items: ["Supply temperature", "Return temperature", "Unusual noise"], photo: "Add photo", cta: "Next: sign-off" },
    ar: { job: "صيانة وحدة التبريد", where: "المبنى ج، غرفة المعدات", check: "قائمة الفحص", items: ["درجة حرارة التغذية", "درجة حرارة الرجوع", "صوت غير طبيعي"], photo: "إضافة صورة", cta: "التالي: التوقيع" },
};

const NOTES = [
    { n: 1, name: "High contrast for sunlight", text: "Dark text on light panels that stay readable outdoors." },
    { n: 2, name: "Targets for gloved hands", text: "Controls at least 48 pixels tall, with space between them." },
    { n: 3, name: "Camera inside the task", text: "Photos are taken from the checklist item they belong to." },
    { n: 4, name: "Main action within thumb reach", text: "The next step sits at the bottom of the screen, one-handed." },
];

function Badge({ n, className }) {
    return <span aria-hidden className={`absolute z-10 grid size-6 place-items-center rounded-[4px] bg-[#0061AF] text-xs font-medium text-white shadow-[0_2px_6px_rgba(0,0,0,0.2)] ${className}`}>{n}</span>;
}

export function FieldUx() {
    const LANGS = ["en", "ar"];
    const { active: langStep, setActive: setLangStep, bind } = useAutoCycle(LANGS.length, 4000);
    const lang = LANGS[langStep];
    const setLang = (k) => setLangStep(LANGS.indexOf(k));
    const c = COPY[lang];
    return (
        <section {...bind} className={`${section} bg-[#F3F6F9]`}>
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
                <div className="flex flex-col gap-8 lg:col-span-4">
                    <div className="flex flex-col gap-3">
                        <Heading accent="Not the Desk">UX Designed for the Floor, </Heading>
                        <Lead>Every screen is checked against where it will be used. Switch the language to see the layout mirror for Arabic.</Lead>
                    </div>
                    <ol className="flex flex-col border-t border-[#C9CFD6]">
                        {NOTES.map((x) => (
                            <li key={x.n} className="flex gap-4 border-b border-[#C9CFD6] py-4">
                                <span aria-hidden className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-[4px] bg-[#0061AF] text-xs font-medium text-white">{x.n}</span>
                                <div>
                                    <h3 className="text-base font-medium text-[#2E3033] sm:text-lg">{x.name}</h3>
                                    <p className="text-base font-light leading-[1.5] text-[#55595E]">{x.text}</p>
                                </div>
                            </li>
                        ))}
                    </ol>
                </div>

                <Photo src={uxPhoto} alt="A warehouse worker checking stock on a tablet between shelves" className="hidden aspect-[3/4] sm:block lg:col-span-4 lg:aspect-auto" position="object-[40%_50%]" />

                <div className="flex flex-col items-center gap-4 lg:col-span-4">
                    <div role="group" aria-label="Language" className="inline-flex rounded-ui-sm border border-[#C9CFD6] bg-white p-1">
                        {[
                            ["en", "English"],
                            ["ar", "العربية"],
                        ].map(([k, label]) => (
                            <button key={k} type="button" aria-pressed={lang === k} onClick={() => setLang(k)} onMouseEnter={() => setLang(k)} onFocus={() => setLang(k)} className={`min-h-10 rounded-[6px] px-4 text-sm font-medium transition-colors ${lang === k ? "bg-[#00223D] text-white" : "cursor-pointer text-[#55595E] hover:bg-[#F1F3F5] hover:text-[#00223D]"}`}>
                                {label}
                            </button>
                        ))}
                    </div>
                    <div className="relative">
                        <div className="relative aspect-[9/18.5] w-[270px] rounded-[40px] border-[10px] border-[#14181D] bg-[#14181D] shadow-[0_20px_50px_rgba(0,34,61,0.25)]">
                            <AnimatePresence mode="wait" initial={false}>
                                <motion.div key={lang} dir={lang === "ar" ? "rtl" : "ltr"} lang={lang} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.25 }} className="flex h-full flex-col overflow-hidden rounded-[30px] bg-white">
                                    <div className="bg-[#00223D] px-4 pb-3 pt-8 text-white">
                                        <p className="text-base font-medium">{c.job}</p>
                                        <p className="text-xs text-white/70">{c.where}</p>
                                    </div>
                                    <div className="relative flex flex-1 flex-col gap-2 p-3">
                                        <Badge n={1} className="-top-3 end-3" />
                                        <p className="text-xs text-[#55595E]">{c.check}</p>
                                        {c.items.map((it, i) => (
                                            <div key={it} className={`relative flex min-h-12 items-center justify-between rounded-[8px] border border-[#D3DAE2] pe-3 text-[13px] text-[#14181D] ${i === 0 ? "ps-6" : "ps-3"}`}>
                                                {it}
                                                <span className={`grid size-7 place-items-center rounded-[6px] ${i < 2 ? "bg-[#0061AF] text-white" : "border-2 border-[#A4A9B0]"}`}>{i < 2 && <Check className="size-4" strokeWidth={3} />}</span>
                                                {i === 0 && <Badge n={2} className="-start-3 top-3" />}
                                            </div>
                                        ))}
                                        <div className="relative mt-1 flex min-h-12 items-center gap-2 rounded-[8px] border-2 border-dashed border-[#5189C5] px-3 text-[13px] text-[#0061AF]">
                                            <Camera className="size-4" /> {c.photo}
                                            <Badge n={3} className="-end-3 top-3" />
                                        </div>
                                    </div>
                                    <div className="relative border-t border-[#E2E7EC] p-3">
                                        <Badge n={4} className="-top-3 start-3" />
                                        <div className="flex min-h-12 items-center justify-center rounded-[10px] bg-[#0061AF] text-sm font-medium text-white">{c.cta}</div>
                                    </div>
                                </motion.div>
                            </AnimatePresence>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}

// ---------------------------------------------------------------------------
// 7. Testing and release: a device matrix for the example app, then the route
// from internal build to the stores or company distribution.
// ---------------------------------------------------------------------------

const DEVICES = ["Recent iPhone", "Small iPhone", "Recent Android", "Budget Android", "Rugged Android", "iPad"];
const CHECKS = ["Offline sync", "Camera", "Arabic layout", "Small screen", "Screen reader"];
// 1 passed, 0 fixed after testing, 2 not applicable
const RESULTS = [
    [1, 1, 1, 1, 1],
    [1, 1, 1, 0, 1],
    [1, 1, 1, 1, 1],
    [0, 1, 1, 1, 1],
    [1, 0, 1, 1, 1],
    [1, 1, 1, 2, 1],
];

const RELEASE = [
    { name: "Internal build", text: "Every change built and tested automatically." },
    { name: "Pilot group", text: "A few real users through TestFlight and Google Play testing tracks." },
    { name: "Staged rollout", text: "Released to a share of users first, watched, then widened." },
    { name: "Stores or company devices", text: "App Store and Google Play, or private distribution through device management." },
];

export function TestRelease() {
    return (
        <section className={`${section} bg-white`}>
            <div className="flex flex-col gap-10 sm:gap-12">
                <div className="flex flex-col gap-3">
                    <Heading accent="Before Your Users Do" className="max-w-[560px]">Tested on the Phones People Carry, </Heading>
                    <Lead className="max-w-[767px]">
                        Field teams rarely all have the newest phone. We test on the range they really use, then release in
                        stages.
                    </Lead>
                </div>

                <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-16">
                    <div className="flex flex-col gap-3 lg:col-span-7">
                        <ExampleLabel>Example: test results for the technician app</ExampleLabel>
                        <div className="overflow-x-auto rounded-ui-md border border-[#D3DAE2]">
                            <table className="w-full min-w-[520px] text-sm">
                                <thead>
                                    <tr className="bg-[#F8FAFC] text-left text-[#55595E]">
                                        <th className="px-4 py-3 font-normal">Device</th>
                                        {CHECKS.map((c) => (
                                            <th key={c} className="px-2 py-3 text-center font-normal">{c}</th>
                                        ))}
                                    </tr>
                                </thead>
                                <tbody>
                                    {DEVICES.map((d, r) => (
                                        <tr key={d} className="border-t border-[#EEF1F4]">
                                            <td className="px-4 py-3 font-medium text-[#2E3033]">{d}</td>
                                            {RESULTS[r].map((v, c) => (
                                                <td key={c} className="px-2 py-3 text-center">
                                                    {v === 1 && <Check aria-label="Passed" className="mx-auto size-4 text-[#00794C]" strokeWidth={2.5} />}
                                                    {v === 0 && <Tag tone="amber">Fixed</Tag>}
                                                    {v === 2 && <Minus aria-label="Not applicable" className="mx-auto size-4 text-[#A4A9B0]" />}
                                                </td>
                                            ))}
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                        <p className="text-sm text-[#55595E]">&ldquo;Fixed&rdquo; marks an issue found in testing and resolved before release.</p>
                    </div>

                    <ol className="flex flex-col lg:col-span-5">
                        {RELEASE.map((s, i) => (
                            <li key={s.name} className="relative flex gap-4 pb-8 last:pb-0">
                                {i < RELEASE.length - 1 && <span aria-hidden className="absolute left-[13px] top-8 h-[calc(100%-24px)] w-px bg-[#C9CFD6]" />}
                                <span className="relative z-10 grid size-7 shrink-0 place-items-center rounded-[6px] border-2 border-[#5189C5] bg-white text-xs tabular-nums text-[#0061AF]">{i + 1}</span>
                                <div className="flex flex-col gap-1">
                                    <h3 className="text-lg font-medium text-[#2E3033]">{s.name}</h3>
                                    <p className="text-base font-light leading-[1.5] text-[#55595E]">{s.text}</p>
                                </div>
                            </li>
                        ))}
                    </ol>
                </div>
            </div>
        </section>
    );
}

// ---------------------------------------------------------------------------
// 8. What the work covers (the six playbook capabilities) with a photograph
// of a discovery walk-through on the floor.
// ---------------------------------------------------------------------------

const CAPS = [
    { name: "Mobile discovery", text: "Users, places of work, processes and the systems the app must reach." },
    { name: "iOS and Android", text: "Native apps where device features or platform feel matter most." },
    { name: "Cross-platform", text: "One codebase for both stores when speed and a single team matter more." },
    { name: "API integration", text: "Connections to SAP and other systems, with offline sync where signal is weak." },
    { name: "UX", text: "Screens designed for the conditions they are used in, in Arabic and English." },
    { name: "Testing and release", text: "Device testing, pilot groups, staged rollout, store or private distribution." },
];

export function Capabilities() {
    const [open, setOpen] = useState(0);
    return (
        <section className={`${section} bg-[#F3F6F9]`}>
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-16">
                <div className="flex flex-col gap-8 lg:col-span-6">
                    <div className="flex flex-col gap-3">
                        <Heading accent="to the App Stores">From the First Site Visit </Heading>
                        <Lead>Discovery starts where the work happens: we walk the process with the people who will use the app.</Lead>
                    </div>
                    <ul className="flex flex-col border-t border-[#C9CFD6]">
                        {CAPS.map((c, i) => {
                            const isOpen = open === i;
                            return (
                                <li key={c.name} className="border-b border-[#C9CFD6]">
                                    <button type="button" aria-expanded={isOpen} onClick={() => setOpen(isOpen ? -1 : i)} className="group flex min-h-14 w-full items-center justify-between gap-4 py-3 text-left">
                                        <span className={`text-lg font-medium transition-colors sm:text-xl ${isOpen ? "text-[#0061AF]" : "text-[#2E3033] group-hover:text-[#0061AF]"}`}>{c.name}</span>
                                        <span aria-hidden className="grid size-8 shrink-0 place-items-center rounded-[6px] border border-[#5189C5] text-[#5189C5] transition-colors group-hover:bg-[#5189C5] group-hover:text-white">
                                            {isOpen ? <Minus className="size-4" /> : <Plus className="size-4" />}
                                        </span>
                                    </button>
                                    <div className={`grid transition-[grid-template-rows] duration-500 ease-[cubic-bezier(.16,1,.3,1)] ${isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}>
                                        <p className="overflow-hidden pr-12 text-base font-light leading-[1.6] text-[#55595E]">
                                            <span className="block pb-5">{c.text}</span>
                                        </p>
                                    </div>
                                </li>
                            );
                        })}
                    </ul>
                </div>
                <Photo src={teamPhoto} alt="Two colleagues reviewing a process together in a warehouse" className="aspect-[4/3] lg:col-span-6 lg:aspect-auto lg:min-h-[560px]" position="object-[45%_50%]" />
            </div>
        </section>
    );
}
