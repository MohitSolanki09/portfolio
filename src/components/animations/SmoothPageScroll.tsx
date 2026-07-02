// src/components/animations/SmoothPageScroll.tsx

"use client";

import { useEffect } from "react";
import gsap from "gsap";
import Lenis from "lenis";

export default function SmoothPageScroll() {
    useEffect(() => {
        const lenis = new Lenis({
            duration: 1.25,
            easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
            smoothWheel: true,
            wheelMultiplier: 1,
            touchMultiplier: 1.3,
            infinite: false,
        });

        function update(time: number) {
            lenis.raf(time * 1000);
        }

        gsap.ticker.add(update);
        gsap.ticker.lagSmoothing(0);

        const handleAnchorClick = (event: MouseEvent) => {
            const target = event.target as HTMLElement;
            const link = target.closest("a");

            if (!link) return;

            const href = link.getAttribute("href");

            if (!href || !href.startsWith("#")) return;

            const section = document.querySelector(href);

            if (!section) return;

            event.preventDefault();

            lenis.scrollTo(section as HTMLElement, {
                offset: 0,
                duration: 1.4,
            });
        };

        document.addEventListener("click", handleAnchorClick);

        return () => {
            document.removeEventListener("click", handleAnchorClick);
            gsap.ticker.remove(update);
            lenis.destroy();
        };
    }, []);

    return null;
}