"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Bell, Camera, Check, ClipboardList, FileText, Keyboard, MapPin, PenLine, QrCode, Truck, Inbox, Smartphone, Server, WifiOff, RefreshCw } from "lucide-react";
import { ExampleLabel, Heading, Lead, Photo, Tag, ease, section, shadow } from "@/components/Services/DigitalEngineering/Common";
import techPhoto from "@/assets/Solutions/HumanCapitalManagement/AI_Intelligent_Assistants.webp";
import supplierPhoto from "@/assets/Services/RoboticProcessAutomation/use-case-supply-chain.webp";
import customerPhoto from "@/assets/Services/EInvoicing/why-e-invoicing-bg.webp";
import employeePhoto from "@/assets/Services/MicrosoftAms/hero.webp";
import useAutoCycle from "@/components/Services/Hub/useAutoCycle";

// Mobile Application Development page (playbook section 49). One example job
// runs down the page: a technician's chiller service visit, from paper job
// sheet to an app connected to the maintenance system.

// ---------------------------------------------------------------------------
// 1. Where field work gets stuck. The same job's journey drawn twice: on paper
// it passes through four hands and is typed twice; in an app it goes straight
// to the system. The countable facts come from the drawing itself.
// ---------------------------------------------------------------------------

const PAPER = [
    { Icon: ClipboardList, place: "On site", what: "Job sheet filled in by hand", issue: "Paper-based process" },
    { Icon: Truck, place: "End of shift", what: "Sheets carried back in the van", issue: "Delayed update" },
    { Icon: Inbox, place: "Next morning", what: "Office reads the handwriting, calls to check", issue: "Fragmented communication" },
    { Icon: Keyboard, place: "Office", what: "Typed into the maintenance system", issue: "Duplicate entry" },
    { Icon: Server, place: "System", what: "Job closed, customer told" },
];
const APP = [
    { Icon: Smartphone, place: "On site", what: "Checklist, photos and signature in the app" },
    { Icon: Server, place: "System", what: "Job closed as the technician submits, customer told" },
];

export function FieldGap() {
    const { active: appStep, setActive: setAppStep, bind } = useAutoCycle(2, 4000);
    const app = appStep === 1;
    const setApp = (v) => setAppStep(v ? 1 : 0);
    const reduce = useReducedMotion();
    const steps = app ? APP : PAPER;
    return (
        <section {...bind} className={`${section} bg-white`}>
            <div className="flex flex-col gap-10 sm:gap-12">
                <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between lg:gap-16">
                    <div className="flex max-w-[700px] flex-col gap-3">
                        <Heading accent="the Site and the Office">Where Field Work Gets Stuck Between </Heading>
                        <Lead>
                            Paper-based field processes, delayed updates, fragmented communication and duplicate entry. Follow
                            one job sheet and count the hand-offs.
                        </Lead>
                    </div>
                    <div role="group" aria-label="Job sheet" className="inline-flex w-fit rounded-ui-sm border border-[#C9CFD6] bg-white p-1">
                        {[
                            [false, "On paper"],
                            [true, "In an app"],
                        ].map(([val, label]) => (
                            <button
                                key={label}
                                type="button"
                                aria-pressed={app === val}
                                onClick={() => setApp(val)} onMouseEnter={() => setApp(val)} onFocus={() => setApp(val)}
                                className={`min-h-10 rounded-[6px] px-5 text-sm font-medium transition-colors duration-300 sm:text-base ${app === val ? "bg-[#00223D] text-white" : "cursor-pointer text-[#55595E] hover:bg-[#F1F3F5] hover:text-[#00223D]"}`}
                            >
                                {label}
                            </button>
                        ))}
                    </div>
                </div>

                <div className="flex flex-col gap-6">
                    <ExampleLabel>Example: one chiller service visit</ExampleLabel>
                    <div className="relative">
                        <span aria-hidden className="absolute left-[23px] top-6 bottom-6 w-px bg-[#C9CFD6] lg:left-6 lg:right-6 lg:top-[23px] lg:bottom-auto lg:h-px lg:w-auto" />
                        <AnimatePresence mode="popLayout" initial={false}>
                            <motion.ol
                                key={String(app)}
                                initial={reduce ? false : { opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -6 }}
                                transition={{ duration: 0.4, ease }}
                                className={`relative grid grid-cols-1 gap-6 ${app ? "lg:grid-cols-2" : "lg:grid-cols-5"}`}
                            >
                                {steps.map(({ Icon, place, what, issue }, i) => (
                                    <li key={what} className="flex gap-4 lg:flex-col lg:gap-4 lg:pr-6">
                                        <span className={`relative z-10 grid size-12 shrink-0 place-items-center rounded-[10px] border ${app ? "border-[#5189C5] bg-[#ECF2F9] text-[#0061AF]" : "border-[#D3DAE2] bg-white text-[#005192]"}`}>
                                            <Icon aria-hidden strokeWidth={1.75} className="size-6" />
                                        </span>
                                        <div className="flex flex-col gap-1.5">
                                            <span className="text-sm text-[#8A9099]">{place}</span>
                                            <span className="text-base font-medium leading-snug text-[#2E3033] sm:text-lg">{what}</span>
                                            {issue && (
                                                <span className="mt-1 w-fit rounded-[4px] border border-[#C9D0D8] bg-[#F1F3F5] px-2 py-0.5 text-xs font-medium text-[#1A3454]">{issue}</span>
                                            )}
                                        </div>
                                    </li>
                                ))}
                            </motion.ol>
                        </AnimatePresence>
                    </div>
                    <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-ui-md border border-[#E2E7EC] bg-[#E2E7EC] sm:grid-cols-3">
                        {[
                            ["Hand-offs", app ? "1" : "4"],
                            ["Times the job is typed", app ? "Once" : "Twice"],
                            ["Office knows the job is done", app ? "On submit" : "Next day"],
                        ].map(([k, v]) => (
                            <div key={k} className="flex flex-col gap-1 bg-white p-4 sm:p-5">
                                <dt className="text-sm text-[#55595E]">{k}</dt>
                                <dd className={`text-xl font-medium transition-colors duration-300 ${app ? "text-[#00794C]" : "text-[#1A3454]"}`}>{v}</dd>
                            </div>
                        ))}
                    </dl>
                </div>
            </div>
        </section>
    );
}

// ---------------------------------------------------------------------------
// 2. User context. Mobile apps serve field teams, suppliers, customers and
// employees (playbook 49); each works somewhere different. Choosing a user
// swaps the photograph and the conditions the app has to be designed for.
// ---------------------------------------------------------------------------

const USERS = [
    {
        id: "tech",
        name: "Field technician",
        photo: techPhoto,
        alt: "A technician in a hard hat and high-visibility jacket inspecting equipment",
        needs: "Today's jobs, the asset's history, a checklist and a way to close the job on site.",
        context: ["Outdoors in glare and heat", "Gloves on, one hand free", "Weak signal in plant rooms"],
    },
    {
        id: "supplier",
        name: "Supplier and driver",
        photo: supplierPhoto,
        alt: "Warehouse staff checking deliveries on a phone and paperwork",
        needs: "Delivery slots, proof of delivery and quick answers about what was ordered.",
        context: ["Moving between sites", "Shared or older phones", "Arabic and English"],
    },
    {
        id: "customer",
        name: "Customer",
        photo: customerPhoto,
        alt: "A customer reviewing information on a tablet in an office",
        needs: "When the technician arrives, what was done and the report, without calling anyone.",
        context: ["Uses it occasionally", "No training", "Expects updates, not forms"],
    },
    {
        id: "employee",
        name: "Employee",
        photo: employeePhoto,
        alt: "An employee approving a request on a tablet at a desk",
        needs: "Approvals, requests and schedules that would otherwise wait for a laptop.",
        context: ["Between meetings", "Short sessions", "Company sign-in"],
    },
];

export function UserContext() {
    // Steps through the four users on its own; hovering or focusing a user
    // shows them and pauses the cycle until the pointer or focus leaves.
    const { active: sel, setActive: setSel, playing, bind } = useAutoCycle(USERS.length, 4500);
    const u = USERS[sel];
    return (
        <section className={`${section} bg-[#F3F6F9]`}>
            <div {...bind} className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-16">
                <div className="flex flex-col gap-8 lg:col-span-5">
                    <div className="flex flex-col gap-3">
                        <Heading accent="Where They Are">Designed for Who Uses It, and </Heading>
                        <Lead>
                            We assess user context and operational processes first. The same job looks different to the
                            person on site, the supplier, the customer and the office.
                        </Lead>
                    </div>
                    <div role="tablist" aria-label="Users" className="flex flex-col border-t border-[#C9CFD6]">
                        {USERS.map((x, i) => (
                            <button
                                key={x.id}
                                type="button"
                                role="tab"
                                aria-selected={i === sel}
                                onClick={() => setSel(i)}
                                onMouseEnter={() => setSel(i)}
                                onFocus={() => setSel(i)}
                                className={`relative flex min-h-14 cursor-pointer items-center justify-between border-b border-[#C9CFD6] px-3 text-left text-lg font-medium transition-colors duration-300 sm:text-xl ${i === sel ? "bg-white text-[#0061AF]" : "text-[#2E3033] hover:bg-[#E4E7EB] hover:text-[#0061AF]"}`}
                            >
                                {i === sel && (
                                    <span aria-hidden className="absolute inset-x-0 bottom-[-1px] h-[2px] overflow-hidden bg-[#AFC9E6]">
                                        <motion.span
                                            key={`${sel}-${playing}`}
                                            className="block h-full origin-left bg-[#0061AF]"
                                            initial={{ scaleX: playing ? 0 : 1 }}
                                            animate={{ scaleX: 1 }}
                                            transition={{ duration: playing ? 4.5 : 0, ease: "linear" }}
                                        />
                                    </span>
                                )}
                                {x.name}
                                <span aria-hidden className={`h-px bg-[#0061AF] transition-all duration-500 ${i === sel ? "w-10" : "w-0"}`} />
                            </button>
                        ))}
                    </div>
                </div>

                <div className="relative lg:col-span-7">
                    <AnimatePresence mode="wait" initial={false}>
                        <motion.div key={u.id} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.35 }}>
                            <Photo src={u.photo} alt={u.alt} className="aspect-[4/3] lg:aspect-[5/4]" />
                        </motion.div>
                    </AnimatePresence>
                    <div className={`relative -mt-16 mx-4 rounded-ui-md border border-[#D3DAE2] bg-white p-5 sm:mx-8 sm:p-6 lg:absolute lg:bottom-6 lg:left-6 lg:mx-0 lg:mt-0 lg:w-[380px] ${shadow}`}>
                        <AnimatePresence mode="wait" initial={false}>
                            <motion.div key={u.id} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.3, ease }} className="flex flex-col gap-4">
                                <div>
                                    <p className="text-sm text-[#55595E]">Needs from the app</p>
                                    <p className="mt-1 text-base leading-[1.5] text-[#2E3033]">{u.needs}</p>
                                </div>
                                <div>
                                    <p className="text-sm text-[#55595E]">Design for</p>
                                    <ul className="mt-2 flex flex-col gap-1.5">
                                        {u.context.map((c) => (
                                            <li key={c} className="flex items-center gap-2.5 text-base text-[#2E3033]">
                                                <Check aria-hidden strokeWidth={2.25} className="size-4 shrink-0 text-[#0061AF]" />
                                                {c}
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            </motion.div>
                        </AnimatePresence>
                    </div>
                </div>
            </div>
        </section>
    );
}

// ---------------------------------------------------------------------------
// 3. The phone follows the job. Five steps of the visit; on desktop the phone
// stays in view and its screen changes as each step reaches the middle of the
// screen. Phones show each screen under its step.
// ---------------------------------------------------------------------------

const JOB_STEPS = [
    { title: "The job arrives", text: "The technician gets the job on the phone with the address, the asset and its last service, instead of a printed list." },
    { title: "On site, the right asset", text: "Scanning the asset's code opens its history, so the work is logged against the right unit." },
    { title: "The inspection, with or without signal", text: "Readings, photos and notes go into a checklist. In a plant room with no signal, everything is saved on the phone." },
    { title: "Signed off on the spot", text: "The customer signs on the screen and the parts used are recorded while the technician is still there." },
    { title: "Synced to the system", text: "Back in signal, the job syncs to the maintenance system, the order closes and the customer gets the report." },
];

function Screen({ step }) {
    const row = "flex items-center justify-between border-b border-[#EEF1F4] py-2.5 text-[13px]";
    return (
        <div className="flex h-full flex-col bg-[#F8FAFC] text-[#2E3033]">
            <div className="flex items-center justify-between bg-[#00223D] px-4 pb-3 pt-8 text-white">
                <span className="text-sm font-medium">Jobs</span>
                {step === 2 ? (
                    <span className="flex items-center gap-1 text-[11px] text-[#C9D0D8]"><WifiOff className="size-3.5" /> Offline</span>
                ) : (
                    <span className="text-[11px] text-white/70">10:24</span>
                )}
            </div>
            <div className="flex-1 overflow-hidden p-3">
                <AnimatePresence mode="wait" initial={false}>
                    <motion.div key={step} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} transition={{ duration: 0.3, ease }} className="flex flex-col gap-3">
                        {step === 0 && (
                            <>
                                <div className="flex items-start gap-3 rounded-[10px] bg-white p-3 shadow-[0_2px_8px_rgba(0,0,0,0.08)]">
                                    <Bell className="mt-0.5 size-4 shrink-0 text-[#0061AF]" />
                                    <div className="text-[13px] leading-snug"><b className="font-medium">New job</b><br />Chiller service, Building C, 10:30</div>
                                </div>
                                <div className="rounded-[10px] bg-white p-3">
                                    <p className="text-[11px] text-[#8A9099]">Today</p>
                                    {[["Chiller service", "Building C", "10:30"], ["Pump check", "Building A", "13:00"], ["Filter change", "Warehouse 2", "15:30"]].map(([a, b, c]) => (
                                        <div key={a} className={row}><span><b className="font-medium">{a}</b><br /><span className="text-[#8A9099]">{b}</span></span><span className="tabular-nums text-[#55595E]">{c}</span></div>
                                    ))}
                                </div>
                            </>
                        )}
                        {step === 1 && (
                            <>
                                <div className="grid aspect-square place-items-center rounded-[10px] border-2 border-dashed border-[#5189C5] bg-white">
                                    <QrCode className="size-16 text-[#00223D]" strokeWidth={1.25} />
                                </div>
                                <div className="rounded-[10px] bg-white p-3 text-[13px]">
                                    <p className="font-medium">Asset CH-02, chiller</p>
                                    <p className="text-[#8A9099]">Last service: 14 August, filter replaced</p>
                                    <p className="mt-2 flex items-center gap-1 text-[#00794C]"><MapPin className="size-3.5" /> Checked in on site</p>
                                </div>
                            </>
                        )}
                        {step === 2 && (
                            <>
                                <div className="rounded-[10px] bg-[#F1F3F5] p-2.5 text-[12px] text-[#1A3454]">No signal. Saved on this phone, will sync later.</div>
                                <div className="rounded-[10px] bg-white p-3">
                                    {[["Supply temperature", "6.8 °C"], ["Return temperature", "12.1 °C"], ["Refrigerant pressure", "OK"], ["Unusual noise", "No"]].map(([a, b]) => (
                                        <div key={a} className={row}><span>{a}</span><span className="font-medium tabular-nums">{b}</span></div>
                                    ))}
                                </div>
                                <div className="flex gap-2">
                                    <div className="grid size-16 place-items-center rounded-[8px] bg-[#C9D6E2]"><Camera className="size-5 text-[#55595E]" /></div>
                                    <div className="grid size-16 place-items-center rounded-[8px] bg-[#C9D6E2]"><Camera className="size-5 text-[#55595E]" /></div>
                                </div>
                            </>
                        )}
                        {step === 3 && (
                            <>
                                <div className="rounded-[10px] bg-white p-3 text-[13px]">
                                    <p className="text-[11px] text-[#8A9099]">Parts used</p>
                                    <div className={row}><span>Filter set</span><span>1</span></div>
                                    <div className={row}><span>Gasket</span><span>2</span></div>
                                </div>
                                <div className="rounded-[10px] bg-white p-3">
                                    <p className="text-[11px] text-[#8A9099]">Customer signature</p>
                                    <svg viewBox="0 0 200 60" className="mt-1 h-14 w-full"><path d="M10 40 C30 10, 40 55, 60 30 S90 20, 100 38 S130 50, 150 22 S175 30, 190 28" fill="none" stroke="#00223D" strokeWidth="2" strokeLinecap="round" /></svg>
                                    <p className="flex items-center gap-1 text-[12px] text-[#55595E]"><PenLine className="size-3.5" /> Signed by the facility manager</p>
                                </div>
                            </>
                        )}
                        {step === 4 && (
                            <>
                                <div className="flex items-center gap-2 rounded-[10px] bg-[#EEF6F1] p-3 text-[13px] text-[#00794C]"><RefreshCw className="size-4" /> Synced with SAP Plant Maintenance</div>
                                <div className="rounded-[10px] bg-white p-3 text-[13px]">
                                    <div className={row}><span>Maintenance order</span><span className="tabular-nums">4100023</span></div>
                                    <div className={row}><span>Status</span><Tag tone="green">Closed</Tag></div>
                                    <div className={row}><span>Report sent to customer</span><Check className="size-4 text-[#00794C]" /></div>
                                </div>
                            </>
                        )}
                    </motion.div>
                </AnimatePresence>
            </div>
            <div className="border-t border-[#E2E7EC] bg-white p-3">
                <div className="rounded-[10px] bg-[#0061AF] py-3 text-center text-sm font-medium text-white">
                    {["Start job", "Begin inspection", "Next: sign-off", "Close job", "Done"][step]}
                </div>
            </div>
        </div>
    );
}

export function Phone({ step, className = "" }) {
    return (
        <div className={`relative mx-auto aspect-[9/18.5] w-[280px] rounded-[40px] border-[10px] border-[#14181D] bg-[#14181D] shadow-[0_20px_50px_rgba(0,34,61,0.25)] ${className}`}>
            <span aria-hidden className="absolute left-1/2 top-2 z-10 h-5 w-24 -translate-x-1/2 rounded-full bg-[#14181D]" />
            <div className="h-full overflow-hidden rounded-[30px]">
                <Screen step={step} />
            </div>
        </div>
    );
}

export function JobFlow() {
    const [active, setActive] = useState(0);
    const refs = useRef([]);
    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => entries.forEach((e) => e.isIntersecting && setActive(Number(e.target.dataset.index))),
            { rootMargin: "-45% 0px -45% 0px" }
        );
        refs.current.forEach((n) => n && observer.observe(n));
        return () => observer.disconnect();
    }, []);

    return (
        <section id="job" className={`${section} scroll-mt-[68px] bg-white`}>
            <div className="flex flex-col gap-10 sm:gap-14">
                <div className="flex flex-col gap-3">
                    <Heading accent="from Start to Finish" className="max-w-[560px]">One Job on the Phone, </Heading>
                    <Lead className="max-w-[767px]">
                        A mobile experience planned around the work and connected to the systems behind it. Scroll through
                        the chiller service visit.
                    </Lead>
                </div>
                <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-16">
                    <ol className="relative flex flex-col lg:col-span-6">
                        <span aria-hidden className="absolute bottom-0 left-[15px] top-0 hidden w-px bg-[#E2E7EC] lg:block" />
                        <span aria-hidden className="absolute left-[15px] top-0 hidden w-px bg-[#5189C5] transition-[height] duration-500 lg:block" style={{ height: `${((active + 0.5) / JOB_STEPS.length) * 100}%` }} />
                        {JOB_STEPS.map((s, i) => {
                            const on = i === active;
                            return (
                                <li
                                    key={s.title}
                                    ref={(n) => {
                                        refs.current[i] = n;
                                    }}
                                    data-index={i}
                                    className="relative flex flex-col gap-5 pb-14 last:pb-0 lg:min-h-[46vh] lg:flex-row lg:items-center lg:gap-6 lg:pb-0"
                                >
                                    <span className={`relative z-10 hidden size-8 shrink-0 place-items-center rounded-[6px] border text-sm tabular-nums transition-colors duration-500 lg:grid ${i <= active ? "border-[#5189C5] bg-[#5189C5] text-white" : "border-[#D3DAE2] bg-white text-[#8A9099]"}`}>
                                        {i + 1}
                                    </span>
                                    <div className="flex flex-col gap-3">
                                        <p className="text-sm text-[#5189C5] lg:hidden">Step {i + 1} of {JOB_STEPS.length}</p>
                                        <h3 className={`text-xl font-medium transition-colors duration-500 sm:text-2xl ${on ? "text-[#2E3033]" : "text-[#2E3033] lg:text-[#8A9099]"}`}>{s.title}</h3>
                                        <p className={`max-w-[460px] text-base font-light leading-[1.6] transition-colors duration-500 sm:text-lg ${on ? "text-[#55595E]" : "text-[#55595E] lg:text-[#A4A9B0]"}`}>{s.text}</p>
                                    </div>
                                    <div className="lg:hidden">
                                        <Phone step={i} className="w-[240px]" />
                                    </div>
                                </li>
                            );
                        })}
                    </ol>
                    <div className="hidden rounded-ui-lg bg-[#F3F6F9] py-12 lg:col-span-6 lg:block">
                        <div className="sticky top-[calc(50vh-290px)]">
                            <p className="mb-5 text-center text-sm text-[#55595E]">Example: the technician&apos;s app</p>
                            <Phone step={active} />
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}

// ---------------------------------------------------------------------------
// 4. Native or cross-platform. A balance: a centre spine, with each factor
// sitting on the side it argues for. Bars slide out from the spine once.
// ---------------------------------------------------------------------------

const FACTORS = [
    { text: "Heavy use of camera, Bluetooth or sensors", side: "native" },
    { text: "One team building for iOS and Android", side: "cross" },
    { text: "Must look and behave exactly like each platform", side: "native" },
    { text: "The same release day on both app stores", side: "cross" },
    { text: "Demanding graphics or animation", side: "native" },
    { text: "Shares logic with a web application", side: "cross" },
];

export function PlatformChoice() {
    const reduce = useReducedMotion();
    const slide = (i, native) =>
        reduce
            ? {}
            : {
                initial: { opacity: 0, x: native ? 18 : -18 },
                whileInView: { opacity: 1, x: 0 },
                viewport: { once: true, amount: 0.6 },
                transition: { duration: 0.4, ease, delay: i * 0.065 },
            };

    return (
        <section className={`${section} bg-[#F3F6F9]`}>
            <div className="flex flex-col gap-10">
                <div className="flex max-w-[820px] flex-col gap-3">
                    <Heading accent="or Cross-Platform">Native iOS and Android, </Heading>
                    <Lead>Both are good answers to different questions. This is where our conversation starts, not where it ends.</Lead>
                </div>

                <div className="flex flex-col gap-7">
                    <div className="rounded-ui-lg border border-[#E2E6EC] bg-white px-[18px] py-[22px] shadow-[0_1px_2px_rgba(15,23,42,0.04),0_4px_12px_rgba(15,23,42,0.025)] sm:px-6 sm:py-7 lg:px-10 lg:pb-8 lg:pt-9">
                        {/* Column headers */}
                        <div className="mb-[18px] grid grid-cols-1 gap-4 sm:mb-[22px] sm:grid-cols-2 sm:gap-8 lg:gap-12">
                            <div className="sm:text-right">
                                <h3 className="mb-1.5 text-xl font-medium text-[#2E3033]">Native</h3>
                                <p className="text-sm leading-[1.45] text-[#55595E]">Swift for iOS, Kotlin for Android. Full device access, two codebases.</p>
                            </div>
                            <div>
                                <h3 className="mb-1.5 text-xl font-medium text-[#0061AF]">Cross-platform</h3>
                                <p className="text-sm leading-[1.45] text-[#55595E]">One codebase for both stores, such as Flutter or React Native.</p>
                            </div>
                        </div>

                        {/* Balance beam and fulcrum */}
                        <div aria-hidden className="relative mb-2 hidden h-[18px] items-center sm:flex">
                            <span className="h-px w-full bg-[#C9CFD6]" />
                            <svg viewBox="0 0 14 10" className="absolute left-1/2 top-1/2 h-2.5 w-3.5 -translate-x-1/2 -translate-y-1/4 text-[#8A9099]">
                                <path d="M7 1L13 9H1L7 1Z" fill="#fff" stroke="currentColor" strokeWidth="1.3" />
                            </svg>
                        </div>

                        <div className="relative pb-[18px] pt-1 sm:pb-6 sm:pt-4">
                            <span aria-hidden className="pointer-events-none absolute inset-y-0 left-1/2 hidden w-px -translate-x-1/2 bg-[#C9CFD6] sm:block" />
                            <ul className="flex flex-col gap-2.5 sm:gap-3.5">
                                {FACTORS.map((f, i) => {
                                    const native = f.side === "native";
                                    return (
                                        <li key={f.text} className="grid grid-cols-1 items-center sm:grid-cols-2">
                                            <div className={`flex ${native ? "sm:col-start-1 sm:justify-end sm:pr-3.5 lg:pr-5" : "sm:col-start-2 sm:justify-start sm:pl-3.5 lg:pl-5"}`}>
                                                <motion.div
                                                    {...slide(i, native)}
                                                    className={`flex w-full flex-col items-start gap-1 rounded-[6px] border border-[#0061AF] px-3.5 py-3 text-sm font-medium leading-snug transition-colors duration-200 sm:min-h-[52px] sm:max-w-[440px] sm:flex-row sm:items-center lg:px-[18px] lg:text-[15px] ${native ? "bg-white text-[#2E3033] hover:bg-[#F8FAFC] sm:justify-end sm:text-right" : "bg-[#0061AF] text-white hover:border-[#004174] hover:bg-[#004174] sm:justify-start"}`}
                                                >
                                                    <span className={`text-[11px] font-medium uppercase tracking-[0.04em] sm:sr-only ${native ? "text-[#0061AF]" : "text-white"}`}>
                                                        {native ? "Native" : "Cross-platform"}
                                                        <span className="sr-only">: </span>
                                                    </span>
                                                    <span>{f.text}</span>
                                                </motion.div>
                                            </div>
                                        </li>
                                    );
                                })}
                            </ul>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
