"use client";

import { useRef, type ReactNode } from "react";
import { gsap, useGSAP } from "@/lib/gsap";

// Image framing stays in server-rendered markup; movement is an enhancement.
export function ImageReveal({ children, delay = 0, drift = true }: { children: ReactNode; delay?: number; drift?: boolean }) {
    const frame = useRef<HTMLDivElement>(null);
    const image = useRef<HTMLDivElement>(null);
    useGSAP(() => {
        const media = gsap.matchMedia();
        media.add({ motion: "(prefers-reduced-motion: no-preference)", desktop: "(min-width: 768px) and (pointer: fine)" }, context => {
            if (!context.conditions?.motion || !frame.current || !image.current) return;
            const desktop = context.conditions.desktop;
            gsap.fromTo(frame.current, { clipPath: "inset(8% 0 0 0)", opacity: 0 }, {
                clipPath: "inset(0% 0 0 0)", opacity: 1, duration: desktop ? 0.95 : 0.6,
                delay: desktop ? delay : 0, ease: "power3.out",
                scrollTrigger: { trigger: frame.current, start: "top 92%", once: true },
            });
            if (desktop && drift) {
                gsap.fromTo(image.current, { yPercent: -2, scale: 1.07 }, {
                    yPercent: 2, scale: 1.045, ease: "none",
                    scrollTrigger: { trigger: frame.current, start: "top bottom", end: "bottom top", scrub: 0.7 },
                });
            } else {
                gsap.fromTo(image.current, { scale: 1.025 }, { scale: 1, duration: 0.8, ease: "power2.out",
                    scrollTrigger: { trigger: frame.current, start: "top 92%", once: true },
                });
            }
        });
        return () => media.revert();
    }, { scope: frame, dependencies: [delay, drift], revertOnUpdate: true });
    return <div ref={frame} className="absolute inset-0 overflow-hidden"><div ref={image} className="absolute inset-0">{children}</div></div>;
}

export function ThreadDivider() {
    const ref = useRef<SVGSVGElement>(null);
    useGSAP(() => {
        const media = gsap.matchMedia();
        media.add("(prefers-reduced-motion: no-preference)", () => {
            gsap.fromTo(".thread-stroke", { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 1.1, stagger: 0.06, ease: "power2.inOut",
                scrollTrigger: { trigger: ref.current, start: "top 88%", once: true },
            });
        });
        return () => media.revert();
    }, { scope: ref });
    return <svg ref={ref} aria-hidden="true" className="pointer-events-none absolute left-0 top-0 h-3 w-full text-brand-gold/60" viewBox="0 0 1200 12" preserveAspectRatio="none" fill="none">
        <path className="thread-stroke" d="M0 6 H1200" stroke="currentColor" pathLength="1" strokeDasharray="1" />
        {[20, 40, 60, 1140, 1160, 1180].map(x => <path key={x} className="thread-stroke" d={`M${x} 2 V10`} stroke="currentColor" pathLength="1" strokeDasharray="1" />)}
    </svg>;
}

export function IdentityStatement() {
    const ref = useRef<HTMLDivElement>(null);
    useGSAP(() => {
        const media = gsap.matchMedia();
        media.add("(prefers-reduced-motion: no-preference)", () => {
            gsap.fromTo(".identity-answer", { opacity: 0.35, y: 20 }, { opacity: 1, y: 0, ease: "none",
                scrollTrigger: { trigger: ref.current, start: "top 80%", end: "center 60%", scrub: 0.5 },
            });
        });
        return () => media.revert();
    }, { scope: ref });
    return <div ref={ref} className="mx-auto max-w-5xl px-6 py-24 text-center md:py-36">
        <p className="text-xl leading-relaxed text-brand-white/50 md:text-3xl">What emerges is not our version of you.</p>
        <p className="identity-answer mt-4 text-3xl leading-tight tracking-[-0.03em] text-brand-white md:text-6xl">It is you, more fully expressed.</p>
    </div>;
}
