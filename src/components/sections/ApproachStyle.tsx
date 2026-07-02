"use client";

import { motion } from "framer-motion";
import { Playfair_Display } from "next/font/google";

const playfair = Playfair_Display({
    subsets: ["latin"],
    weight: ["700", "800", "900"],
    style: ["italic"],
});

const premiumEase = [0.16, 1, 0.3, 1] as const;

const approachCards = [
    {
        number: "01",
        title: "Clean UI First",
        description:
            "I focus on simple, modern and user-friendly interfaces that feel premium and easy to use.",
        tag: "Design",
    },
    {
        number: "02",
        title: "Responsive by Default",
        description:
            "Every layout is built carefully for desktop, tablet and mobile screens with proper spacing.",
        tag: "Responsive",
    },
    {
        number: "03",
        title: "Performance & SEO",
        description:
            "I write clean frontend code with fast loading, optimized images and SEO-friendly structure.",
        tag: "Frontend",
    },
];

export default function ApproachStyle() {
    return (
        <section
            id="about"
            className="relative overflow-hidden bg-[#e9e9e9] px-4 py-16 text-[#171717] sm:px-6 sm:py-20 lg:px-10 lg:py-24"
        >
            <div className="mx-auto w-full max-w-[1440px] pt-7 sm:pt-9">
                {/* Premium Section Line */}
                <motion.div
                    initial={{ scaleX: 0 }}
                    whileInView={{ scaleX: 1 }}
                    viewport={{ once: true, margin: "-80px" }}
                    transition={{ duration: 1.15, ease: premiumEase }}
                    className="relative mb-7 h-px w-full origin-left overflow-hidden bg-black/10 sm:mb-9"
                >
                    <motion.span
                        initial={{ x: "-120%" }}
                        whileInView={{ x: "780%" }}
                        viewport={{ once: true }}
                        transition={{
                            duration: 1.35,
                            delay: 0.15,
                            ease: premiumEase,
                        }}
                        className="absolute left-0 top-0 h-px w-[180px] bg-[#ff412f]"
                    />
                </motion.div>

                {/* Top Meta Row */}
                <motion.div
                    initial={{ opacity: 0, y: 24, filter: "blur(10px)" }}
                    whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                    viewport={{ once: true, margin: "-80px" }}
                    transition={{ duration: 0.85, ease: premiumEase }}
                    className="grid grid-cols-[1fr_auto_1fr] items-center gap-3 sm:gap-4"
                >
                    <div className="flex items-center gap-2.5 sm:gap-3">
                        <motion.span
                            initial={{ scale: 0, rotate: -45 }}
                            whileInView={{ scale: 1, rotate: 0 }}
                            viewport={{ once: true }}
                            transition={{
                                duration: 0.65,
                                delay: 0.15,
                                ease: premiumEase,
                            }}
                            className="h-3 w-3 rounded-[4px] bg-[#ff412f] sm:h-3.5 sm:w-3.5"
                        />

                        <p className="text-[13px] font-semibold tracking-[-0.03em] text-[#222] sm:text-[18px]">
                            Approach Style
                        </p>
                    </div>

                    <p className="text-center text-[12px] font-semibold tracking-[-0.03em] text-[#2b2b2b] sm:text-[18px]">
                        (MS — 02)
                    </p>

                    <p className="text-right text-[12px] font-semibold tracking-[-0.03em] text-[#2b2b2b] sm:text-[18px]">
                        ©2026
                    </p>
                </motion.div>

                {/* Big Title */}
                <div className="pointer-events-none relative mt-10 h-[145px] overflow-visible sm:mt-14 sm:h-[165px] md:h-[180px] lg:mt-16 lg:h-[210px]">
                    <h2 className="absolute left-1/2 top-0 w-full -translate-x-1/2 select-none text-center leading-[0.88] tracking-[-0.09em] text-[#111]/70 lg:leading-[0.85]">
                        <span className="inline-block overflow-hidden pb-3 align-bottom">
                            <motion.span
                                initial={{
                                    y: "108%",
                                    rotate: 4,
                                    filter: "blur(16px)",
                                }}
                                whileInView={{
                                    y: "0%",
                                    rotate: 0,
                                    filter: "blur(0px)",
                                }}
                                viewport={{ once: true, margin: "-40px" }}
                                transition={{
                                    duration: 1.05,
                                    delay: 0.05,
                                    ease: premiumEase,
                                }}
                                className={`${playfair.className} block text-[clamp(3.4rem,16vw,13rem)] font-black italic sm:inline-block sm:text-[clamp(5rem,14vw,13rem)]`}
                            >
                                My
                            </motion.span>
                        </span>

                        <span className="block overflow-hidden pb-3 align-bottom sm:ml-3 sm:inline-block">
                            <motion.span
                                initial={{
                                    y: "108%",
                                    rotate: -4,
                                    filter: "blur(16px)",
                                }}
                                whileInView={{
                                    y: "0%",
                                    rotate: 0,
                                    filter: "blur(0px)",
                                }}
                                viewport={{ once: true, margin: "-40px" }}
                                transition={{
                                    duration: 1.05,
                                    delay: 0.18,
                                    ease: premiumEase,
                                }}
                                className="block text-[clamp(3.4rem,16vw,13rem)] font-light sm:inline-block sm:text-[clamp(5rem,14vw,13rem)]"
                            >
                                Philosophy
                            </motion.span>
                        </span>
                    </h2>
                </div>

                {/* Cards */}
                <div className="relative z-10 -mt-2 grid gap-5 sm:gap-6 md:grid-cols-3 lg:-mt-12">
                    {approachCards.map((card, index) => (
                        <motion.article
                            key={card.number}
                            initial={{
                                y: 130,
                                opacity: 0,
                                rotate: index === 0 ? -3 : index === 1 ? 0 : 3,
                                clipPath: "inset(22% 0% 22% 0% round 30px)",
                                filter: "blur(18px)",
                            }}
                            whileInView={{
                                y: 0,
                                opacity: 1,
                                rotate: 0,
                                clipPath: "inset(0% 0% 0% 0% round 30px)",
                                filter: "blur(0px)",
                            }}
                            viewport={{ once: true, amount: 0.35 }}
                            transition={{
                                duration: 1.15,
                                delay: index * 0.28,
                                ease: premiumEase,
                            }}
                            className="group relative isolate min-h-[320px] overflow-hidden rounded-[26px] border border-black/10 bg-[#f4f4f4] p-6 shadow-[0_18px_60px_rgba(0,0,0,0.06)] transition duration-500 hover:bg-white hover:shadow-[0_30px_90px_rgba(0,0,0,0.12)] sm:min-h-[340px] sm:rounded-[30px] sm:p-7 md:min-h-[380px] md:p-5 lg:min-h-[395px] lg:p-8 xl:p-9"
                        >
                            {/* Pattern Background */}
                            <div className="pointer-events-none absolute inset-0 z-0 opacity-[0.28] [background-image:repeating-linear-gradient(135deg,rgba(0,0,0,0.08)_0px,rgba(0,0,0,0.08)_1px,transparent_1px,transparent_6px)]" />

                            {/* Animated Orange Glow */}
                            <motion.div
                                animate={{
                                    scale: [1, 1.16, 1],
                                    opacity: [0.7, 1, 0.7],
                                }}
                                transition={{
                                    duration: 4 + index,
                                    repeat: Infinity,
                                    ease: "easeInOut",
                                }}
                                className="pointer-events-none absolute -right-16 -top-16 z-0 h-40 w-40 rounded-full bg-[#ff412f]/15 blur-2xl transition duration-500 group-hover:bg-[#ff412f]/25"
                            />

                            {/* Hover Shine */}
                            <div className="pointer-events-none absolute inset-y-0 left-[-80%] z-[2] w-[45%] rotate-12 bg-gradient-to-r from-transparent via-white/45 to-transparent transition-all duration-1000 group-hover:left-[130%]" />

                            {/* Top */}
                            <div className="relative z-10 flex items-start justify-between gap-4 sm:gap-5">
                                <motion.span
                                    initial={{ opacity: 0, y: 30 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{
                                        duration: 0.8,
                                        delay: index * 0.14 + 0.25,
                                        ease: premiumEase,
                                    }}
                                    className="text-[50px] font-bold leading-none tracking-[-0.08em] text-[#ff412f] sm:text-[62px] lg:text-[68px]"
                                >
                                    {card.number}
                                </motion.span>

                                <motion.span
                                    initial={{ opacity: 0, scale: 0.75 }}
                                    whileInView={{ opacity: 1, scale: 1 }}
                                    viewport={{ once: true }}
                                    transition={{
                                        duration: 0.7,
                                        delay: index * 0.14 + 0.32,
                                        ease: premiumEase,
                                    }}
                                    className="rounded-full bg-white px-3.5 py-2 text-[12px] font-bold text-[#333] shadow-sm ring-1 ring-black/5 sm:px-4 sm:text-[13px] md:px-3 md:text-[12px] lg:px-4 lg:text-[13px]"
                                >
                                    {card.tag}
                                </motion.span>
                            </div>

                            {/* Content */}
                            <motion.div
                                initial={{ opacity: 0, y: 26, filter: "blur(10px)" }}
                                whileInView={{
                                    opacity: 1,
                                    y: 0,
                                    filter: "blur(0px)",
                                }}
                                viewport={{ once: true }}
                                transition={{
                                    duration: 0.85,
                                    delay: index * 0.14 + 0.42,
                                    ease: premiumEase,
                                }}
                                className="relative z-10 mt-14 sm:mt-16 md:mt-14 lg:mt-20"
                            >
                                <h3 className="max-w-[280px] text-[25px] font-semibold leading-[1.05] tracking-[-0.06em] text-[#202020] sm:text-[30px] md:text-[24px] lg:text-[30px]">
                                    {card.title}
                                </h3>

                                <p className="mt-4 max-w-[330px] text-[14px] font-medium leading-[1.7] text-[#747474] sm:mt-5 sm:text-[16px] md:text-[14px] lg:text-[16px]">
                                    {card.description}
                                </p>
                            </motion.div>

                            {/* Bottom */}
                            <div className="absolute bottom-6 left-6 right-6 z-10 flex items-center justify-between sm:bottom-7 sm:left-7 sm:right-7 lg:bottom-8 lg:left-8 lg:right-8">
                                <div className="flex items-center gap-2">
                                    {approachCards.map((_, dotIndex) => (
                                        <motion.span
                                            key={dotIndex}
                                            initial={{ scale: 0, opacity: 0 }}
                                            whileInView={{ scale: 1, opacity: 1 }}
                                            viewport={{ once: true }}
                                            transition={{
                                                duration: 0.45,
                                                delay:
                                                    index * 0.14 + 0.55 + dotIndex * 0.08,
                                                ease: premiumEase,
                                            }}
                                            className={`h-2.5 w-2.5 rounded-full transition duration-300 ${dotIndex <= index
                                                ? "bg-[#ff412f]"
                                                : "bg-black/10"
                                                }`}
                                        />
                                    ))}
                                </div>

                                <span className="grid h-10 w-10 place-items-center rounded-full bg-[#171717] text-[19px] text-white transition duration-500 group-hover:rotate-45 group-hover:bg-[#ff412f] sm:h-11 sm:w-11 sm:text-[20px]">
                                    ↗
                                </span>
                            </div>
                        </motion.article>
                    ))}
                </div>
            </div>
        </section>
    );
}