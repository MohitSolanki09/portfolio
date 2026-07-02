// import { Playfair_Display } from "next/font/google";
// import Link from "next/link";

// const playfair = Playfair_Display({
//     subsets: ["latin"],
//     weight: ["700", "800", "900"],
//     style: ["italic"],
// });

// const EMAIL = "mohitsolanki2509@gmail.com";

// export default function CreativeComingSoon() {
//     return (
//         <section className="relative min-h-screen overflow-hidden bg-[#e9e9e9] px-4 py-16 text-[#111] sm:px-6 sm:py-20 lg:px-10 lg:py-10">
//             {/* Background Pattern */}
//             <div className="pointer-events-none absolute inset-0 opacity-[0.22] [background-image:repeating-linear-gradient(135deg,rgba(0,0,0,0.08)_0px,rgba(0,0,0,0.08)_1px,transparent_1px,transparent_6px)]" />

//             {/* Big Abstract Circles */}
//             <div className="pointer-events-none absolute -right-[170px] -top-[170px] h-[330px] w-[330px] rounded-full bg-[#ff412f]/16 sm:-right-[160px] sm:-top-[190px] sm:h-[520px] sm:w-[520px] lg:-right-[120px] lg:-top-[220px] lg:h-[620px] lg:w-[620px]" />
//             <div className="pointer-events-none absolute -right-[105px] -top-[105px] h-[210px] w-[210px] rounded-full bg-black/12 sm:h-[320px] sm:w-[320px] lg:h-[380px] lg:w-[380px]" />

//             <div className="pointer-events-none absolute right-[-220px] top-[48%] h-[380px] w-[380px] rounded-full bg-[#ff412f]/14 sm:right-[-180px] sm:h-[560px] sm:w-[560px] lg:h-[650px] lg:w-[650px]" />
//             <div className="pointer-events-none absolute right-[-130px] top-[56%] h-[260px] w-[260px] rounded-full bg-black/10 sm:right-[-80px] sm:h-[430px] sm:w-[430px] lg:h-[520px] lg:w-[520px]" />

//             <div className="pointer-events-none absolute left-[47%] top-[42%] hidden h-[430px] w-[430px] -translate-x-1/2 rounded-full bg-[#ff412f]/12 md:block" />

//             {/* Curved Lines */}
//             <svg
//                 className="pointer-events-none absolute bottom-[-150px] right-[-330px] h-[420px] w-[780px] opacity-30 sm:bottom-[-120px] sm:right-[-80px] sm:h-[520px] sm:w-[980px] sm:opacity-35"
//                 viewBox="0 0 980 520"
//                 fill="none"
//                 aria-hidden="true"
//             >
//                 <path
//                     d="M0 420C210 260 340 260 505 345C680 435 804 280 980 335"
//                     stroke="#ff412f"
//                     strokeWidth="2"
//                 />
//                 <path
//                     d="M160 520C330 260 520 150 780 250C890 292 930 315 980 324"
//                     stroke="#111111"
//                     strokeOpacity="0.35"
//                     strokeWidth="2"
//                 />
//                 <path
//                     d="M300 500C430 350 530 260 690 280C815 295 910 375 980 430"
//                     stroke="#ff412f"
//                     strokeOpacity="0.65"
//                     strokeWidth="2"
//                 />
//             </svg>

//             <div className="relative z-10 mx-auto flex min-h-[calc(100svh-128px)] w-full max-w-[1440px] items-center sm:min-h-[calc(100svh-160px)] lg:min-h-[calc(100vh-80px)]">
//                 <div className="w-full max-w-[780px] pl-0 md:pl-[6vw]">
//                     <h1 className="text-[clamp(3.2rem,14vw,6.5rem)] font-black leading-[0.88] tracking-[-0.085em] text-black/55 sm:text-[clamp(4rem,6vw,6.5rem)]">
//                         Coming Soon!
//                     </h1>

//                     <h2 className="mt-5 max-w-[760px] text-[clamp(2.35rem,10vw,6.5rem)] font-light leading-[1] tracking-[-0.08em] text-black sm:text-[clamp(3rem,5vw,6.5rem)] sm:leading-[0.98] sm:tracking-[-0.085em]">
//                         I&apos;m working on a
//                         <br />
//                         creative page called
//                         <br />

//                         <span
//                             className={`${playfair.className} font-black italic text-[#ff412f]`}
//                         >
//                             Creative Corner.
//                         </span>
//                     </h2>

//                     <p className="mt-8 max-w-[620px] text-[15px] font-medium leading-[1.65] tracking-[-0.03em] text-black/55 sm:mt-12 sm:text-[22px] sm:leading-[1.45] sm:tracking-[-0.04em]">
//                         This space will include UI experiments, motion ideas, hover
//                         effects and creative frontend concepts.
//                     </p>

//                     <p className="mt-5 max-w-[620px] text-[15px] font-medium leading-[1.65] tracking-[-0.03em] text-black/55 sm:text-[20px] sm:leading-[1.45] sm:tracking-[-0.04em]">
//                         For now, you can request my work by email —
//                         <a
//                             href={`mailto:${EMAIL}`}
//                             className="ml-1 inline-block max-w-full overflow-hidden text-ellipsis whitespace-nowrap align-bottom font-black text-black underline decoration-[#ff412f] decoration-2 underline-offset-4 transition hover:text-[#ff412f]"
//                         >
//                             {EMAIL}
//                         </a>
//                     </p>

//                     <div className="mt-8 flex flex-col gap-3 sm:mt-10 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
//                         <Link
//                             href="/#projects"
//                             className="group inline-flex h-[54px] w-full items-center justify-center gap-3 rounded-full bg-black px-7 text-[15px] font-bold text-white shadow-[0_20px_60px_rgba(0,0,0,0.16)] transition hover:-translate-y-1 hover:bg-[#ff412f] sm:h-[58px] sm:w-auto sm:text-[16px]"
//                         >
//                             View Projects
//                             <span className="text-[20px] transition group-hover:rotate-45">
//                                 ↗
//                             </span>
//                         </Link>

//                         <Link
//                             href="/about"
//                             className="inline-flex h-[54px] w-full items-center justify-center rounded-full border border-black/15 bg-white/55 px-7 text-[15px] font-bold text-black shadow-sm backdrop-blur-sm transition hover:-translate-y-1 hover:bg-white sm:h-[58px] sm:w-auto sm:text-[16px]"
//                         >
//                             About Me
//                         </Link>
//                     </div>
//                 </div>
//             </div>
//         </section>
//     );
// }











"use client";

import { motion } from "framer-motion";
import { Playfair_Display } from "next/font/google";
import Link from "next/link";

const playfair = Playfair_Display({
    subsets: ["latin"],
    weight: ["700", "800", "900"],
    style: ["italic"],
});

const EMAIL = "mohitsolanki2509@gmail.com";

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

export default function CreativeComingSoon() {
    return (
        <section className="relative min-h-screen overflow-hidden bg-[#e9e9e9] px-4 py-16 text-[#111] sm:px-6 sm:py-20 lg:px-10 lg:py-10">
            {/* Background Pattern */}
            <div className="pointer-events-none absolute inset-0 opacity-[0.22] [background-image:repeating-linear-gradient(135deg,rgba(0,0,0,0.08)_0px,rgba(0,0,0,0.08)_1px,transparent_1px,transparent_6px)]" />

            {/* Big Abstract Circles */}
            <motion.div
                animate={{ y: [0, -16, 0], scale: [1, 1.03, 1] }}
                transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
                className="pointer-events-none absolute -right-[170px] -top-[170px] h-[330px] w-[330px] rounded-full bg-[#ff412f]/16 sm:-right-[160px] sm:-top-[190px] sm:h-[520px] sm:w-[520px] lg:-right-[120px] lg:-top-[220px] lg:h-[620px] lg:w-[620px]"
            />

            <motion.div
                animate={{ y: [0, 12, 0], scale: [1, 1.04, 1] }}
                transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
                className="pointer-events-none absolute -right-[105px] -top-[105px] h-[210px] w-[210px] rounded-full bg-black/12 sm:h-[320px] sm:w-[320px] lg:h-[380px] lg:w-[380px]"
            />

            <motion.div
                animate={{ y: [0, -18, 0], scale: [1, 1.025, 1] }}
                transition={{ duration: 8.5, repeat: Infinity, ease: "easeInOut" }}
                className="pointer-events-none absolute right-[-220px] top-[48%] h-[380px] w-[380px] rounded-full bg-[#ff412f]/14 sm:right-[-180px] sm:h-[560px] sm:w-[560px] lg:h-[650px] lg:w-[650px]"
            />

            <motion.div
                animate={{ y: [0, 16, 0], scale: [1, 1.035, 1] }}
                transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
                className="pointer-events-none absolute right-[-130px] top-[56%] h-[260px] w-[260px] rounded-full bg-black/10 sm:right-[-80px] sm:h-[430px] sm:w-[430px] lg:h-[520px] lg:w-[520px]"
            />

            <motion.div
                animate={{ y: [0, -12, 0], scale: [1, 1.03, 1] }}
                transition={{ duration: 7.5, repeat: Infinity, ease: "easeInOut" }}
                className="pointer-events-none absolute left-[47%] top-[42%] hidden h-[430px] w-[430px] -translate-x-1/2 rounded-full bg-[#ff412f]/12 md:block"
            />

            {/* Curved Lines */}
            <motion.svg
                initial={{ opacity: 0, y: 35 }}
                animate={{ opacity: 0.35, y: 0 }}
                transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
                className="pointer-events-none absolute bottom-[-150px] right-[-330px] h-[420px] w-[780px] opacity-30 sm:bottom-[-120px] sm:right-[-80px] sm:h-[520px] sm:w-[980px] sm:opacity-35"
                viewBox="0 0 980 520"
                fill="none"
                aria-hidden="true"
            >
                <path
                    d="M0 420C210 260 340 260 505 345C680 435 804 280 980 335"
                    stroke="#ff412f"
                    strokeWidth="2"
                />
                <path
                    d="M160 520C330 260 520 150 780 250C890 292 930 315 980 324"
                    stroke="#111111"
                    strokeOpacity="0.35"
                    strokeWidth="2"
                />
                <path
                    d="M300 500C430 350 530 260 690 280C815 295 910 375 980 430"
                    stroke="#ff412f"
                    strokeOpacity="0.65"
                    strokeWidth="2"
                />
            </motion.svg>

            <div className="relative z-10 mx-auto flex min-h-[calc(100svh-128px)] w-full max-w-[1440px] items-center sm:min-h-[calc(100svh-160px)] lg:min-h-[calc(100vh-80px)]">
                <div className="w-full max-w-[780px] pl-0 md:pl-[6vw]">
                    <motion.h1
                        variants={fadeUp}
                        initial="hidden"
                        animate="show"
                        transition={{ ...simpleTransition, delay: 0.05 }}
                        className="text-[clamp(3.2rem,14vw,6.5rem)] font-black leading-[0.88] tracking-[-0.085em] text-black/55 sm:text-[clamp(4rem,6vw,6.5rem)]"
                    >
                        Coming Soon!
                    </motion.h1>

                    <h2 className="mt-5 max-w-[760px] text-[clamp(2.35rem,10vw,6.5rem)] font-light leading-[1] tracking-[-0.08em] text-black sm:text-[clamp(3rem,5vw,6.5rem)] sm:leading-[0.98] sm:tracking-[-0.085em]">
                        <motion.span
                            variants={fadeUp}
                            initial="hidden"
                            animate="show"
                            transition={{ ...simpleTransition, delay: 0.18 }}
                            className="block"
                        >
                            I&apos;m working on a
                        </motion.span>

                        <motion.span
                            variants={fadeUp}
                            initial="hidden"
                            animate="show"
                            transition={{ ...simpleTransition, delay: 0.32 }}
                            className="block"
                        >
                            creative page called
                        </motion.span>

                        <motion.span
                            variants={fadeUp}
                            initial="hidden"
                            animate="show"
                            transition={{ ...simpleTransition, delay: 0.46 }}
                            className={`${playfair.className} block font-black italic text-[#ff412f]`}
                        >
                            Creative Corner.
                        </motion.span>
                    </h2>

                    <motion.p
                        variants={fadeUp}
                        initial="hidden"
                        animate="show"
                        transition={{ ...simpleTransition, delay: 0.6 }}
                        className="mt-8 max-w-[620px] text-[15px] font-medium leading-[1.65] tracking-[-0.03em] text-black/55 sm:mt-12 sm:text-[22px] sm:leading-[1.45] sm:tracking-[-0.04em]"
                    >
                        This space will include UI experiments, motion ideas, hover
                        effects and creative frontend concepts.
                    </motion.p>

                    <motion.p
                        variants={fadeUp}
                        initial="hidden"
                        animate="show"
                        transition={{ ...simpleTransition, delay: 0.74 }}
                        className="mt-5 max-w-[620px] text-[15px] font-medium leading-[1.65] tracking-[-0.03em] text-black/55 sm:text-[20px] sm:leading-[1.45] sm:tracking-[-0.04em]"
                    >
                        For now, you can request my work by email —
                        <a
                            href={`mailto:${EMAIL}`}
                            className="ml-1 inline-block max-w-full overflow-hidden text-ellipsis whitespace-nowrap align-bottom font-black text-black underline decoration-[#ff412f] decoration-2 underline-offset-4 transition hover:text-[#ff412f]"
                        >
                            {EMAIL}
                        </a>
                    </motion.p>

                    <motion.div
                        variants={fadeUp}
                        initial="hidden"
                        animate="show"
                        transition={{ ...simpleTransition, delay: 0.88 }}
                        className="mt-8 flex flex-col gap-3 sm:mt-10 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4"
                    >
                        <Link
                            href="/#projects"
                            className="group inline-flex h-[54px] w-full items-center justify-center gap-3 rounded-full bg-black px-7 text-[15px] font-bold text-white shadow-[0_20px_60px_rgba(0,0,0,0.16)] transition hover:-translate-y-1 hover:bg-[#ff412f] sm:h-[58px] sm:w-auto sm:text-[16px]"
                        >
                            View Projects
                            <span className="text-[20px] transition group-hover:rotate-45">
                                ↗
                            </span>
                        </Link>

                        <Link
                            href="/about"
                            className="inline-flex h-[54px] w-full items-center justify-center rounded-full border border-black/15 bg-white/55 px-7 text-[15px] font-bold text-black shadow-sm backdrop-blur-sm transition hover:-translate-y-1 hover:bg-white sm:h-[58px] sm:w-auto sm:text-[16px]"
                        >
                            About Me
                        </Link>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}