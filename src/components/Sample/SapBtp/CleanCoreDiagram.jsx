"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

// "Today" versus "With SAP BTP": the same landscape drawn twice. Today every
// system is wired straight into the core and custom code sits inside it; with
// BTP the links run through one platform layer and the custom code moves out
// into extensions beside the core. The visitor switches between the two.
//
// Two geometries: a wide one (six systems in a row) and a tall one for phones
// (systems in two columns feeding side buses), so the drawing stays legible at
// 390px instead of scrolling sideways.

const LABELS = ["Banking", "Tax & e-invoicing", "Logistics", "CRM", "HR & payroll", "Supplier portal"];
const MODULES = ["Integration", "Extensions", "Workflow", "Apps"];
const STANDARD = ["Finance", "Procurement", "Supply chain"];

function wideLayout() {
    const sys = { w: 150, h: 52 };
    const systems = LABELS.map((label, i) => ({ label, x: [40, 230, 420, 640, 830, 1020][i], y: 24 }));
    const core = { x: 450, y: 352, w: 300, h: 140 };
    const btp = { x: 96, y: 196, w: 1008, h: 92 };
    const mw = (btp.w - 32) / 4;
    const modules = MODULES.map((label, i) => ({ label, x: btp.x + 20 + i * mw, y: btp.y + 38, w: mw - 8, h: 42, tx: 12, ty: 26 }));
    const cx = (s) => s.x + sys.w / 2;
    const bottom = sys.h + 24;
    return {
        viewBox: "0 0 1200 520",
        size: { label: 15, module: 15, core: 18, coreSub: 14, chip: 12, block: 11 },
        sys,
        systems,
        core,
        btp,
        modules,
        tangled: [
            ...systems.map((s, i) => {
                const tx = core.x + 40 + i * 44;
                return `M${cx(s)} ${bottom} C ${cx(s)} ${210 + (i % 3) * 30}, ${tx} ${250 - (i % 2) * 40}, ${tx} ${core.y}`;
            }),
            `M${cx(systems[0])} ${bottom} C 160 170, 460 150, ${cx(systems[2])} ${bottom}`,
            `M${cx(systems[1])} ${bottom} C 380 190, 820 120, ${cx(systems[4])} ${bottom}`,
            `M${cx(systems[3])} ${bottom} C 760 200, 1010 180, ${cx(systems[5])} ${bottom}`,
        ],
        ordered: systems.map((s) => `M${cx(s)} ${bottom} V ${btp.y}`),
        trunk: `M${core.x + core.w / 2} ${btp.y + btp.h} V ${core.y}`,
        blocks: [0, 1, 2].map((i) => ({
            today: { x: core.x + 30 + i * 84, y: core.y + 82, w: 72 },
            btp: { x: modules[1].x + 96 + i * 42, y: modules[1].y + 10, w: 36 },
        })),
        chips: STANDARD.map((label, i) => ({ label, x: core.x + 24 + i * 88, y: core.y + 82, w: 80 })),
    };
}

function tallLayout() {
    const sys = { w: 150, h: 42 };
    const systems = LABELS.map((label, i) => ({ label, x: i % 2 === 0 ? 24 : 186, y: 16 + Math.floor(i / 2) * 54 }));
    const core = { x: 60, y: 410, w: 240, h: 150 };
    const btp = { x: 8, y: 200, w: 344, h: 160 };
    const modules = MODULES.map((label, i) => ({ label, x: btp.x + 12 + (i % 2) * 166, y: btp.y + 38 + Math.floor(i / 2) * 58, w: 154, h: 50, tx: 10, ty: 20 }));
    const midY = (s) => s.y + sys.h / 2;
    return {
        viewBox: "0 0 360 590",
        size: { label: 13, module: 13, core: 17, coreSub: 12, chip: 11, block: 10 },
        sys,
        systems,
        core,
        btp,
        modules,
        tangled: [
            ...systems.map((s, i) => {
                const x = s.x + sys.w / 2;
                const tx = core.x + 30 + i * 36;
                return `M${x} ${s.y + sys.h} C ${x + (i % 2 ? -60 : 60)} ${250 + (i % 3) * 20}, ${tx} ${330 - (i % 2) * 30}, ${tx} ${core.y}`;
            }),
            `M${systems[0].x + sys.w} ${midY(systems[0])} C 175 120, 175 150, ${systems[3].x} ${midY(systems[3])}`,
            `M${systems[2].x + sys.w} ${midY(systems[2])} C 180 40, 180 160, ${systems[5].x} ${midY(systems[5])}`,
        ],
        ordered: systems.map((s, i) =>
            i % 2 === 0 ? `M${s.x} ${midY(s)} H 14 V ${btp.y}` : `M${s.x + sys.w} ${midY(s)} H 346 V ${btp.y}`
        ),
        trunk: `M${core.x + core.w / 2} ${btp.y + btp.h} V ${core.y}`,
        blocks: [0, 1, 2].map((i) => ({
            today: { x: core.x + 16 + i * 72, y: core.y + 84, w: 64 },
            btp: { x: modules[1].x + 10 + i * 42, y: modules[1].y + 26, w: 36 },
        })),
        chips: STANDARD.map((label, i) => ({ label, x: core.x + 12 + i * 74, y: core.y + 84, w: 68 })),
    };
}

const WIDE = wideLayout();
const TALL = tallLayout();

const NOTES = {
    today: ["Point-to-point integrations", "Custom code inside the core", "Manual steps between systems"],
    btp: ["One managed integration layer", "Extensions built beside the core", "Workflows that run across systems"],
};

function usePhone() {
    const [phone, setPhone] = useState(false);
    useEffect(() => {
        const query = window.matchMedia("(max-width: 639px)");
        const update = () => setPhone(query.matches);
        update();
        query.addEventListener("change", update);
        return () => query.removeEventListener("change", update);
    }, []);
    return phone;
}

export default function CleanCoreDiagram() {
    const [state, setState] = useState("today");
    const reduce = useReducedMotion();
    const phone = usePhone();
    const L = phone ? TALL : WIDE;
    const withBtp = state === "btp";
    const t = (delay = 0) => ({ duration: reduce ? 0 : 0.7, ease: [0.16, 1, 0.3, 1], delay: reduce ? 0 : delay });

    return (
        <div className="flex flex-col gap-8">
            <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
                <div role="tablist" aria-label="Landscape view" className="inline-flex self-start rounded-ui-sm border border-[#C9CFD6] bg-white p-1">
                    {[
                        { id: "today", label: "Today" },
                        { id: "btp", label: "With SAP BTP" },
                    ].map((tab) => (
                        <button
                            key={tab.id}
                            type="button"
                            role="tab"
                            aria-selected={state === tab.id}
                            onClick={() => setState(tab.id)}
                            className={`h-11 whitespace-nowrap rounded-[6px] px-5 text-base transition-colors duration-300 ${state === tab.id ? "bg-[#00223D] text-white" : "text-[#55595E] hover:text-[#00223D]"
                                }`}
                        >
                            {tab.label}
                        </button>
                    ))}
                </div>

                <ul className="grid grid-cols-1 gap-3 sm:grid-cols-3 sm:gap-8" aria-live="polite">
                    {NOTES[state].map((note) => (
                        <li key={note} className="flex items-start gap-3 text-base text-[#55595E]">
                            <span aria-hidden className={`mt-[9px] size-[7px] shrink-0 rounded-full ${withBtp ? "bg-[#2D8EC5]" : "bg-[#E08A12]"}`} />
                            {note}
                        </li>
                    ))}
                </ul>
            </div>

            <div className="rounded-ui-lg border border-[#E2E7EC] bg-white">
                <svg
                    key={phone ? "tall" : "wide"}
                    viewBox={L.viewBox}
                    className="block h-auto w-full"
                    role="img"
                    aria-label={
                        withBtp
                            ? "Six systems connected to SAP S/4HANA through one SAP BTP layer, with custom code moved into extensions"
                            : "Six systems wired directly into SAP S/4HANA and to each other, with custom code inside the core"
                    }
                >
                    <defs>
                        <pattern id="btp-grid" width="24" height="24" patternUnits="userSpaceOnUse">
                            <path d="M24 0H0V24" fill="none" stroke="rgba(0,34,61,0.05)" />
                        </pattern>
                    </defs>
                    <rect width="100%" height="100%" fill="url(#btp-grid)" />

                    {/* Today's tangle */}
                    {L.tangled.map((d, i) => (
                        <motion.path
                            key={`t${i}`}
                            d={d}
                            fill="none"
                            stroke="#E08A12"
                            strokeWidth="1.5"
                            strokeOpacity="0.85"
                            initial={false}
                            animate={{ pathLength: withBtp ? 0 : 1, opacity: withBtp ? 0 : 1 }}
                            transition={t(withBtp ? 0 : 0.35 + i * 0.03)}
                        />
                    ))}

                    {/* BTP's ordered links and trunk, with current running along them */}
                    {[...L.ordered, L.trunk].map((d, i) => (
                        <g key={`o${i}`}>
                            <motion.path
                                d={d}
                                fill="none"
                                stroke="#2D8EC5"
                                strokeWidth={i === L.ordered.length ? 3 : 1.5}
                                initial={false}
                                animate={{ pathLength: withBtp ? 1 : 0, opacity: withBtp ? 1 : 0 }}
                                transition={t(withBtp ? 0.3 + i * 0.04 : 0)}
                            />
                            {withBtp && !reduce && (
                                <path d={d} fill="none" stroke="#0061AF" strokeWidth="2.5" strokeDasharray="6 120" className="btp-current" style={{ animationDelay: `${i * 0.25}s` }} />
                            )}
                        </g>
                    ))}

                    {/* The platform layer */}
                    <motion.g initial={false} animate={{ opacity: withBtp ? 1 : 0, y: withBtp ? 0 : 12 }} transition={t(withBtp ? 0.1 : 0)}>
                        <rect x={L.btp.x} y={L.btp.y} width={L.btp.w} height={L.btp.h} rx="12" fill="#EAF4FB" stroke="#2D8EC5" strokeOpacity="0.7" />
                        <text x={L.btp.x + 20} y={L.btp.y + 26} fill="#0061AF" fontSize={L.size.module} fontWeight="600">SAP BTP</text>
                        {L.modules.map((m) => (
                            <g key={m.label}>
                                <rect x={m.x} y={m.y} width={m.w} height={m.h} rx="8" fill="#ffffff" stroke="#CFE3F1" />
                                <text x={m.x + m.tx} y={m.y + m.ty} fill="#2E3033" fontSize={L.size.module}>{m.label}</text>
                            </g>
                        ))}
                    </motion.g>

                    {/* Systems */}
                    {L.systems.map((s) => (
                        <g key={s.label}>
                            <rect x={s.x} y={s.y} width={L.sys.w} height={L.sys.h} rx="8" fill="#F3F6F9" stroke="#C9CFD6" />
                            <text x={s.x + L.sys.w / 2} y={s.y + L.sys.h / 2 + L.size.label * 0.35} textAnchor="middle" fill="#2E3033" fontSize={L.size.label}>
                                {s.label}
                            </text>
                        </g>
                    ))}

                    {/* The core */}
                    <rect x={L.core.x} y={L.core.y} width={L.core.w} height={L.core.h} rx="12" fill="#00223D" />
                    <text x={L.core.x + 20} y={L.core.y + 36} fill="#ffffff" fontSize={L.size.core} fontWeight="600">SAP S/4HANA</text>
                    <AnimatePresence initial={false}>
                        <motion.text
                            key={state}
                            x={L.core.x + 20}
                            y={L.core.y + 60}
                            fill="rgba(255,255,255,0.72)"
                            fontSize={L.size.coreSub}
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            transition={t(0.4)}
                        >
                            {withBtp ? "Clean core, standard processes" : "Core carrying custom code"}
                        </motion.text>
                    </AnimatePresence>

                    {/* With BTP the core holds standard processes only */}
                    {L.chips.map((chip, i) => (
                        <motion.g key={chip.label} initial={false} animate={{ opacity: withBtp ? 1 : 0 }} transition={t(withBtp ? 0.55 + i * 0.06 : 0)}>
                            <rect x={chip.x} y={chip.y} width={chip.w} height="26" rx="6" fill="rgba(255,255,255,0.1)" stroke="rgba(255,255,255,0.35)" />
                            <text x={chip.x + chip.w / 2} y={chip.y + 17} textAnchor="middle" fontSize={L.size.chip} fill="#ffffff">{chip.label}</text>
                        </motion.g>
                    ))}

                    {/* Custom code: moves out of the core into Extensions */}
                    {L.blocks.map((b, i) => {
                        const at = withBtp ? b.btp : b.today;
                        return (
                            <motion.g key={i} initial={false} animate={{ x: at.x, y: at.y }} transition={t(0.15 + i * 0.06)}>
                                <motion.rect initial={false} animate={{ width: at.w }} transition={t(0.15 + i * 0.06)} height="22" rx="4" fill={withBtp ? "#2D8EC5" : "#F2A93C"} />
                                <text x="7" y="15" fontSize={L.size.block} fill={withBtp ? "#ffffff" : "#00223D"}>{withBtp ? "Ext" : "Custom"}</text>
                            </motion.g>
                        );
                    })}
                </svg>
            </div>
        </div>
    );
}
