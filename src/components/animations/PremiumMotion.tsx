"use client";

import {
    motion,
    useMotionValue,
    useSpring,
    useTransform,
    type MotionValue,
} from "framer-motion";
import type { ReactNode, MouseEvent } from "react";

const premiumEase = [0.16, 1, 0.3, 1] as const;

export function MaskReveal({
    children,
    delay = 0,
    className = "",
}: {
    children: ReactNode;
    delay?: number;
    className?: string;
}) {
    return (
        <span className={`inline-block overflow-hidden align-bottom ${className}`}>
            <motion.span
                className="inline-block will-change-transform"
                initial={{
                    y: "115%",
                    rotate: 3,
                    filter: "blur(10px)",
                }}
                whileInView={{
                    y: "0%",
                    rotate: 0,
                    filter: "blur(0px)",
                }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{
                    duration: 1.05,
                    delay,
                    ease: premiumEase,
                }}
            >
                {children}
            </motion.span>
        </span>
    );
}

export function LineReveal({
    children,
    delay = 0,
    className = "",
}: {
    children: ReactNode;
    delay?: number;
    className?: string;
}) {
    return (
        <motion.div
            className={className}
            initial={{
                y: 36,
                opacity: 0,
                filter: "blur(12px)",
            }}
            whileInView={{
                y: 0,
                opacity: 1,
                filter: "blur(0px)",
            }}
            viewport={{ once: true, margin: "-90px" }}
            transition={{
                duration: 0.95,
                delay,
                ease: premiumEase,
            }}
        >
            {children}
        </motion.div>
    );
}

export function PremiumSectionLine({
    className = "",
}: {
    className?: string;
}) {
    return (
        <motion.div
            className={`relative h-px w-full origin-left overflow-hidden bg-black/10 ${className}`}
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{
                duration: 1.2,
                ease: premiumEase,
            }}
        >
            <motion.span
                className="absolute left-0 top-0 h-px w-[180px] bg-[#ff412f]"
                initial={{ x: "-110%" }}
                whileInView={{ x: "780%" }}
                viewport={{ once: true }}
                transition={{
                    duration: 1.4,
                    delay: 0.1,
                    ease: premiumEase,
                }}
            />
        </motion.div>
    );
}

export function CinematicCard({
    children,
    delay = 0,
    className = "",
}: {
    children: ReactNode;
    delay?: number;
    className?: string;
}) {
    return (
        <motion.div
            className={className}
            initial={{
                y: 90,
                rotateX: 10,
                scale: 0.96,
                opacity: 0,
                clipPath: "inset(16% 0% 16% 0% round 28px)",
                filter: "blur(14px)",
            }}
            whileInView={{
                y: 0,
                rotateX: 0,
                scale: 1,
                opacity: 1,
                clipPath: "inset(0% 0% 0% 0% round 28px)",
                filter: "blur(0px)",
            }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{
                duration: 1.15,
                delay,
                ease: premiumEase,
            }}
            style={{
                transformPerspective: 1000,
                transformStyle: "preserve-3d",
            }}
        >
            {children}
        </motion.div>
    );
}

export function SoftReveal({
    children,
    delay = 0,
    className = "",
}: {
    children: ReactNode;
    delay?: number;
    className?: string;
}) {
    return (
        <motion.div
            className={className}
            initial={{
                opacity: 0,
                y: 28,
                filter: "blur(10px)",
            }}
            whileInView={{
                opacity: 1,
                y: 0,
                filter: "blur(0px)",
            }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{
                duration: 0.9,
                delay,
                ease: premiumEase,
            }}
        >
            {children}
        </motion.div>
    );
}

export function ImagePillReveal({
    children,
    delay = 0,
    className = "",
}: {
    children: ReactNode;
    delay?: number;
    className?: string;
}) {
    return (
        <motion.span
            className={`inline-flex origin-left overflow-hidden ${className}`}
            initial={{
                scaleX: 0,
                opacity: 0,
            }}
            whileInView={{
                scaleX: 1,
                opacity: 1,
            }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{
                duration: 0.9,
                delay,
                ease: premiumEase,
            }}
        >
            <motion.span
                className="flex h-full w-full"
                initial={{ scale: 1.25 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true }}
                transition={{
                    duration: 1.2,
                    delay,
                    ease: premiumEase,
                }}
            >
                {children}
            </motion.span>
        </motion.span>
    );
}

export function CursorGlowCard({
    children,
    className = "",
}: {
    children: ReactNode;
    className?: string;
}) {
    const x = useMotionValue(50);
    const y = useMotionValue(50);

    const handleMove = (event: MouseEvent<HTMLDivElement>) => {
        const rect = event.currentTarget.getBoundingClientRect();

        x.set(((event.clientX - rect.left) / rect.width) * 100);
        y.set(((event.clientY - rect.top) / rect.height) * 100);
    };

    return (
        <div
            onMouseMove={handleMove}
            className={`group relative overflow-hidden ${className}`}
        >
            <motion.div
                className="pointer-events-none absolute inset-0 z-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                style={{
                    background: useTransform(
                        [x, y],
                        ([latestX, latestY]) =>
                            `radial-gradient(circle at ${latestX}% ${latestY}%, rgba(255,65,47,0.20), transparent 34%)`
                    ),
                }}
            />

            <div className="relative z-10">{children}</div>
        </div>
    );
}

export function MagneticTiltCard({
    children,
    className = "",
}: {
    children: ReactNode;
    className?: string;
}) {
    const rawX = useMotionValue(0);
    const rawY = useMotionValue(0);

    const x = useSpring(rawX, {
        stiffness: 180,
        damping: 22,
        mass: 0.5,
    });

    const y = useSpring(rawY, {
        stiffness: 180,
        damping: 22,
        mass: 0.5,
    });

    const rotateX = useTransform(y, [-0.5, 0.5], [7, -7]);
    const rotateY = useTransform(x, [-0.5, 0.5], [-7, 7]);

    const handleMove = (event: MouseEvent<HTMLDivElement>) => {
        const rect = event.currentTarget.getBoundingClientRect();

        rawX.set((event.clientX - rect.left) / rect.width - 0.5);
        rawY.set((event.clientY - rect.top) / rect.height - 0.5);
    };

    const handleLeave = () => {
        rawX.set(0);
        rawY.set(0);
    };

    return (
        <motion.div
            onMouseMove={handleMove}
            onMouseLeave={handleLeave}
            style={{
                rotateX,
                rotateY,
                transformPerspective: 1000,
                transformStyle: "preserve-3d",
            }}
            className={className}
        >
            {children}
        </motion.div>
    );
}

export function FloatingLayer({
    children,
    className = "",
    y = 14,
    rotate = 3,
    duration = 6,
}: {
    children: ReactNode;
    className?: string;
    y?: number;
    rotate?: number;
    duration?: number;
}) {
    return (
        <motion.div
            className={className}
            animate={{
                y: [0, -y, 0],
                rotate: [0, rotate, 0],
            }}
            transition={{
                duration,
                repeat: Infinity,
                ease: "easeInOut",
            }}
        >
            {children}
        </motion.div>
    );
}

export function MagneticButton({
    children,
    className = "",
}: {
    children: ReactNode;
    className?: string;
}) {
    const rawX = useMotionValue(0);
    const rawY = useMotionValue(0);

    const x = useSpring(rawX, {
        stiffness: 180,
        damping: 18,
        mass: 0.4,
    });

    const y = useSpring(rawY, {
        stiffness: 180,
        damping: 18,
        mass: 0.4,
    });

    const handleMove = (event: MouseEvent<HTMLDivElement>) => {
        const rect = event.currentTarget.getBoundingClientRect();

        rawX.set((event.clientX - rect.left - rect.width / 2) * 0.18);
        rawY.set((event.clientY - rect.top - rect.height / 2) * 0.18);
    };

    const handleLeave = () => {
        rawX.set(0);
        rawY.set(0);
    };

    return (
        <motion.div
            style={{ x, y }}
            onMouseMove={handleMove}
            onMouseLeave={handleLeave}
            className={className}
        >
            {children}
        </motion.div>
    );
}