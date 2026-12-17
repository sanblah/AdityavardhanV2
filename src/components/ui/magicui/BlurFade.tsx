"use client";

// Adapted from Magic UI Blur Fade (MIT). See THIRD_PARTY_NOTICES.md.
// Uses our installed Framer Motion, with progressive enhancement and no blur.
import { useEffect, useLayoutEffect, useRef, type ReactNode } from "react";
import { motion, useAnimationControls, useInView } from "framer-motion";

export function BlurFade({ children, className, delay = 0, duration = 0.75, offset = 24 }: {
    children: ReactNode; className?: string; delay?: number; duration?: number; offset?: number;
}) {
    const ref = useRef<HTMLDivElement>(null);
    const controls = useAnimationControls();
    const inView = useInView(ref, { once: true, margin: "0px 0px -40px 0px" });

    useLayoutEffect(() => {
        const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
        const compact = window.matchMedia("(max-width: 767px), (pointer: coarse)").matches;
        if (!reduced.matches) controls.set({ opacity: 0, y: compact ? offset / 2 : offset });
        const show = () => { if (reduced.matches) { controls.stop(); controls.set({ opacity: 1, y: 0 }); } };
        reduced.addEventListener("change", show);
        return () => { reduced.removeEventListener("change", show); controls.stop(); };
    }, [controls, offset]);

    useEffect(() => {
        if (!inView) return;
        const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        const compact = window.matchMedia("(max-width: 767px), (pointer: coarse)").matches;
        void controls.start({ opacity: 1, y: 0, transition: {
            duration: reduced ? 0 : compact ? duration * 0.7 : duration,
            delay: reduced ? 0 : compact ? delay / 2 : delay,
            ease: [0.22, 1, 0.36, 1],
        } });
    }, [inView, controls, delay, duration, offset]);

    return <motion.div ref={ref} initial={false} animate={controls} className={className}>{children}</motion.div>;
}
