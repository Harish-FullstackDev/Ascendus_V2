"use client";

import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";

// Steps an active index through `count` items every `stepMs` while the block
// is on screen. Pauses while the pointer or keyboard focus is inside the
// block, and never runs for reduced-motion users. Spread `bind` on the block
// that should pause it; `playing` drives any progress indicator.
export default function useAutoCycle(count, stepMs) {
    const [active, setActive] = useState(0);
    const [hovering, setHovering] = useState(false);
    const [focused, setFocused] = useState(false);
    const [visible, setVisible] = useState(false);
    const reduce = useReducedMotion();
    const ref = useRef(null);
    const playing = !reduce && visible && !hovering && !focused && count > 1;

    useEffect(() => {
        const node = ref.current;
        if (!node) return undefined;
        const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { threshold: 0.4 });
        observer.observe(node);
        return () => observer.disconnect();
    }, []);

    useEffect(() => {
        if (!playing) return undefined;
        const timer = setTimeout(() => setActive((current) => (current + 1) % count), stepMs);
        return () => clearTimeout(timer);
    }, [playing, active, count, stepMs]);

    const bind = {
        ref,
        onMouseEnter: () => setHovering(true),
        onMouseLeave: () => setHovering(false),
        onFocus: () => setFocused(true),
        onBlur: (event) => {
            if (!event.currentTarget.contains(event.relatedTarget)) setFocused(false);
        },
    };

    return { active, setActive, playing, bind };
}
