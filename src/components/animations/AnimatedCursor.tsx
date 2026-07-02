// src/components/animations/AnimatedCursor.tsx

"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

export default function AnimatedCursor() {
    const cursorX = useMotionValue(-100);
    const cursorY = useMotionValue(-100);

    const springX = useSpring(cursorX, {
        stiffness: 420,
        damping: 32,
        mass: 0.4,
    });

    const springY = useSpring(cursorY, {
        stiffness: 420,
        damping: 32,
        mass: 0.4,
    });

    const [variant, setVariant] = useState<"default" | "hover" | "text">(
        "default"
    );

    useEffect(() => {
        const moveCursor = (event: MouseEvent) => {
            cursorX.set(event.clientX);
            cursorY.set(event.clientY);
        };

        const handleMouseOver = (event: MouseEvent) => {
            const target = event.target as HTMLElement;

            if (
                target.closest(
                    "a, button, [role='button'], input, textarea, select, .cursor-hover"
                )
            ) {
                setVariant("hover");
                return;
            }

            if (target.closest("p, h1, h2, h3, h4, h5, h6, span")) {
                setVariant("text");
                return;
            }

            setVariant("default");
        };

        window.addEventListener("mousemove", moveCursor);
        window.addEventListener("mouseover", handleMouseOver);

        return () => {
            window.removeEventListener("mousemove", moveCursor);
            window.removeEventListener("mouseover", handleMouseOver);
        };
    }, [cursorX, cursorY]);

    return (
        <>
            {/* Big Smooth Circle */}
            <motion.div
                className="pointer-events-none fixed left-0 top-0 z-[9999] hidden rounded-full border border-[#ff412f] mix-blend-difference md:block"
                style={{
                    x: springX,
                    y: springY,
                    translateX: "-50%",
                    translateY: "-50%",
                }}
                animate={{
                    width: variant === "hover" ? 58 : variant === "text" ? 22 : 34,
                    height: variant === "hover" ? 58 : variant === "text" ? 42 : 34,
                    borderRadius:
                        variant === "text" ? "999px" : "999px",
                    opacity: variant === "hover" ? 0.9 : 0.75,
                }}
                transition={{
                    duration: 0.22,
                    ease: [0.16, 1, 0.3, 1],
                }}
            />

            {/* Small Center Dot */}
            <motion.div
                className="pointer-events-none fixed left-0 top-0 z-[10000] hidden rounded-full bg-[#ff412f] md:block"
                style={{
                    x: cursorX,
                    y: cursorY,
                    translateX: "-50%",
                    translateY: "-50%",
                }}
                animate={{
                    width: variant === "hover" ? 8 : 7,
                    height: variant === "hover" ? 8 : 7,
                    opacity: variant === "text" ? 0.45 : 1,
                }}
                transition={{
                    duration: 0.18,
                    ease: [0.16, 1, 0.3, 1],
                }}
            />
        </>
    );
}