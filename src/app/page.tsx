import type { Metadata } from "next";
import { Hero } from "@/components/Hero";
import { ProcessTimeline } from "@/components/bespoke/ProcessTimeline";
import { PracticeIntroduction, Craftsmanship, Atelier, CommissionInvitation } from "@/components/home/EditorialSections";
import { homepageProcess } from "@/components/home/homepage-content";

export const metadata: Metadata = {
    title: "Adityavardhan | True Bespoke Menswear Atelier, Mumbai",
    description: "True bespoke suits, contemporary menswear, sherwanis, bandhgalas and one-of-one ceremonial commissions, designed at the Adityavardhan atelier in Kala Ghoda, Mumbai.",
};

export default function Home() {
    return (
        <main id="main-content" className="homepage relative">
            <div id="practice" className="relative isolate">
                <div className="sticky top-0 motion-reduce:static"><Hero /></div>
                <PracticeIntroduction />
            </div>
            <section aria-label="The Practice" className="scroll-mt-20">
                <ProcessTimeline steps={homepageProcess} eyebrow="Then we begin to draw" />
            </section>
            <Craftsmanship />
            <Atelier />
            <CommissionInvitation />
        </main>
    );
}
