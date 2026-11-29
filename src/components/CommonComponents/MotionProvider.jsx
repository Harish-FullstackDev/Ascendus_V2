"use client";

import { LazyMotion, domAnimation } from "framer-motion";

// Site-wide animation features for framer-motion's lightweight `m` component.
// Components import `{ m as motion }`, which ships no features of its own;
// this provider supplies the domAnimation set (animate, variants, exit,
// hover/tap/focus and in-view) once for the whole app. The few components that
// need layout animations import the full `motion` instead, which still works
// inside this provider.
export default function MotionProvider({ children }) {
    return <LazyMotion features={domAnimation}>{children}</LazyMotion>;
}
