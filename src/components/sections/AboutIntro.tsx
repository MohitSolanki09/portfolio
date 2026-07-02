// "use client";

// import { useRef } from "react";
// import {
//     motion,
//     useScroll,
//     useTransform,
//     type MotionValue,
// } from "framer-motion";
// import Image from "next/image";
// import { Playfair_Display } from "next/font/google";

// import profile from "@/public/images/About/profile.png";
// import code from "@/public/images/About/code1.jpg";
// import guj from "@/public/images/About/kemche.png";

// // vectors
// import gujaratiText from "@/public/images/About/vectors/lines.png";
// import junagadh from "@/public/images/About/vectors/elevan.png";
// import ahmedabad from "@/public/images/About/vectors/ten.png";
// import star from "@/public/images/About/vectors/star.png";

// const playfair = Playfair_Display({
//     subsets: ["latin"],
//     weight: ["700", "800", "900"],
//     style: ["italic"],
// });

// export default function AboutIntro() {
//     return (
//         <section
//             id="about"
//             className="relative overflow-hidden bg-[#e9e9e9] px-4 py-16 text-[#111] sm:px-6 sm:py-20 lg:px-10 lg:py-24"
//         >
//             {/* Soft Pattern */}
//             <div className="pointer-events-none absolute inset-0 opacity-[0.22] [background-image:repeating-linear-gradient(135deg,rgba(0,0,0,0.08)_0px,rgba(0,0,0,0.08)_1px,transparent_1px,transparent_6px)]" />

//             <FloatingImageVectors />

//             <div className="relative z-10 mx-auto w-full max-w-[1440px]">
//                 {/* Top Meta Row */}
//                 <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-3 sm:gap-4">
//                     <div className="flex items-center gap-2.5 sm:gap-3">
//                         <span className="h-3 w-3 rounded-[4px] bg-[#ff412f] sm:h-3.5 sm:w-3.5" />

//                         <p className="text-[13px] font-semibold tracking-[-0.03em] text-[#222] sm:text-[18px]">
//                             About Me
//                         </p>
//                     </div>
//                 </div>

//                 {/* Main About Text */}
//                 <div className="mx-auto mt-12 max-w-[1180px] text-center sm:mt-20 lg:mt-24">
//                     <h2 className="text-[clamp(3.2rem,13vw,8.7rem)] font-light leading-[1.02] tracking-[-0.085em] text-black sm:text-[clamp(3.4rem,8vw,8.7rem)]">
//                         <span className={`${playfair.className} font-black italic`}>
//                             I&apos;m Mohit
//                         </span>

//                         <span className="mx-2 inline-flex h-[54px] w-[54px] translate-y-2 items-center justify-center overflow-hidden rounded-full bg-white shadow-[0_14px_40px_rgba(0,0,0,0.18)] ring-[3px] ring-white sm:mx-3 sm:h-[88px] sm:w-[88px] sm:translate-y-3 sm:ring-4 lg:h-[104px] lg:w-[104px]">
//                             <Image
//                                 src={profile}
//                                 alt="Mohit Solanki"
//                                 width={120}
//                                 height={120}
//                                 className="h-full w-full object-cover"
//                             />
//                         </span>

//                         <span>,</span>
//                     </h2>

//                     {/* <h3 className="mt-5 text-[clamp(2.9rem,12vw,7.7rem)] font-bold leading-[1.04] tracking-[-0.085em] text-[#ff412f] sm:mt-6 sm:text-[clamp(3rem,7vw,7.7rem)]">
//                         a Frontend

//                         <span className="mx-2 inline-flex h-[48px] w-[78px] translate-y-1.5 items-center justify-center overflow-hidden rounded-full bg-black shadow-[0_15px_40px_rgba(0,0,0,0.18)] ring-[3px] ring-black/10 sm:mx-4 sm:h-[74px] sm:w-[120px] sm:translate-y-2 sm:ring-4 lg:h-[88px] lg:w-[145px]">
//                             <Image
//                                 src={code}
//                                 alt="Frontend project preview"
//                                 width={180}
//                                 height={100}
//                                 className="h-full w-full object-cover"
//                             />
//                         </span>

//                         Developer
//                     </h3> */}
//                     <h3 className="mt-5 whitespace-nowrap text-[clamp(2rem,8.8vw,7.7rem)] font-bold leading-[1.04] tracking-[-0.085em] text-[#ff412f] sm:mt-6 sm:text-[clamp(3rem,7vw,7.7rem)]">
//                         a Frontend

//                         <span className="mx-1.5 inline-flex h-[38px] w-[58px] translate-y-1 items-center justify-center overflow-hidden rounded-full bg-black shadow-[0_15px_40px_rgba(0,0,0,0.18)] ring-[3px] ring-black/10 sm:mx-4 sm:h-[74px] sm:w-[120px] sm:translate-y-2 sm:ring-4 lg:h-[88px] lg:w-[145px]">
//                             <Image
//                                 src={code}
//                                 alt="Frontend project preview"
//                                 width={180}
//                                 height={100}
//                                 className="h-full w-full object-cover"
//                             />
//                         </span>

//                         Developer
//                     </h3>

//                     <h3 className="mt-5 text-[clamp(2.6rem,11vw,7rem)] font-light leading-[1.04] tracking-[-0.085em] text-black sm:mt-6 sm:text-[clamp(2.8rem,6.5vw,7rem)]">
//                         based in Gujarat

//                         <span className="mx-2 inline-flex h-[48px] w-[78px] translate-y-1.5 items-center justify-center overflow-hidden rounded-full bg-[#171717] shadow-[0_15px_40px_rgba(0,0,0,0.18)] ring-[3px] ring-white sm:mx-4 sm:h-[74px] sm:w-[120px] sm:translate-y-2 sm:ring-4 lg:h-[88px] lg:w-[145px]">
//                             <Image
//                                 src={guj}
//                                 alt="Kem Cho sticker"
//                                 width={160}
//                                 height={90}
//                                 className="h-full w-full object-cover"
//                             />
//                         </span>
//                     </h3>
//                 </div>

//                 {/* Description */}
//                 <div className="mx-auto mt-14 max-w-[1080px] text-center sm:mt-24 lg:mt-28">
//                     <ScrollHighlightText />
//                 </div>
//             </div>
//         </section>
//     );
// }

// function ScrollHighlightText() {
//     const textRef = useRef<HTMLDivElement | null>(null);

//     const { scrollYProgress } = useScroll({
//         target: textRef,
//         offset: ["start 85%", "end 45%"],
//     });

//     const words = [
//         "A",
//         "frontend",
//         "developer",
//         "focused",
//         "on",
//         "creating",
//         "visually",
//         "clean,",
//         "responsive",
//         "and",
//         "user-centred",
//         "web",
//         "experiences.",
//         "I",
//         "enjoy",
//         "turning",
//         "ideas",
//         "and",
//         "UI",
//         "designs",
//         "into",
//         "modern",
//         "websites",
//         "with",
//         "smooth",
//         "layouts,",
//         "clean",
//         "code",
//         "and",
//         "meaningful",
//         "interactions.",
//     ];

//     return (
//         <div ref={textRef} className="mx-auto max-w-[1120px] text-center">
//             <p className="text-[clamp(1.55rem,8vw,3.8rem)] font-medium leading-[1.12] tracking-[-0.07em] text-black sm:text-[clamp(1.9rem,3.5vw,3.8rem)] sm:leading-[1.14] sm:tracking-[-0.075em]">
//                 {words.map((word, index) => (
//                     <HighlightWord
//                         key={`${word}-${index}`}
//                         word={word}
//                         index={index}
//                         total={words.length}
//                         progress={scrollYProgress}
//                     />
//                 ))}
//             </p>
//         </div>
//     );
// }

// function HighlightWord({
//     word,
//     index,
//     total,
//     progress,
// }: {
//     word: string;
//     index: number;
//     total: number;
//     progress: MotionValue<number>;
// }) {
//     const start = index / total;
//     const end = (index + 1.6) / total;

//     const opacity = useTransform(progress, [start, end], [0.22, 1]);
//     const color = useTransform(
//         progress,
//         [start, end],
//         ["rgba(17,17,17,0.25)", "rgba(17,17,17,1)"]
//     );

//     return (
//         <motion.span
//             style={{ opacity, color }}
//             className="inline-block pr-[0.22em]"
//         >
//             {word}
//         </motion.span>
//     );
// }

// function FloatingImageVectors() {
//     return (
//         <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
//             {/* Star Vector */}
//             <motion.div
//                 animate={{ y: [0, -14, 0], rotate: [7, 4, 7] }}
//                 transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
//                 // className="absolute right-[5%] top-[13%] hidden w-[120px] opacity-80 drop-shadow-[0_18px_35px_rgba(0,0,0,0.12)] lg:block xl:w-[155px]"
//                 className="absolute right-[4%] top-[9%] w-[64px] opacity-70 drop-shadow-[0_12px_25px_rgba(0,0,0,0.10)] sm:w-[82px] md:w-[100px] lg:right-[5%] lg:top-[13%] lg:w-[120px] lg:opacity-80 xl:w-[155px]"
//             >
//                 <Image
//                     src={star}
//                     alt="Star vector"
//                     width={220}
//                     height={260}
//                     className="h-auto w-full object-contain"
//                 />
//             </motion.div>

//             {/* Gujarati Text */}
//             {/* <motion.div
//                 animate={{ y: [0, 12, 0], rotate: [-5, -2, -5] }}
//                 transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
//                 className="absolute left-[7%] top-[9%] hidden w-[180px] drop-shadow-[0_18px_35px_rgba(0,0,0,0.10)] lg:block xl:left-[10%] xl:top-[10%] xl:w-[260px]"
//             > */}
//             <motion.div
//                 animate={{ y: [0, 12, 0], rotate: [-5, -2, -5] }}
//                 transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
//                 className="absolute left-[4%] top-[7%] w-[105px] opacity-100 drop-shadow-[0_12px_25px_rgba(0,0,0,0.10)] sm:left-[5%] sm:top-[8%] sm:w-[135px] sm:opacity-65 md:w-[155px] lg:left-[7%] lg:top-[9%] lg:w-[180px] lg:opacity-100 xl:left-[10%] xl:top-[10%] xl:w-[260px]"
//             >
//                 <Image
//                     src={gujaratiText}
//                     alt="Gujarati creative text"
//                     width={360}
//                     height={140}
//                     className="h-auto w-full object-contain"
//                 />
//             </motion.div>

//             {/* Junagadh Vector */}
//             <motion.div
//                 animate={{ y: [0, 14, 0], rotate: [-4, -7, -4] }}
//                 transition={{ duration: 7.5, repeat: Infinity, ease: "easeInOut" }}
//                 // className="absolute bottom-[7%] left-[3%] hidden w-[120px] opacity-70 drop-shadow-[0_18px_35px_rgba(0,0,0,0.12)] md:block lg:w-[145px] xl:left-[5%] xl:w-[210px]"
//                 className="absolute bottom-[9%] left-[2%] w-[78px] opacity-55 drop-shadow-[0_12px_25px_rgba(0,0,0,0.10)] sm:w-[96px] md:w-[120px] md:opacity-70 lg:w-[145px] xl:left-[5%] xl:w-[210px]"
//             >
//                 <Image
//                     src={junagadh}
//                     alt="Junagadh vector"
//                     width={320}
//                     height={380}
//                     className="h-auto w-full object-contain"
//                 />
//             </motion.div>

//             {/* Ahmedabad Vector */}
//             <motion.div
//                 animate={{ y: [0, 14, 0], rotate: [-4, -7, -4] }}
//                 transition={{ duration: 7.5, repeat: Infinity, ease: "easeInOut" }}
//                 // className="absolute bottom-[7%] right-[3%] hidden w-[120px] opacity-70 drop-shadow-[0_18px_35px_rgba(0,0,0,0.12)] md:block lg:w-[145px] xl:right-[5%] xl:w-[210px]"
//                 className="absolute bottom-[9%] right-[2%] w-[78px] opacity-55 drop-shadow-[0_12px_25px_rgba(0,0,0,0.10)] sm:w-[96px] md:w-[120px] md:opacity-70 lg:w-[145px] xl:right-[5%] xl:w-[210px]"
//             >
//                 <Image
//                     src={ahmedabad}
//                     alt="Ahmedabad vector"
//                     width={320}
//                     height={380}
//                     className="h-auto w-full object-contain"
//                 />
//             </motion.div>

//             {/* Small red accent circle */}
//             <motion.div
//                 animate={{ scale: [1, 1.15, 1], opacity: [0.35, 0.55, 0.35] }}
//                 transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
//                 className="absolute left-[21%] top-[16%] hidden h-16 w-16 rounded-full bg-[#ff412f]/20 blur-md lg:block"
//             />

//             {/* Bottom abstract line */}
//             <svg
//                 className="absolute bottom-[-80px] left-1/2 hidden h-[240px] w-[900px] -translate-x-1/2 opacity-25 sm:block"
//                 viewBox="0 0 900 240"
//                 fill="none"
//                 xmlns="http://www.w3.org/2000/svg"
//             >
//                 <path
//                     d="M0 180C145 65 260 65 405 135C570 215 710 85 900 135"
//                     stroke="#ff412f"
//                     strokeWidth="2"
//                 />
//                 <path
//                     d="M80 230C240 65 430 20 620 105C745 160 820 178 900 160"
//                     stroke="#111"
//                     strokeOpacity="0.45"
//                     strokeWidth="2"
//                 />
//             </svg>
//         </div>
//     );
// }














"use client";

import { useRef } from "react";
import {
    motion,
    useScroll,
    useTransform,
    type MotionValue,
} from "framer-motion";
import Image from "next/image";
import { Playfair_Display } from "next/font/google";

import profile from "@/public/images/About/profile.png";
import code from "@/public/images/About/code1.jpg";
import guj from "@/public/images/About/kemche.png";

// vectors
import gujaratiText from "@/public/images/About/vectors/lines.png";
import junagadh from "@/public/images/About/vectors/elevan.png";
import ahmedabad from "@/public/images/About/vectors/ten.png";
import star from "@/public/images/About/vectors/star.png";

const playfair = Playfair_Display({
    subsets: ["latin"],
    weight: ["700", "800", "900"],
    style: ["italic"],
});

const fadeUp = {
    hidden: {
        opacity: 0,
        y: 30,
    },
    show: {
        opacity: 1,
        y: 0,
    },
};

const simpleTransition = {
    duration: 0.7,
    ease: [0.16, 1, 0.3, 1] as const,
};

export default function AboutIntro() {
    return (
        <section
            id="about"
            className="relative overflow-hidden bg-[#e9e9e9] px-4 py-16 text-[#111] sm:px-6 sm:py-20 lg:px-10 lg:py-24"
        >
            {/* Soft Pattern */}
            <div className="pointer-events-none absolute inset-0 opacity-[0.22] [background-image:repeating-linear-gradient(135deg,rgba(0,0,0,0.08)_0px,rgba(0,0,0,0.08)_1px,transparent_1px,transparent_6px)]" />

            <FloatingImageVectors />

            <div className="relative z-10 mx-auto w-full max-w-[1440px]">
                {/* Top Meta Row */}
                <motion.div
                    variants={fadeUp}
                    initial="hidden"
                    whileInView="show"
                    viewport={{ once: true, amount: 0.4 }}
                    transition={simpleTransition}
                    className="grid grid-cols-[1fr_auto_1fr] items-center gap-3 sm:gap-4"
                >
                    <div className="flex items-center gap-2.5 sm:gap-3">
                        <span className="h-3 w-3 rounded-[4px] bg-[#ff412f] sm:h-3.5 sm:w-3.5" />

                        <p className="text-[13px] font-semibold tracking-[-0.03em] text-[#222] sm:text-[18px]">
                            About Me
                        </p>
                    </div>
                </motion.div>

                {/* Main About Text */}
                {/* <motion.div
                    variants={fadeUp}
                    initial="hidden"
                    whileInView="show"
                    viewport={{ once: true, amount: 0.25 }}
                    transition={{ ...simpleTransition, delay: 0.1 }}
                    className="mx-auto mt-12 max-w-[1180px] text-center sm:mt-20 lg:mt-24"
                >
                    <h2 className="text-[clamp(3.2rem,13vw,8.7rem)] font-light leading-[1.02] tracking-[-0.085em] text-black sm:text-[clamp(3.4rem,8vw,8.7rem)]">
                        <span className={`${playfair.className} font-black italic`}>
                            I&apos;m Mohit
                        </span>

                        <span className="mx-2 inline-flex h-[54px] w-[54px] translate-y-2 items-center justify-center overflow-hidden rounded-full bg-white shadow-[0_14px_40px_rgba(0,0,0,0.18)] ring-[3px] ring-white sm:mx-3 sm:h-[88px] sm:w-[88px] sm:translate-y-3 sm:ring-4 lg:h-[104px] lg:w-[104px]">
                            <Image
                                src={profile}
                                alt="Mohit Solanki"
                                width={120}
                                height={120}
                                className="h-full w-full object-cover"
                            />
                        </span>

                        <span>,</span>
                    </h2>

                    <h3 className="mt-5 whitespace-nowrap text-[clamp(2rem,8.8vw,7.7rem)] font-bold leading-[1.04] tracking-[-0.085em] text-[#ff412f] sm:mt-6 sm:text-[clamp(3rem,7vw,7.7rem)]">
                        a Frontend

                        <span className="mx-1.5 inline-flex h-[38px] w-[58px] translate-y-1 items-center justify-center overflow-hidden rounded-full bg-black shadow-[0_15px_40px_rgba(0,0,0,0.18)] ring-[3px] ring-black/10 sm:mx-4 sm:h-[74px] sm:w-[120px] sm:translate-y-2 sm:ring-4 lg:h-[88px] lg:w-[145px]">
                            <Image
                                src={code}
                                alt="Frontend project preview"
                                width={180}
                                height={100}
                                className="h-full w-full object-cover"
                            />
                        </span>

                        Developer
                    </h3>

                    <h3 className="mt-5 text-[clamp(2.6rem,11vw,7rem)] font-light leading-[1.04] tracking-[-0.085em] text-black sm:mt-6 sm:text-[clamp(2.8rem,6.5vw,7rem)]">
                        based in Gujarat

                        <span className="mx-2 inline-flex h-[48px] w-[78px] translate-y-1.5 items-center justify-center overflow-hidden rounded-full bg-[#171717] shadow-[0_15px_40px_rgba(0,0,0,0.18)] ring-[3px] ring-white sm:mx-4 sm:h-[74px] sm:w-[120px] sm:translate-y-2 sm:ring-4 lg:h-[88px] lg:w-[145px]">
                            <Image
                                src={guj}
                                alt="Kem Cho sticker"
                                width={160}
                                height={90}
                                className="h-full w-full object-cover"
                            />
                        </span>
                    </h3>
                </motion.div> */}
                {/* Main About Text */}
                <div className="mx-auto mt-12 max-w-[1180px] text-center sm:mt-20 lg:mt-24">
                    <motion.h2
                        variants={fadeUp}
                        initial="hidden"
                        whileInView="show"
                        viewport={{ once: true, amount: 0.4 }}
                        transition={{ ...simpleTransition, delay: 0.05 }}
                        className="text-[clamp(3.2rem,13vw,8.7rem)] font-light leading-[1.02] tracking-[-0.085em] text-black sm:text-[clamp(3.4rem,8vw,8.7rem)]"
                    >
                        <span className={`${playfair.className} font-black italic`}>
                            I&apos;m Mohit
                        </span>

                        <span className="mx-2 inline-flex h-[54px] w-[54px] translate-y-2 items-center justify-center overflow-hidden rounded-full bg-white shadow-[0_14px_40px_rgba(0,0,0,0.18)] ring-[3px] ring-white sm:mx-3 sm:h-[88px] sm:w-[88px] sm:translate-y-3 sm:ring-4 lg:h-[104px] lg:w-[104px]">
                            <Image
                                src={profile}
                                alt="Mohit Solanki"
                                width={120}
                                height={120}
                                className="h-full w-full object-cover"
                            />
                        </span>

                        <span>,</span>
                    </motion.h2>

                    <motion.h3
                        variants={fadeUp}
                        initial="hidden"
                        whileInView="show"
                        viewport={{ once: true, amount: 0.4 }}
                        transition={{ ...simpleTransition, delay: 0.22 }}
                        className="mt-5 whitespace-nowrap text-[clamp(2rem,8.8vw,7.7rem)] font-bold leading-[1.04] tracking-[-0.085em] text-[#ff412f] sm:mt-6 sm:text-[clamp(3rem,7vw,7.7rem)]"
                    >
                        a Frontend

                        <span className="mx-1.5 inline-flex h-[38px] w-[58px] translate-y-1 items-center justify-center overflow-hidden rounded-full bg-black shadow-[0_15px_40px_rgba(0,0,0,0.18)] ring-[3px] ring-black/10 sm:mx-4 sm:h-[74px] sm:w-[120px] sm:translate-y-2 sm:ring-4 lg:h-[88px] lg:w-[145px]">
                            <Image
                                src={code}
                                alt="Frontend project preview"
                                width={180}
                                height={100}
                                className="h-full w-full object-cover"
                            />
                        </span>

                        Developer
                    </motion.h3>

                    <motion.h3
                        variants={fadeUp}
                        initial="hidden"
                        whileInView="show"
                        viewport={{ once: true, amount: 0.4 }}
                        transition={{ ...simpleTransition, delay: 0.39 }}
                        className="mt-5 text-[clamp(2.6rem,11vw,7rem)] font-light leading-[1.04] tracking-[-0.085em] text-black sm:mt-6 sm:text-[clamp(2.8rem,6.5vw,7rem)]"
                    >
                        based in Gujarat

                        <span className="mx-2 inline-flex h-[48px] w-[78px] translate-y-1.5 items-center justify-center overflow-hidden rounded-full bg-[#171717] shadow-[0_15px_40px_rgba(0,0,0,0.18)] ring-[3px] ring-white sm:mx-4 sm:h-[74px] sm:w-[120px] sm:translate-y-2 sm:ring-4 lg:h-[88px] lg:w-[145px]">
                            <Image
                                src={guj}
                                alt="Kem Cho sticker"
                                width={160}
                                height={90}
                                className="h-full w-full object-cover"
                            />
                        </span>
                    </motion.h3>
                </div>

                {/* Description */}
                <motion.div
                    variants={fadeUp}
                    initial="hidden"
                    whileInView="show"
                    viewport={{ once: true, amount: 0.25 }}
                    transition={{ ...simpleTransition, delay: 0.15 }}
                    className="mx-auto mt-14 max-w-[1080px] text-center sm:mt-24 lg:mt-28"
                >
                    <ScrollHighlightText />
                </motion.div>
            </div>
        </section>
    );
}

function ScrollHighlightText() {
    const textRef = useRef<HTMLDivElement | null>(null);

    const { scrollYProgress } = useScroll({
        target: textRef,
        offset: ["start 85%", "end 45%"],
    });

    const words = [
        "A",
        "frontend",
        "developer",
        "focused",
        "on",
        "creating",
        "visually",
        "clean,",
        "responsive",
        "and",
        "user-centred",
        "web",
        "experiences.",
        "I",
        "enjoy",
        "turning",
        "ideas",
        "and",
        "UI",
        "designs",
        "into",
        "modern",
        "websites",
        "with",
        "smooth",
        "layouts,",
        "clean",
        "code",
        "and",
        "meaningful",
        "interactions.",
    ];

    return (
        <div ref={textRef} className="mx-auto max-w-[1120px] text-center">
            <p className="text-[clamp(1.55rem,8vw,3.8rem)] font-medium leading-[1.12] tracking-[-0.07em] text-black sm:text-[clamp(1.9rem,3.5vw,3.8rem)] sm:leading-[1.14] sm:tracking-[-0.075em]">
                {words.map((word, index) => (
                    <HighlightWord
                        key={`${word}-${index}`}
                        word={word}
                        index={index}
                        total={words.length}
                        progress={scrollYProgress}
                    />
                ))}
            </p>
        </div>
    );
}

function HighlightWord({
    word,
    index,
    total,
    progress,
}: {
    word: string;
    index: number;
    total: number;
    progress: MotionValue<number>;
}) {
    const start = index / total;
    const end = (index + 1.6) / total;

    const opacity = useTransform(progress, [start, end], [0.22, 1]);
    const color = useTransform(
        progress,
        [start, end],
        ["rgba(17,17,17,0.25)", "rgba(17,17,17,1)"]
    );

    return (
        <motion.span
            style={{ opacity, color }}
            className="inline-block pr-[0.22em]"
        >
            {word}
        </motion.span>
    );
}

function FloatingImageVectors() {
    return (
        <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
            {/* Star Vector */}
            <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{
                    duration: 5,
                    repeat: Infinity,
                    ease: "easeInOut",
                }}
                className="absolute right-[4%] top-[9%] w-[64px] opacity-70 drop-shadow-[0_12px_25px_rgba(0,0,0,0.10)] sm:w-[82px] md:w-[100px] lg:right-[5%] lg:top-[13%] lg:w-[120px] lg:opacity-80 xl:w-[155px]"
            >
                <Image
                    src={star}
                    alt="Star vector"
                    width={220}
                    height={260}
                    className="h-auto w-full object-contain"
                />
            </motion.div>

            {/* Gujarati Text */}
            <motion.div
                animate={{ y: [0, 10, 0] }}
                transition={{
                    duration: 6,
                    repeat: Infinity,
                    ease: "easeInOut",
                }}
                className="absolute left-[4%] top-[7%] w-[105px] opacity-100 drop-shadow-[0_12px_25px_rgba(0,0,0,0.10)] sm:left-[5%] sm:top-[8%] sm:w-[135px] sm:opacity-65 md:w-[155px] lg:left-[7%] lg:top-[9%] lg:w-[180px] lg:opacity-100 xl:left-[10%] xl:top-[10%] xl:w-[260px]"
            >
                <Image
                    src={gujaratiText}
                    alt="Gujarati creative text"
                    width={360}
                    height={140}
                    className="h-auto w-full object-contain"
                />
            </motion.div>

            {/* Junagadh Vector */}
            <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{
                    duration: 6.5,
                    repeat: Infinity,
                    ease: "easeInOut",
                }}
                className="absolute bottom-[9%] left-[2%] w-[78px] opacity-55 drop-shadow-[0_12px_25px_rgba(0,0,0,0.10)] sm:w-[96px] md:w-[120px] md:opacity-70 lg:w-[145px] xl:left-[5%] xl:w-[210px]"
            >
                <Image
                    src={junagadh}
                    alt="Junagadh vector"
                    width={320}
                    height={380}
                    className="h-auto w-full object-contain"
                />
            </motion.div>

            {/* Ahmedabad Vector */}
            <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{
                    duration: 7,
                    repeat: Infinity,
                    ease: "easeInOut",
                }}
                className="absolute bottom-[9%] right-[2%] w-[78px] opacity-55 drop-shadow-[0_12px_25px_rgba(0,0,0,0.10)] sm:w-[96px] md:w-[120px] md:opacity-70 lg:w-[145px] xl:right-[5%] xl:w-[210px]"
            >
                <Image
                    src={ahmedabad}
                    alt="Ahmedabad vector"
                    width={320}
                    height={380}
                    className="h-auto w-full object-contain"
                />
            </motion.div>

            {/* Small red accent circle */}
            <motion.div
                animate={{ scale: [1, 1.1, 1], opacity: [0.35, 0.5, 0.35] }}
                transition={{
                    duration: 4,
                    repeat: Infinity,
                    ease: "easeInOut",
                }}
                className="absolute left-[21%] top-[16%] hidden h-16 w-16 rounded-full bg-[#ff412f]/20 blur-md lg:block"
            />

            {/* Bottom abstract line */}
            <svg
                className="absolute bottom-[-80px] left-1/2 hidden h-[240px] w-[900px] -translate-x-1/2 opacity-25 sm:block"
                viewBox="0 0 900 240"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
            >
                <path
                    d="M0 180C145 65 260 65 405 135C570 215 710 85 900 135"
                    stroke="#ff412f"
                    strokeWidth="2"
                />
                <path
                    d="M80 230C240 65 430 20 620 105C745 160 820 178 900 160"
                    stroke="#111"
                    strokeOpacity="0.45"
                    strokeWidth="2"
                />
            </svg>
        </div>
    );
}