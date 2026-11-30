"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Camera, Check, Minus, Plus, Wifi, WifiOff } from "lucide-react";
import { ExampleLabel, Heading, Lead, Photo, Tag, ease, section, shadow } from "@/components/Services/DigitalEngineering/Common";
import uxPhoto from "@/assets/Solutions/Procurement/strategic-sourcing.webp";
import teamPhoto from "@/assets/Services/EInvoicing/benefits.webp";

// ---------------------------------------------------------------------------
// 5. Built for weak signal: API integration with an offline queue. The visitor
// turns the signal off, completes tasks (they queue on the phone), then turns
// it back on and watches the queue deliver to each system.
// ---------------------------------------------------------------------------

const TASKS = ["Reading: supply 6.8 °C", "Photo: coil condition", "Parts used: filter set", "Customer signature", "Job closed"];
const TARGETS = [
    { name: "SAP Plant Maintenance", gets: "Order status, readings, parts" },
    { name: "Document store", gets: "Photos and the signed report" },
    { name: "Customer portal", gets: "Visit summary for the customer" },
];

export function OfflineSync() {
    const [signal, setSignal] = useState(false);
    const [queue, setQueue] = useState([0, 1]);
    const [sent, setSent] = useState([]);
    const next = queue.length + sent.length;

    const complete = () => {
        if (next >= TASKS.length) return;
        if (signal) setSent((s) => [...s, next]);
        else setQueue((q) => [...q, next]);
    };
    const flip = () => {
        const on = !signal;
        setSignal(on);
        if (on && queue.length) {
            setSent((s) => [...s, ...queue]);
            setQueue([]);
        }
    };
    const reset = () => {
        setSignal(false);
        setQueue([0, 1]);
        setSent([]);
    };

    return (
        <section className={`${section} bg-white`}>
            <div className="flex flex-col gap-10 sm:gap-12">
                <div className="flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between lg:gap-16">
                    <Heading accent="no signal" className="max-w-[560px]">Connected to your systems, even with </Heading>
                    <Lead className="max-w-[540px]">
                        API integration decides whether an app removes duplicate entry or adds to it. Work is saved on the
                        phone first, then delivered to each system once the signal returns.
                    </Lead>
                </div>

                <div className={`grid grid-cols-1 gap-8 rounded-ui-lg border border-[#D3DAE2] bg-white p-5 sm:p-8 lg:grid-cols-12 lg:items-center ${shadow}`}>
                    {/* Phone and its queue */}
                    <div className="flex flex-col gap-4 lg:col-span-4">
                        <ExampleLabel>Example: the technician&apos;s phone</ExampleLabel>
                        <div className="rounded-ui-md border border-[#D3DAE2] bg-[#F8FAFC] p-4">
                            <div className="flex items-center justify-between text-sm">
                                <span className="font-medium text-[#2E3033]">Waiting to sync</span>
                                <span className={`flex items-center gap-1.5 ${signal ? "text-[#1C7A4A]" : "text-[#8A5300]"}`}>
                                    {signal ? <Wifi className="size-4" /> : <WifiOff className="size-4" />}
                                    {signal ? "Signal" : "No signal"}
                                </span>
                            </div>
                            <ul className="mt-3 flex min-h-[156px] flex-col gap-2">
                                <AnimatePresence initial={false}>
                                    {queue.map((t) => (
                                        <motion.li key={t} layout initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 40 }} transition={{ duration: 0.4, ease }} className="rounded-[6px] border border-[#E8D3B5] bg-[#FDF8F1] px-3 py-2 text-sm text-[#6B4A1A]">
                                            {TASKS[t]}
                                        </motion.li>
                                    ))}
                                </AnimatePresence>
                                {queue.length === 0 && <li className="py-2 text-sm text-[#8A9099]">Nothing waiting. Everything is delivered.</li>}
                            </ul>
                        </div>
                        <div className="flex flex-wrap gap-3">
                            <button type="button" onClick={flip} aria-pressed={signal} className={`inline-flex min-h-11 items-center gap-2 rounded-ui-sm border px-4 text-sm font-medium transition-colors ${signal ? "border-[#1C7A4A] text-[#1C7A4A]" : "border-[#B26A00] text-[#8A5300]"}`}>
                                {signal ? <WifiOff className="size-4" /> : <Wifi className="size-4" />}
                                {signal ? "Lose signal" : "Get signal back"}
                            </button>
                            <button type="button" onClick={complete} disabled={next >= TASKS.length} className="inline-flex min-h-11 items-center gap-2 rounded-ui-sm bg-[#0061AF] px-4 text-sm font-medium text-white transition-colors hover:bg-[#004174] disabled:opacity-40">
                                Complete a task
                            </button>
                            {next >= TASKS.length && (
                                <button type="button" onClick={reset} className="min-h-11 px-2 text-sm text-[#0061AF] underline-offset-4 hover:underline">Start over</button>
                            )}
                        </div>
                    </div>

                    {/* Link */}
                    <div className="flex items-center justify-center lg:col-span-2">
                        <div className="relative h-16 w-px lg:h-px lg:w-full">
                            <span aria-hidden className={`absolute inset-0 ${signal ? "bg-[#2D8EC5]" : "border-l border-dashed border-[#C9CFD6] lg:border-l-0 lg:border-t"}`} />
                            {signal && <span aria-hidden className="ms-pulse absolute left-0 top-0 size-2 -translate-x-[3px] rounded-[2px] bg-[#0061AF] lg:-translate-y-[3px] lg:translate-x-0" />}
                            <span className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 whitespace-nowrap rounded-[4px] border border-[#D3DAE2] bg-white px-2 py-1 text-xs text-[#55595E]">API layer</span>
                        </div>
                    </div>

                    {/* Systems */}
                    <ul className="flex flex-col gap-3 lg:col-span-6">
                        {TARGETS.map((s) => (
                            <li key={s.name} className="flex items-center justify-between gap-4 rounded-ui-md border border-[#D3DAE2] p-4">
                                <div>
                                    <p className="font-medium text-[#2E3033]">{s.name}</p>
                                    <p className="text-sm text-[#55595E]">{s.gets}</p>
                                </div>
                                <motion.span key={sent.length} initial={sent.length ? { scale: 1.25 } : false} animate={{ scale: 1 }} transition={{ duration: 0.4 }} className="shrink-0 text-sm tabular-nums text-[#55595E]">
                                    <span className="text-lg font-medium text-[#0061AF]">{sent.length}</span> received
                                </motion.span>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
        </section>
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
    const [lang, setLang] = useState("en");
    const c = COPY[lang];
    return (
        <section className={`${section} bg-[#F3F6F9]`}>
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
                <div className="flex flex-col gap-8 lg:col-span-4">
                    <div className="flex flex-col gap-3">
                        <Heading accent="not the desk">UX designed for the floor, </Heading>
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
                            <button key={k} type="button" aria-pressed={lang === k} onClick={() => setLang(k)} className={`min-h-10 rounded-[6px] px-4 text-sm font-medium transition-colors ${lang === k ? "bg-[#00223D] text-white" : "text-[#55595E] hover:text-[#2E3033]"}`}>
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
                                        <div className="relative mt-1 flex min-h-12 items-center gap-2 rounded-[8px] border-2 border-dashed border-[#2D8EC5] px-3 text-[13px] text-[#0061AF]">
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
                <div className="flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between lg:gap-16">
                    <Heading accent="before your users do" className="max-w-[560px]">Tested on the phones people carry, </Heading>
                    <Lead className="max-w-[540px]">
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
                                                    {v === 1 && <Check aria-label="Passed" className="mx-auto size-4 text-[#1C7A4A]" strokeWidth={2.5} />}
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
                                <span className="relative z-10 grid size-7 shrink-0 place-items-center rounded-[6px] border-2 border-[#2D8EC5] bg-white text-xs tabular-nums text-[#0061AF]">{i + 1}</span>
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
                        <Heading accent="to the app stores">From the first site visit </Heading>
                        <Lead>Discovery starts where the work happens: we walk the process with the people who will use the app.</Lead>
                    </div>
                    <ul className="flex flex-col border-t border-[#C9CFD6]">
                        {CAPS.map((c, i) => {
                            const isOpen = open === i;
                            return (
                                <li key={c.name} className="border-b border-[#C9CFD6]">
                                    <button type="button" aria-expanded={isOpen} onClick={() => setOpen(isOpen ? -1 : i)} className="group flex min-h-14 w-full items-center justify-between gap-4 py-3 text-left">
                                        <span className={`text-lg font-medium transition-colors sm:text-xl ${isOpen ? "text-[#0061AF]" : "text-[#2E3033] group-hover:text-[#0061AF]"}`}>{c.name}</span>
                                        <span aria-hidden className="grid size-8 shrink-0 place-items-center rounded-[6px] border border-[#2D8EC5] text-[#2D8EC5] transition-colors group-hover:bg-[#2D8EC5] group-hover:text-white">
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
