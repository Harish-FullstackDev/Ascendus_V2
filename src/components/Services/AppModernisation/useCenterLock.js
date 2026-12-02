"use client";

import { useEffect, useRef, useState } from "react";

// Holds the page still while a section walks through its own steps, without
// adding any height to the page.
//
// When a scroll step would carry the section's focus band (`getBand()`
// returns { top, bottom } in viewport px) past the screen centre, the page is
// nudged so the band sits exactly in the middle, then held. Wheel, swipe and
// arrow keys then move an eased inner position from 0 to `range` instead of
// the page. Once that position has really arrived at an end, and the finished
// state has had a short moment on screen, the next scroll step goes back to
// the page. Scrolling up mirrors it. Same approach as the Microsoft roadmap
// (Hub/Fresh RoadmapTimeline).
//
// While holding, <html data-scroll-lock> tells the navbar to slide away and
// to ignore the page's tiny corrective moves, so the section has the whole
// screen and the navbar never pops open mid-scroll.
//
// Returns the eased position (px, 0 to range) and `jump(pos)` for the tabs.
export function useCenterLock(getBand, range) {
    const [pos, setPos] = useState(0);
    const api = useRef({ jump: () => {} });

    useEffect(() => {
        const root = document.documentElement;
        const HOLD = 300; // ms the end state stays before the page moves on

        // Eased inner position: input moves a target, a frame loop glides to it.
        let target = 0;
        let cur = 0;
        let frame = 0;
        let settledAt = 0;
        const glide = () => {
            const diff = target - cur;
            if (Math.abs(diff) <= 0.5) {
                if (cur !== target) settledAt = performance.now();
                cur = target;
                frame = 0;
                setPos(cur);
                return;
            }
            cur += diff * 0.14;
            setPos(cur);
            frame = requestAnimationFrame(glide);
        };
        const glideTo = (next) => {
            target = Math.min(range, Math.max(0, next));
            if (!frame) frame = requestAnimationFrame(glide);
        };
        api.current.jump = (next) => glideTo(next);

        // Page lock. In a fast flick the browser makes the later wheel/touch
        // events of the gesture non-cancelable, so preventDefault can't stop
        // the page: any drift is put straight back, and a non-cancelable event
        // also turns page scrolling off until release (the gutter stays, so
        // nothing shifts). The lock lets go on release, or after a short pause
        // with no input, so other scrolling is never held.
        let lockY = null;
        let hard = null;
        let idle = 0;
        const unlock = () => {
            lockY = null;
            clearTimeout(idle);
            if (hard) {
                root.style.overflow = hard.overflow;
                root.style.scrollbarGutter = hard.gutter;
                hard = null;
            }
            // Drop the navbar flag a frame later, after any last restore.
            requestAnimationFrame(() => {
                if (lockY === null) root.removeAttribute("data-scroll-lock");
            });
        };
        const lock = () => {
            if (lockY === null) lockY = window.scrollY;
            clearTimeout(idle);
            idle = setTimeout(() => (frame ? (idle = setTimeout(unlock, 200)) : unlock()), 250);
        };
        const hardLock = () => {
            if (hard || lockY === null) return;
            hard = { overflow: root.style.overflow, gutter: root.style.scrollbarGutter };
            if (window.innerWidth - root.clientWidth > 0) root.style.scrollbarGutter = "stable";
            root.style.overflow = "hidden";
        };
        // Free page scroll: the section shows its last step once it is above
        // the centre and its first step while below, so it can be entered
        // from either side (e.g. after a reload or anchor jump further down).
        const syncSide = () => {
            const band = getBand();
            if (!band) return;
            const h = band.bottom - band.top;
            const offset = band.top + h / 2 - window.innerHeight / 2;
            // Only well away from the centre, never mid-walk near it.
            if (Math.abs(offset) < h / 2) return;
            const side = offset < 0 ? range : 0;
            if (cur !== side) {
                cur = target = side;
                setPos(side);
            }
        };
        const onScroll = () => {
            if (lockY !== null) {
                if (Math.abs(window.scrollY - lockY) > 0.5) window.scrollTo({ top: lockY, behavior: "instant" });
            } else if (!frame) syncSide();
        };

        // True when this scroll step belongs to the section.
        const capture = (delta) => {
            const band = getBand();
            if (!band) return false;
            const h = band.bottom - band.top;
            // The navbar slides away while the page is held (see Navbar), so
            // the band is centred in the whole screen. A band taller than the
            // screen keeps its top 16px from the screen top instead.
            const offset = h <= window.innerHeight - 32 ? band.top + h / 2 - window.innerHeight / 2 : band.top - 16; // > 0: band below its resting place
            const down = delta > 0;
            const arrived = down ? cur >= range - 0.5 : cur <= 0.5;
            const more = !arrived || frame !== 0 || performance.now() - settledAt < HOLD;
            if (!more) {
                unlock();
                return false;
            }
            const crossing = lockY !== null || (down ? offset - delta <= 0 && offset > -h / 2 : offset - delta >= 0 && offset < h / 2);
            if (!crossing) return false;
            if (lockY === null) {
                root.setAttribute("data-scroll-lock", "");
                // This step's own travel, cut short exactly at centre. The
                // scroll event also tells the navbar to slide away; when no
                // move is needed, send one so it still does.
                if (Math.abs(offset) > 0.5) window.scrollTo({ top: window.scrollY + offset, behavior: "instant" });
                else window.dispatchEvent(new Event("scroll"));
            }
            lock();
            glideTo(target + delta);
            return true;
        };

        const onWheel = (e) => {
            if (e.ctrlKey) return;
            const delta = e.deltaMode === 1 ? e.deltaY * 32 : e.deltaY;
            if (capture(delta)) {
                if (e.cancelable) e.preventDefault();
                else hardLock();
            }
        };
        let touchY = null;
        const onTouchStart = (e) => {
            touchY = e.touches[0].clientY;
        };
        const onTouchMove = (e) => {
            if (touchY === null) return;
            const y = e.touches[0].clientY;
            const delta = touchY - y;
            touchY = y;
            if (capture(delta)) {
                if (e.cancelable) e.preventDefault();
                else hardLock();
            }
        };
        const onKey = (e) => {
            const step = window.innerHeight * 0.8;
            const keys = { ArrowDown: 60, ArrowUp: -60, PageDown: step, PageUp: -step, " ": e.shiftKey ? -step : step };
            if (!(e.key in keys)) return;
            const tag = document.activeElement?.tagName;
            if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;
            if (capture(keys[e.key])) e.preventDefault();
        };

        syncSide();
        window.addEventListener("wheel", onWheel, { passive: false });
        window.addEventListener("touchstart", onTouchStart, { passive: true });
        window.addEventListener("touchmove", onTouchMove, { passive: false });
        window.addEventListener("keydown", onKey);
        window.addEventListener("scroll", onScroll, { passive: true });
        return () => {
            cancelAnimationFrame(frame);
            unlock();
            root.removeAttribute("data-scroll-lock");
            window.removeEventListener("scroll", onScroll);
            window.removeEventListener("wheel", onWheel);
            window.removeEventListener("touchstart", onTouchStart);
            window.removeEventListener("touchmove", onTouchMove);
            window.removeEventListener("keydown", onKey);
        };
        // getBand reads refs; range is a constant per section.
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [range]);

    return { pos, jump: (next) => api.current.jump(next) };
}
