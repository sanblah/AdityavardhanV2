import Image from "next/image";
import Link from "next/link";
import { VideoBackground } from "../VideoBackground";
import { BlurFade } from "@/components/ui/magicui/BlurFade";
import { ImageReveal, ThreadDivider, IdentityStatement } from "./EditorialMotion";

export function PracticeIntroduction() {
    return (
        <div className="relative flex min-h-[65svh] items-end overflow-hidden rounded-t-[50%_1.5rem] md:min-h-[85svh] md:rounded-t-[50%_2.5rem]">
            <Image src="/images/parallax/parallax-1.jpg" alt="A relaxed conversation at the Adityavardhan atelier" fill sizes="100vw" className="object-cover object-[center_40%]" />
            <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 h-full bg-gradient-to-t from-brand-black/60 to-transparent" />
            <div className="relative w-full bg-[linear-gradient(to_bottom,transparent,rgba(20,16,17,0.72)_12rem,rgba(20,16,17,0.84))]">
                <div className="mx-auto max-w-7xl px-6 pb-14 pt-48 md:px-12 md:pb-20">
                    <p className="text-xs font-medium uppercase tracking-[0.18em] text-white">It all begins with you</p>
                    <h2 className="editorial-heading mt-5 max-w-2xl text-white">You want more than<br className="hidden md:block" /> what is available.</h2>
                </div>
            </div>
        </div>
    );
}

export function Craftsmanship() {
    return (
        <section aria-labelledby="craft-title" className="bg-brand-black">
            <div className="relative mx-auto grid max-w-7xl gap-6 px-6 py-16 md:grid-cols-2 md:px-12 md:py-24">
                <ThreadDivider /><BlurFade><p className="editorial-label">Bespoke, as we understand it</p></BlurFade>
                <BlurFade delay={0.12}><p className="max-w-lg text-3xl leading-snug tracking-[-0.025em] md:text-4xl">Not an off the rack adjusted fit.</p></BlurFade>
            </div>
            <div className="grid md:grid-cols-2">
                <div className="relative min-h-[65svh] md:min-h-[850px]">
                    <ImageReveal><Image src="/images/process/hand-embroidery.jpg" alt="An artisan’s hands placing gold embroidery on the shoulder of a bespoke blue jacket" fill sizes="(max-width: 767px) 100vw, 50vw" className="object-cover" /></ImageReveal>
                    <p className="absolute bottom-8 left-6 text-[10px] uppercase tracking-[0.25em] text-brand-white md:left-12">Elevated Craftsmanship</p>
                </div>
                <div className="flex flex-col justify-center px-6 py-16 md:px-12 lg:px-20">
                    <BlurFade delay={0}><p className="editorial-label">The making is personal</p></BlurFade>
                    <BlurFade delay={0.1}><h2 id="craft-title" className="mt-6 text-3xl leading-tight tracking-[-0.025em] md:text-4xl lg:text-5xl">Every sketch, every placement, every element designed just for you.</h2></BlurFade>
                    <BlurFade delay={0.18}><p className="editorial-body mt-8">When a commission calls for more, the same discipline flows into every thread, bead, stone, colour and placement. There is no ready embroidery design. The artwork is drawn for the garment, multiple sketches, individually sourced elements, prototyping ideal placement and palette, considering fabric, silhouette, fall before a single element reaches the embroiderer, impossible to find on any rack.</p></BlurFade>
                    <BlurFade delay={0.22}><p className="mt-6 text-lg text-brand-white/90">A true labour of love, just for you.</p></BlurFade>
                    <div className="relative mt-8 aspect-[16/9] max-w-sm overflow-hidden">
                        <ImageReveal delay={0.2} drift={false}><Image src="/images/process/shoulder-detail.jpg" alt="The finished gold embroidery and individual embellishments on the jacket’s shoulder" fill sizes="(max-width: 767px) 100vw, 384px" className="object-cover object-[center_25%]" /></ImageReveal>
                    </div>
                    <p className="mt-10 max-w-sm border-t border-brand-gold/30 pt-6 text-sm leading-7 text-brand-gold">Bespoke in method. Couture in expression. Personal in every decision.</p>
                </div>
            </div>
            <IdentityStatement />
        </section>
    );
}

export function Atelier() {
    return (
        <section id="atelier" aria-labelledby="atelier-title" className="scroll-mt-20 bg-brand-black">
            <div className="relative min-h-[70svh] md:min-h-[90svh]">
                <ImageReveal><Image src="/images/store/store-1.jpg" alt="Cream embroidered garments displayed beneath the Adityavardhan name inside the Kala Ghoda atelier" fill sizes="100vw" className="object-cover object-[center_45%]" /></ImageReveal>
                <div className="absolute inset-0 bg-gradient-to-t from-brand-black/65 via-transparent to-transparent" />
                <BlurFade className="absolute bottom-10 left-6 md:bottom-14 md:left-12"><h2 id="atelier-title" className="text-sm uppercase tracking-[0.3em] text-brand-white">The Atelier · Kala Ghoda</h2></BlurFade>
            </div>
            <div className="mx-auto grid max-w-7xl items-center gap-8 px-6 py-16 md:grid-cols-[1.2fr_1fr] md:gap-16 md:px-12 md:py-24">
                <div className="relative aspect-[4/3] overflow-hidden">
                    <VideoBackground id="atelier-film" src="/videos/atelier-cuff.mp4" poster="/images/store/atelier-cuff.jpg" />
                </div>
                <BlurFade>
                    <h3 className="max-w-lg text-3xl leading-tight tracking-[-0.035em] md:text-5xl">
                        The work is exacting. <span className="block text-brand-gold">Your experience of it should feel like coming home.</span>
                    </h3>
                    <p className="editorial-body mt-6 max-w-md">We host you, and as you settle in we listen closely, and shape the vision of your single garment, or entire wardrobe with equal intent.</p>
                </BlurFade>
            </div>
            <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 py-12 md:grid-cols-2 md:px-12 md:py-20">
                <div className="relative aspect-[4/5] max-h-[650px]">
                    <ImageReveal><Image src="/images/store/store-3.jpg" alt="An arched doorway and seating inside the atelier" fill sizes="(max-width: 767px) 100vw, 50vw" className="object-cover" /></ImageReveal>
                </div>
                <BlurFade delay={0.15} className="md:pl-8">
                    <p className="editorial-label">An enduring pattern</p>
                    <h3 className="editorial-heading mt-6">Your pattern remains in our archive, growing with you.</h3>
                    <p className="editorial-body mt-8 max-w-md">Each time you return, it is revisited and refined. The relationship does not begin again. It deepens.</p>
                </BlurFade>
            </div>
            <div className="mx-auto max-w-7xl px-6 py-20 md:px-12 md:py-28">
                <h3 className="editorial-label">In their words</h3>
                <div className="mt-10 grid gap-12 md:grid-cols-2 md:gap-20">
                    <BlurFade><figure className="border-t border-brand-gold/30 pt-8">
                        <blockquote className="text-xl leading-relaxed text-brand-white/85 md:text-2xl">“The designer personally caters to all his clients. The entire staff was very patient and attentive, making me feel extremely comfortable.”</blockquote>
                        <figcaption className="mt-7 text-xs uppercase leading-6 tracking-[0.12em] text-brand-gold">Viraj Belgaonkar · Google Review</figcaption>
                    </figure></BlurFade>
                    <BlurFade delay={0.15}><figure className="border-t border-brand-gold/30 pt-8">
                        <blockquote className="text-xl leading-relaxed text-brand-white/85 md:text-2xl">“I knew you would absolutely nail it, but you ended up over delivering and how. Thanks for being a part of my big day.”</blockquote>
                        <figcaption className="mt-7 text-xs uppercase leading-6 tracking-[0.12em] text-brand-gold">Rohan Kurup · Wedding Client</figcaption>
                    </figure></BlurFade>
                </div>
            </div>
        </section>
    );
}

export function CommissionInvitation() {
    return (
        <section id="commission" aria-labelledby="commission-title" className="grid scroll-mt-20 bg-[#302a29] md:min-h-[90svh] md:grid-cols-2">
            <div className="relative min-h-[65svh] md:min-h-[90svh]">
                <ImageReveal><Image src="/images/edited/edited-3.jpg" alt="A rust-coloured bespoke suit at the Adityavardhan atelier" fill sizes="(max-width: 767px) 100vw, 50vw" className="object-cover object-top" /></ImageReveal>
            </div>
            <BlurFade className="flex flex-col justify-center px-6 py-20 md:px-12 lg:px-20">
                <p className="editorial-label">Begin a Commission</p>
                <h2 id="commission-title" className="editorial-heading mt-6">Tell us what you are dressing for.</h2>
                <p className="editorial-body mt-8 max-w-md">Bring us a precise idea, or simply the feeling that what you have found is not quite you. Either is enough to have a conversation.</p>
                <Link href="/appointment" className="editorial-link mt-9 self-start">Request an Appointment <span aria-hidden="true">↗</span></Link>
                <p className="mt-8 text-xs text-brand-white/55">By appointment in Kala Ghoda, Mumbai</p>
            </BlurFade>
        </section>
    );
}
