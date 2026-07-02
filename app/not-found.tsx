"use client";

import Link from "next/link";
import { Playfair_Display } from "next/font/google";
import Image from "next/image";
import { motion } from "framer-motion";
import damnSticker from "@/public/images/About/lufi.jpg";

const playfair = Playfair_Display({
    subsets: ["latin"],
    weight: ["700", "800", "900"],
    style: ["italic"],
});

const fadeUp = {
    hidden: {
        opacity: 0,
        y: 34,
    },
    show: {
        opacity: 1,
        y: 0,
    },
};

const simpleTransition = {
    duration: 0.75,
    ease: [0.16, 1, 0.3, 1] as const,
};

export default function NotFound() {
    return (
        // <main className="relative min-h-screen overflow-hidden bg-[#e9e9e9] px-4 py-10 text-[#111] sm:px-6 lg:px-10">
        <main className="relative h-[100svh] overflow-hidden bg-[#e9e9e9] px-4 py-5 text-[#111] sm:px-6 sm:py-6 lg:px-10">
            {/* Background Pattern */}
            <div className="pointer-events-none absolute inset-0 opacity-[0.22] [background-image:repeating-linear-gradient(135deg,rgba(0,0,0,0.08)_0px,rgba(0,0,0,0.08)_1px,transparent_1px,transparent_6px)]" />

            {/* Soft Glows */}
            <motion.div
                animate={{ scale: [1, 1.08, 1], opacity: [0.7, 1, 0.7] }}
                transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                className="pointer-events-none absolute -left-28 top-20 h-80 w-80 rounded-full bg-[#ff412f]/10 blur-[90px]"
            />

            <motion.div
                animate={{ scale: [1, 1.08, 1], opacity: [0.7, 1, 0.7] }}
                transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
                className="pointer-events-none absolute -right-28 bottom-20 h-96 w-96 rounded-full bg-black/5 blur-[100px]"
            />

            {/* Big Background 404 */}
            <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
                className="pointer-events-none absolute left-1/2 top-[10%] w-full -translate-x-1/2 select-none text-center"
            >
                <h1 className="text-[clamp(8rem,32vw,28rem)] font-black leading-none tracking-[-0.12em] text-black/[0.035]">
                    404
                </h1>
            </motion.div>

            {/* <section className="relative z-10 mx-auto flex min-h-[calc(100vh-80px)] w-full max-w-[1440px] items-center justify-center"> */}
            <section className="relative z-10 mx-auto flex h-full w-full max-w-[1440px] items-center justify-center">
                {/* <div className="w-full max-w-[980px] text-center"> */}
                <div className="w-full max-w-[980px] scale-[0.92] text-center sm:scale-100">
                    {/* Badge */}
                    <motion.div
                        variants={fadeUp}
                        initial="hidden"
                        animate="show"
                        transition={{ ...simpleTransition, delay: 0.05 }}
                        className="mx-auto mb-8 flex w-fit items-center gap-3 rounded-full border border-black/10 bg-white/60 px-4 py-2 shadow-sm backdrop-blur-md sm:mb-10"
                    >
                        <span className="h-3 w-3 rounded-[4px] bg-[#ff412f]" />

                        <span className="text-[11px] font-black uppercase tracking-[0.22em] text-black/50 sm:text-[13px]">
                            Page Missing
                        </span>
                    </motion.div>

                    {/* Pixel Style 404 */}
                    <motion.div
                        variants={fadeUp}
                        initial="hidden"
                        animate="show"
                        transition={{ ...simpleTransition, delay: 0.18 }}
                        className="relative mx-auto flex w-fit items-center justify-center"
                    >
                        <div className="relative flex items-center justify-center gap-2 sm:gap-4">
                            <PixelNumber number="4" />

                            <motion.div
                                animate={{ y: [0, -10, 0] }}
                                transition={{
                                    duration: 4,
                                    repeat: Infinity,
                                    ease: "easeInOut",
                                }}
                                className="relative flex h-[120px] w-[150px] items-center justify-center sm:h-[160px] sm:w-[200px] md:h-[190px] md:w-[240px]"
                            >
                                <Image
                                    src={damnSticker}
                                    alt="Funny 404 sticker"
                                    fill
                                    priority
                                    className="object-contain"
                                />
                            </motion.div>

                            <PixelNumber number="4" />
                        </div>

                        <div className="absolute -bottom-5 left-1/2 h-px w-[80%] -translate-x-1/2 bg-black/20" />
                    </motion.div>

                    {/* Text */}
                    <h2 className="mt-12 text-[clamp(3rem,13vw,8rem)] font-light leading-[0.9] tracking-[-0.09em] text-black sm:mt-14 sm:text-[clamp(4rem,8vw,8rem)]">
                        <motion.span
                            variants={fadeUp}
                            initial="hidden"
                            animate="show"
                            transition={{ ...simpleTransition, delay: 0.34 }}
                            className="inline-block"
                        >
                            Page not{" "}
                        </motion.span>

                        <motion.span
                            variants={fadeUp}
                            initial="hidden"
                            animate="show"
                            transition={{ ...simpleTransition, delay: 0.48 }}
                            className={`${playfair.className} inline-block font-black italic text-[#ff412f]`}
                        >
                            found.
                        </motion.span>
                    </h2>

                    <motion.p
                        variants={fadeUp}
                        initial="hidden"
                        animate="show"
                        transition={{ ...simpleTransition, delay: 0.62 }}
                        className="mx-auto mt-6 max-w-[620px] text-[15px] font-medium leading-[1.75] text-[#555] sm:mt-7 sm:text-[18px] sm:leading-[1.7]"
                    >
                        Looks like this page ran away. Go back home and continue exploring
                        my projects, experience and creative frontend work.
                    </motion.p>

                    {/* Buttons */}
                    <motion.div
                        variants={fadeUp}
                        initial="hidden"
                        animate="show"
                        transition={{ ...simpleTransition, delay: 0.76 }}
                        className="mt-9 flex flex-col items-center justify-center gap-3 sm:mt-10 sm:flex-row sm:gap-4"
                    >
                        <Link
                            href="/"
                            className="group inline-flex h-[56px] w-full max-w-[260px] items-center justify-center gap-3 rounded-full bg-black px-7 text-[15px] font-bold text-white shadow-[0_20px_60px_rgba(0,0,0,0.16)] transition duration-500 hover:-translate-y-1 hover:bg-[#ff412f] sm:h-[60px] sm:w-auto sm:max-w-none sm:text-[16px]"
                        >
                            Go to Home
                            <span className="text-[20px] transition duration-500 group-hover:-translate-y-0.5 group-hover:rotate-45">
                                ↗
                            </span>
                        </Link>

                        <Link
                            href="/#projects"
                            className="inline-flex h-[56px] w-full max-w-[260px] items-center justify-center rounded-full border border-black/15 bg-white/60 px-7 text-[15px] font-bold text-black shadow-sm backdrop-blur-md transition duration-500 hover:-translate-y-1 hover:bg-white sm:h-[60px] sm:w-auto sm:max-w-none sm:text-[16px]"
                        >
                            View Projects
                        </Link>
                    </motion.div>
                </div>
            </section>
        </main>
    );
}

function PixelNumber({ number }: { number: "4" }) {
    return (
        <div className="grid grid-cols-4 gap-[4px] sm:gap-[6px]">
            {numberPattern.map((active, index) => (
                <motion.span
                    key={index}
                    initial={{
                        opacity: 0,
                        scale: 0.6,
                    }}
                    animate={{
                        opacity: active ? 1 : 0,
                        scale: active ? 1 : 0.6,
                    }}
                    transition={{
                        duration: 0.35,
                        delay: index * 0.015,
                        ease: [0.16, 1, 0.3, 1],
                    }}
                    className={`h-[14px] w-[14px] sm:h-[22px] sm:w-[22px] md:h-[28px] md:w-[28px] ${active ? "bg-[#ff412f]" : "bg-transparent"
                        }`}
                />
            ))}
        </div>
    );
}

const numberPattern = [
    true,
    false,
    false,
    true,
    true,
    false,
    false,
    true,
    true,
    true,
    true,
    true,
    false,
    false,
    false,
    true,
    false,
    false,
    false,
    true,
];