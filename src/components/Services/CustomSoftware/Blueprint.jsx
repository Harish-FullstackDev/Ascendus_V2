"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Heading, Lead } from "./Sections";

// 3. Blueprint before build. Playbook 44: "We define the problem, users,
// workflow and interfaces before shaping the solution scope." The steps scroll
// on the left while the purchase request blueprint beside them gains one layer
// per step: the problem, the role lanes, the workflow, the systems, then the
// first-release boundary. Phones get each layer as plain blocks under its step.

const pad = "px-8 sm:px-[64px]";

const STEPS = [
    {
        title: "The problem, in one sentence",
        text: "We start by writing the problem down in words the business recognises. If we can't agree on that sentence, we are not ready to build.",
    },
    {
        title: "Everyone who touches it",
        text: "Every role that raises, approves or acts on a request gets a lane, including the ones who only appear when an amount crosses a limit.",
    },
    {
        title: "The workflow, exceptions included",
        text: "Each step, decision and hand-off is drawn from how the work runs today, not from how the policy document says it should.",
    },
    {
        title: "The systems it must talk to",
        text: "Systems the application reads from or writes to are named early. Here: SAP S/4HANA for budgets and orders, Microsoft sign-in, and notifications.",
    },
    {
        title: "Only then, the scope",
        text: "With the picture agreed, we mark what goes into the first release and what waits, so version one is useful and small enough to ship.",
    },
];

const PROBLEM = "Approvals above SAR 50,000 stall in email, and nobody can see where a request is.";

// Geometry (viewBox 700 x 470)
const LANES = ["Requester", "Department head", "General manager", "Procurement"];
const LANE_TOP = 80;
const LANE_H = 76;
const laneY = (i) => LANE_TOP + i * LANE_H;
const NODES = [
    { label: "Raise request", x: 136, lane: 0 },
    { label: "Department approval", x: 256, lane: 1 },
    { label: "GM approval", x: 432, lane: 2 },
    { label: "Create purchase order", x: 432, lane: 3 },
];
const NODE = { w: 100, h: 40 };
const nodeY = (n) => laneY(n.lane) + (LANE_H - NODE.h) / 2;
const DIAMOND = { cx: 396, cy: laneY(1) + LANE_H / 2, r: 26 };
const SYSTEMS = [
    { label: "Microsoft Entra ID", sub: "Sign-in and roles", cy: laneY(0) + LANE_H / 2 },
    { label: "Email and Teams", sub: "Approver alerts", cy: 232 },
    { label: "SAP S/4HANA", sub: "Budgets, orders", cy: laneY(3) + LANE_H / 2 },
];
const SYS = { x: 576, w: 124, h: 48 };

const EDGES = [
    "M186 138 V194 H256", // request -> department approval
    `M356 194 H${DIAMOND.cx - DIAMOND.r}`, // -> decision
    `M${DIAMOND.cx + DIAMOND.r} 194 H482 V250`, // yes -> GM
    `M${DIAMOND.cx} ${DIAMOND.cy + DIAMOND.r} V346 H432`, // no -> PO
    "M482 290 V326", // GM -> PO
];
// Where each workflow edge ends, and which way its arrowhead points.
const HEADS = [
    { x: 256, y: 194, dir: "right" },
    { x: DIAMOND.cx - DIAMOND.r, y: 194, dir: "right" },
    { x: 482, y: 250, dir: "down" },
    { x: 432, y: 346, dir: "right" },
    { x: 482, y: 326, dir: "down" },
];
const head = ({ x, y, dir }) =>
    dir === "right" ? `M${x - 8} ${y - 4} L${x} ${y} L${x - 8} ${y + 4} Z` : `M${x - 4} ${y - 8} L${x} ${y} L${x + 4} ${y - 8} Z`;
// Draw order: the >50k exception branches come first, the layer is about them.
const EDGE_DELAY = [0.2, 0, 0.12, 0.12, 0.3];

const LINKS = ["M236 118 H576", "M532 270 H556 V232 H576", "M532 346 H576"];

function Layer({ show, children }) {
    return (
        <g style={{ opacity: show ? 1 : 0.07, transition: "opacity 500ms cubic-bezier(.16,1,.3,1)" }} aria-hidden={!show}>
            {children}
        </g>
    );
}

function Diagram({ step }) {
    const reduce = useReducedMotion();
    const draw = (on, delay = 0) =>
        reduce
            ? {}
            : {
                initial: false,
                animate: { pathLength: on ? 1 : 0 },
                transition: { duration: on ? 0.45 : 0.2, delay: on ? delay : 0, ease: [0.16, 1, 0.3, 1] },
            };

    return (
        <svg viewBox="0 0 700 470" role="img" aria-label="Blueprint of the purchase request process" className="h-auto w-full font-switzer">
            <defs>
            </defs>

            {/* Problem */}
            <Layer show={step >= 0}>
                <rect x="0.5" y="0.5" width="699" height="56" rx="6" fill={step === 0 ? "#E8F1FA" : "#F3F6F9"} stroke={step === 0 ? "#2D8EC5" : "#D3DAE2"} style={{ transition: "all 500ms" }} />
                <text x="18" y="24" fontSize="12" fill="#55595E">Problem</text>
                <text x="18" y="44" fontSize="15" fontWeight="500" fill="#2E3033">{PROBLEM}</text>
            </Layer>

            {/* Lanes */}
            <Layer show={step >= 1}>
                {LANES.map((l, i) => (
                    <g key={l}>
                        <rect x="0" y={laneY(i)} width="548" height={LANE_H} fill={i % 2 ? "#FFFFFF" : "#F8FAFC"} />
                        <line x1="0" x2="548" y1={laneY(i)} y2={laneY(i)} stroke="#E2E7EC" />
                        <text x="12" y={laneY(i) + LANE_H / 2 + 5} fontSize="13" fill={step === 1 ? "#0061AF" : "#55595E"} fontWeight={step === 1 ? 500 : 400}>{l}</text>
                    </g>
                ))}
                <line x1="0" x2="548" y1={laneY(4)} y2={laneY(4)} stroke="#E2E7EC" />
                <line x1="120" x2="120" y1={LANE_TOP} y2={laneY(4)} stroke="#E2E7EC" />
            </Layer>

            {/* Workflow */}
            <Layer show={step >= 2}>
                {EDGES.map((d, i) => (
                    <motion.path key={d} d={d} fill="none" stroke="#2D8EC5" strokeWidth="1.5" {...draw(step >= 2, EDGE_DELAY[i])} />
                ))}
                {/* Each arrowhead arrives as its line finishes drawing */}
                {HEADS.map((h, i) => (
                    <motion.path
                        key={i}
                        d={head(h)}
                        fill="#2D8EC5"
                        initial={false}
                        animate={{ opacity: step >= 2 ? 1 : 0 }}
                        transition={{ duration: 0.15, delay: step >= 2 && !reduce ? EDGE_DELAY[i] + 0.4 : 0 }}
                    />
                ))}
                {NODES.map((n) => (
                    <g key={n.label}>
                        <rect x={n.x} y={nodeY(n)} width={NODE.w} height={NODE.h} rx="4" fill={step === 2 ? "#004174" : "#FFFFFF"} stroke="#004174" style={{ transition: "fill 500ms" }} />
                        <foreignObject x={n.x} y={nodeY(n)} width={NODE.w} height={NODE.h}>
                            <div className={`flex h-full items-center justify-center px-1.5 text-center text-[12px] leading-[1.15] ${step === 2 ? "text-white" : "text-[#004174]"}`} style={{ transition: "color 500ms" }}>
                                {n.label}
                            </div>
                        </foreignObject>
                    </g>
                ))}
                <path
                    d={`M${DIAMOND.cx} ${DIAMOND.cy - DIAMOND.r} L${DIAMOND.cx + DIAMOND.r} ${DIAMOND.cy} L${DIAMOND.cx} ${DIAMOND.cy + DIAMOND.r} L${DIAMOND.cx - DIAMOND.r} ${DIAMOND.cy} Z`}
                    fill="#FFFFFF"
                    stroke="#004174"
                />
                <text x={DIAMOND.cx} y={DIAMOND.cy + 4} fontSize="11" textAnchor="middle" fill="#004174">&gt;50k</text>
                <text x="436" y="186" fontSize="11" fill="#55595E">Yes</text>
                <text x="404" y="244" fontSize="11" fill="#55595E">No</text>
            </Layer>

            {/* Systems */}
            <Layer show={step >= 3}>
                {LINKS.map((d, i) => (
                    <motion.path key={d} d={d} fill="none" stroke="#8A9099" strokeWidth="1.25" strokeDasharray="4 4" {...draw(step >= 3, i * 0.12)} />
                ))}
                {SYSTEMS.map((s) => (
                    <g key={s.label}>
                        <rect x={SYS.x} y={s.cy - SYS.h / 2} width={SYS.w} height={SYS.h} rx="4" fill={step === 3 ? "#E8F1FA" : "#FFFFFF"} stroke={step === 3 ? "#2D8EC5" : "#C9CFD6"} style={{ transition: "all 500ms" }} />
                        <text x={SYS.x + 10} y={s.cy - 3} fontSize="12" fontWeight="500" fill="#2E3033">{s.label}</text>
                        <text x={SYS.x + 10} y={s.cy + 14} fontSize="11" fill="#55595E">{s.sub}</text>
                    </g>
                ))}
            </Layer>

            {/* Scope */}
            <Layer show={step >= 4}>
                <rect x="128" y="90" width="416" height="286" rx="6" fill="none" stroke="#0061AF" strokeWidth="1.5" strokeDasharray="6 5" />
                <rect x="440" y="80" width="96" height="20" rx="3" fill="#0061AF" />
                <text x="488" y="94" fontSize="11" textAnchor="middle" fill="#FFFFFF" fontWeight="500">Release 1</text>
                <rect x="0.5" y="404.5" width="547" height="50" rx="6" fill="#FFFFFF" stroke="#C9CFD6" strokeDasharray="4 4" />
                <text x="16" y="426" fontSize="12" fill="#55595E">Later releases</text>
                <text x="16" y="444" fontSize="13" fill="#2E3033">Supplier portal, invoice matching</text>
            </Layer>
        </svg>
    );
}

// The same layer for phones, as blocks instead of a drawing.
function PhoneLayer({ step }) {
    const box = "rounded-ui-sm border border-[#D3DAE2] bg-white p-4";
    if (step === 0) {
        return (
            <div className={`${box} border-[#2D8EC5] bg-[#E8F1FA]`}>
                <p className="text-sm text-[#55595E]">Problem</p>
                <p className="mt-1 text-base font-medium text-[#2E3033]">{PROBLEM}</p>
            </div>
        );
    }
    if (step === 1) {
        const when = ["Raises requests", "Approves for the department", "Approves above SAR 50,000", "Creates the purchase order"];
        return (
            <ul className={`${box} flex flex-col p-0`}>
                {LANES.map((l, i) => (
                    <li key={l} className="flex justify-between gap-4 border-b border-[#E2E7EC] px-4 py-3 last:border-0">
                        <span className="font-medium text-[#2E3033]">{l}</span>
                        <span className="text-right text-sm text-[#55595E]">{when[i]}</span>
                    </li>
                ))}
            </ul>
        );
    }
    if (step === 2) {
        const flow = ["Raise request", "Department approval", "Above SAR 50,000?", "Yes: GM approval", "Create purchase order"];
        return (
            <ol className="flex flex-col gap-2">
                {flow.map((f, i) => (
                    <li key={f} className={`${box} py-3 ${i === 2 ? "border-dashed" : ""} ${i === 3 ? "ml-6" : ""}`}>
                        <span className="text-[#004174]">{f}</span>
                        {i === 2 && <span className="block text-sm text-[#55595E]">No: straight to the purchase order</span>}
                    </li>
                ))}
            </ol>
        );
    }
    if (step === 3) {
        return (
            <ul className="flex flex-col gap-2">
                {SYSTEMS.map((s) => (
                    <li key={s.label} className={`${box} flex justify-between gap-4 py-3`}>
                        <span className="font-medium text-[#2E3033]">{s.label}</span>
                        <span className="text-sm text-[#55595E]">{s.sub}</span>
                    </li>
                ))}
            </ul>
        );
    }
    return (
        <div className="flex flex-col gap-2">
            <div className={`${box} border-dashed border-[#0061AF]`}>
                <p className="text-sm font-medium text-[#0061AF]">Release 1</p>
                <p className="mt-1 text-[#2E3033]">The request, both approvals and the SAP purchase order</p>
            </div>
            <div className={`${box} border-dashed`}>
                <p className="text-sm text-[#55595E]">Later releases</p>
                <p className="mt-1 text-[#2E3033]">Supplier portal, invoice matching</p>
            </div>
        </div>
    );
}

export default function Blueprint() {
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
        <section id="blueprint" className={`w-full scroll-mt-[68px] bg-white ${pad} py-16 sm:py-20`}>
            <div className="flex flex-col gap-10 sm:gap-14">
                <div className="flex max-w-[780px] flex-col gap-3">
                    <Heading accent="Before We Build It">We Draw the Process </Heading>
                    <Lead>
                        We define the problem, the users, the workflow and the interfaces before shaping the scope. Here is
                        the purchase request blueprint, one layer at a time.
                    </Lead>
                </div>

                <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-16">
                    <ol className="flex flex-col lg:col-span-5">
                        {STEPS.map((s, i) => {
                            const on = i === active;
                            return (
                                <li
                                    key={s.title}
                                    ref={(n) => {
                                        refs.current[i] = n;
                                    }}
                                    data-index={i}
                                    className="flex flex-col gap-4 border-t border-[#E2E7EC] py-8 first:border-0 first:pt-0 lg:min-h-[46vh] lg:justify-center lg:border-0 lg:py-0"
                                >
                                    <div className="flex items-baseline gap-4">
                                        <span className={`text-sm tabular-nums transition-colors duration-500 ${on ? "text-[#2D8EC5]" : "text-[#2D8EC5] lg:text-[#A4A9B0]"}`}>
                                            Layer {i + 1}
                                        </span>
                                        <span aria-hidden className={`hidden h-px flex-1 origin-left bg-[#2D8EC5] transition-transform duration-700 lg:block ${on ? "scale-x-100" : "scale-x-0"}`} />
                                    </div>
                                    <h3 className={`text-xl font-medium transition-colors duration-500 sm:text-2xl ${on ? "text-[#2E3033]" : "text-[#2E3033] lg:text-[#8A9099]"}`}>
                                        {s.title}
                                    </h3>
                                    <p className={`max-w-[460px] text-base font-light leading-[1.6] transition-colors duration-500 sm:text-lg ${on ? "text-[#55595E]" : "text-[#55595E] lg:text-[#A4A9B0]"}`}>
                                        {s.text}
                                    </p>
                                    <div className="lg:hidden">
                                        <PhoneLayer step={i} />
                                    </div>
                                </li>
                            );
                        })}
                    </ol>

                    <div className="hidden rounded-ui-lg bg-[#F3F6F9] p-8 lg:col-span-7 lg:block xl:p-10">
                        <div className="sticky top-[calc(50vh-230px)] rounded-ui-md border border-[#D3DAE2] bg-white p-6 shadow-[0px_10px_28px_rgba(10,58,82,0.10)]">
                            <div className="mb-4 flex items-center justify-between text-sm text-[#55595E]">
                                <span>Example blueprint: purchase requests</span>
                                <span className="tabular-nums">Layer {active + 1} of {STEPS.length}</span>
                            </div>
                            <Diagram step={active} />
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
