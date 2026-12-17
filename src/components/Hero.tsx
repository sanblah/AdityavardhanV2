"use client";

import { useRef } from "react";
import { VideoBackground } from "./VideoBackground";
import { gsap, useGSAP } from "@/lib/gsap";

export function Hero() {
    const ref = useRef<HTMLElement>(null);
    useGSAP(() => {
        const media = gsap.matchMedia();
        media.add({ motion: "(prefers-reduced-motion: no-preference)", desktop: "(min-width: 768px) and (pointer: fine)" }, context => {
            if (!context.conditions?.motion) return;
            const desktop = context.conditions.desktop;
            const entrance = gsap.timeline({ defaults: { ease: "power3.out" } });
            entrance.fromTo(".hero-eyebrow", { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.6 }, 0)
                .fromTo(".hero-line", { yPercent: 110 }, { yPercent: 0, duration: desktop ? 0.85 : 0.6, stagger: 0.12 }, 0.08)
                .fromTo(".hero-support", { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.65, stagger: 0.1 }, 0.45);
        });
        return () => media.revert();
    }, { scope: ref });
    return (
        <section ref={ref} id="top" className="relative isolate flex min-h-[100svh] flex-col justify-center overflow-hidden bg-brand-black">
            <VideoBackground hero id="homepage-film" src="/videos/hero-video-optimized.mp4?v=13s5" poster="/images/hero/hero-video-poster.jpg" />
            <div className="hero-copy relative z-10 mx-auto flex w-full max-w-7xl flex-1 flex-col justify-center px-6 pb-8 pt-36 md:px-12 md:pb-12 md:pt-40">
                <p className="hero-eyebrow editorial-label !text-brand-white/80">True bespoke menswear · Kala Ghoda</p>
                <h1 className="mt-7 max-w-4xl text-[clamp(3.25rem,8.4vw,7.5rem)] font-book leading-[1.05] tracking-[-0.04em] text-brand-white"><span className="block overflow-hidden pb-[0.08em]"><span className="hero-line block">Made once.</span></span><span className="-mt-[0.08em] block overflow-hidden pb-[0.08em]"><span className="hero-line block">For one.</span></span></h1>
                <p className="hero-support mt-7 max-w-md text-base leading-relaxed text-brand-white/85 md:text-xl">Fine bespoke tailoring for every moment of life.</p>
            </div>
        </section>
    );
}
