"use client";

import { useEffect, useRef } from "react";

interface FilmProps {
    id: string;
    src: string;
    poster: string;
    hero?: boolean;
}

export function VideoBackground({ id, src, poster, hero = false }: FilmProps) {
    const videoRef = useRef<HTMLVideoElement>(null);
    useEffect(() => {
        const video = videoRef.current;
        if (!video) return;
        const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
        let inView = false;
        const syncPlayback = () => {
            if (!reducedMotion.matches && inView && !document.hidden) {
                video.muted = true;
                void video.play().catch(() => {});
            } else video.pause();
        };
        const observer = new IntersectionObserver(([entry]) => {
            inView = entry.isIntersecting;
            syncPlayback();
        }, { threshold: 0.05 });
        observer.observe(video);
        document.addEventListener("visibilitychange", syncPlayback);
        reducedMotion.addEventListener("change", syncPlayback);
        syncPlayback();
        return () => {
            observer.disconnect();
            document.removeEventListener("visibilitychange", syncPlayback);
            reducedMotion.removeEventListener("change", syncPlayback);
            video.pause();
        };
    }, []);

    return (
        <div className="absolute inset-0">
            <video ref={videoRef} id={id} src={src}
                poster={poster} muted playsInline loop preload={hero ? "metadata" : "none"}
                aria-hidden="true" tabIndex={-1}
                className="h-full w-full object-cover" />
            {hero && <div className="pointer-events-none absolute inset-0 bg-brand-black/35" />}

        </div>
    );
}
