"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check } from "lucide-react";

// How we bring order to SAP support: the four steps from playbook section 18,
// shown working on one example ticket. On desktop the ticket stays in view
// beside the steps and changes as each step reaches the middle of the screen;
// on phones each step carries its own copy of the ticket. The ticket is
// illustrative and labelled as an example.

const pad = "px-8 sm:px-[64px]";
const ease = [0.16, 1, 0.3, 1];

const STEPS = [
    {
        title: "Understand the environment",
        text: "We start with your support environment: the landscape, who uses it, how issues are raised today and what is already written down.",
    },
    {
        title: "Classify issues",
        text: "Every issue is classified by type and business impact, so the ones holding up finance or the supply chain come first.",
    },
    {
        title: "Establish escalation paths",
        text: "Clear escalation paths, so everyone knows who acts next and when an issue moves up.",
    },
    {
        title: "Address recurring problems",
        text: "Problems that keep coming back are traced to their cause and closed through agreed processes.",
    },
];

const STATUS = ["Reviewing context", "Classified", "Escalated", "Closed"];

function Row({ label, children }) {
    return (
        <div className="grid grid-cols-[120px_1fr] gap-4 border-t border-[#E2E7EC] py-3 text-sm sm:grid-cols-[150px_1fr] sm:text-base">
            <span className="text-[#55595E]">{label}</span>
            <span className="text-[#2E3033]">{children}</span>
        </div>
    );
}

function StepBody({ step }) {
    if (step === 0) {
        return (
            <>
                <Row label="System">SAP S/4HANA</Row>
                <Row label="Process">Finance, accounts payable</Row>
                <Row label="Raised by">Accounts payable team, by email</Row>
                <Row label="Known history">
                    <span className="text-[#B26A00]">No runbook on file for this process</span>
                </Row>
            </>
        );
    }
    if (step === 1) {
        return (
            <>
                <Row label="Type">Incident</Row>
                <Row label="Business impact">Month-end close blocked for one entity</Row>
                <Row label="Priority">
                    <span className="font-medium text-[#0061AF]">High</span>
                </Row>
                <Row label="Queue">SAP Finance</Row>
            </>
        );
    }
    if (step === 2) {
        const path = [
            { who: "Service desk", state: "done" },
            { who: "Finance functional consultant", state: "now" },
            { who: "Technical team", state: "next" },
        ];
        return (
            <div className="border-t border-[#E2E7EC] pt-4">
                <p className="text-sm text-[#55595E] sm:text-base">Escalation path</p>
                <ol className="mt-3 flex flex-col">
                    {path.map((p, i) => (
                        <li key={p.who} className="relative flex items-center gap-3 pb-4 last:pb-0">
                            {i < path.length - 1 && (
                                <span aria-hidden className={`absolute left-[11px] top-6 h-[calc(100%-16px)] w-px ${p.state === "done" ? "bg-[#2D8EC5]" : "bg-[#D3DAE2]"}`} />
                            )}
                            <span
                                aria-hidden
                                className={`relative grid size-6 shrink-0 place-items-center rounded-full border ${p.state === "done"
                                    ? "border-[#2D8EC5] bg-[#2D8EC5] text-white"
                                    : p.state === "now"
                                        ? "border-[#2D8EC5] bg-white"
                                        : "border-[#D3DAE2] bg-white"
                                    }`}
                            >
                                {p.state === "done" && <Check strokeWidth={2.5} className="size-3.5" />}
                                {p.state === "now" && <span className="size-2.5 rounded-full bg-[#2D8EC5]" />}
                            </span>
                            <span className={`text-sm sm:text-base ${p.state === "next" ? "text-[#8A9099]" : "text-[#2E3033]"} ${p.state === "now" ? "font-medium" : ""}`}>
                                {p.who}
                                {p.state === "now" && <span className="font-normal text-[#55595E]">, working on it now</span>}
                            </span>
                        </li>
                    ))}
                </ol>
            </div>
        );
    }
    return (
        <>
            <Row label="Root cause">Tax code missing for a new vendor group</Row>
            <Row label="Linked tickets">Two earlier tickets with the same cause</Row>
            <Row label="Fix">Configuration corrected and tested</Row>
            <Row label="Documented">
                <span className="text-[#1C7A4A]">Added to the finance runbook</span>
            </Row>
        </>
    );
}

// The example ticket, drawn as a plain support-tool record in the site's light
// card style.
function Ticket({ step }) {
    return (
        <div className="overflow-hidden rounded-ui-lg border border-[#D3DAE2] bg-white shadow-[0px_10px_28px_rgba(10,58,82,0.10)]">
            <div className="flex items-center justify-between gap-4 border-b border-[#E2E7EC] bg-[#F8FAFC] px-5 py-3 sm:px-6">
                <span className="text-sm text-[#55595E]">Example ticket</span>
                <span className="text-sm tabular-nums text-[#55595E]">INC-0412</span>
            </div>

            <div className="flex flex-col gap-5 p-5 sm:p-6">
                <div className="flex flex-col gap-3">
                    <h3 className="text-lg font-medium leading-snug text-[#2E3033] sm:text-xl">Invoice posting fails during month-end close</h3>
                    <div className="flex items-center gap-3">
                        <span aria-hidden className="flex flex-1 gap-1">
                            {STATUS.map((s, i) => (
                                <span key={s} className="h-1 flex-1 overflow-hidden rounded-full bg-[#E2E7EC]">
                                    <span
                                        className="block h-full origin-left bg-[#2D8EC5] transition-transform duration-500 ease-out"
                                        style={{ transform: `scaleX(${i <= step ? 1 : 0})`, transitionDelay: `${i * 60}ms` }}
                                    />
                                </span>
                            ))}
                        </span>
                        <span className="shrink-0 text-sm font-medium text-[#0061AF]">{STATUS[step]}</span>
                    </div>
                </div>

                <div className="min-h-[196px]">
                    <AnimatePresence mode="wait" initial={false}>
                        <motion.div
                            key={step}
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -6 }}
                            transition={{ duration: 0.35, ease }}
                        >
                            <StepBody step={step} />
                        </motion.div>
                    </AnimatePresence>
                </div>
            </div>
        </div>
    );
}

export default function Process() {
    const [active, setActive] = useState(0);
    const stepRefs = useRef([]);

    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) setActive(Number(entry.target.dataset.index));
                });
            },
            { rootMargin: "-45% 0px -45% 0px" }
        );
        stepRefs.current.forEach((node) => node && observer.observe(node));
        return () => observer.disconnect();
    }, []);

    return (
        <section className={`w-full bg-white ${pad} py-16 sm:py-20`}>
            <div className="flex flex-col gap-10 sm:gap-14">
                <div className="flex flex-col gap-3 lg:flex-row lg:items-start lg:justify-between lg:gap-16">
                    <h2 className="text-2xl font-medium leading-tight text-[#2E3033] sm:text-[32px]">
                        How We Bring Order <span className="text-[#2D8EC5]">to SAP Support</span>
                    </h2>
                    <p className="max-w-[520px] text-base font-light leading-[1.5] text-[#55595E] sm:text-lg">
                        We understand the support environment, classify issues, establish escalation paths and address
                        recurring problems through agreed processes. Here is one ticket going through all four.
                    </p>
                </div>

                <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-16">
                    {/* Steps */}
                    <ol className="relative flex flex-col lg:col-span-6">
                        <span aria-hidden className="absolute bottom-0 left-[15px] top-0 hidden w-px bg-[#E2E7EC] lg:block" />
                        <span
                            aria-hidden
                            className="absolute left-[15px] top-0 hidden w-px origin-top bg-[#2D8EC5] transition-[height] duration-500 ease-out lg:block"
                            style={{ height: `${((active + 0.5) / STEPS.length) * 100}%` }}
                        />
                        {STEPS.map((step, index) => {
                            const isActive = index === active;
                            const isDone = index < active;
                            return (
                                <li
                                    key={step.title}
                                    ref={(node) => (stepRefs.current[index] = node)}
                                    data-index={index}
                                    className="relative flex flex-col gap-5 pb-12 last:pb-0 lg:min-h-[48vh] lg:flex-row lg:items-center lg:gap-6 lg:pb-0"
                                >
                                    <span
                                        className={`relative z-10 hidden size-8 shrink-0 place-items-center rounded-full border text-sm tabular-nums transition-colors duration-500 lg:grid ${isActive || isDone ? "border-[#2D8EC5] bg-[#2D8EC5] text-white" : "border-[#D3DAE2] bg-white text-[#8A9099]"
                                            }`}
                                    >
                                        {index + 1}
                                    </span>
                                    <div className="flex flex-col gap-3">
                                        <p className="text-sm text-[#2D8EC5] lg:hidden">Step {index + 1} of {STEPS.length}</p>
                                        <h3 className={`text-xl font-medium transition-colors duration-500 sm:text-2xl ${isActive ? "text-[#2E3033]" : "text-[#2E3033] lg:text-[#8A9099]"}`}>
                                            {step.title}
                                        </h3>
                                        <p className={`max-w-[480px] text-base font-light leading-[1.6] transition-colors duration-500 sm:text-lg ${isActive ? "text-[#55595E]" : "text-[#55595E] lg:text-[#A4A9B0]"}`}>
                                            {step.text}
                                        </p>
                                    </div>
                                    {/* Phones: the ticket at this step */}
                                    <div className="lg:hidden">
                                        <Ticket step={index} />
                                    </div>
                                </li>
                            );
                        })}
                    </ol>

                    {/* Desktop: the ticket stays in view and follows the steps */}
                    <div className="hidden rounded-ui-lg bg-[#F3F6F9] p-10 lg:col-span-6 lg:block xl:p-12">
                        <div className="sticky top-[calc(50vh-200px)]">
                            <Ticket step={active} />
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
