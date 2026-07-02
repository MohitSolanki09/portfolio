// import Image from "next/image";
// import { Playfair_Display } from "next/font/google";
// import {
//     SiHtml5,
//     SiJavascript,
//     SiReact,
//     SiNextdotjs,
//     SiTailwindcss,
//     SiBootstrap,
//     SiFigma,
//     SiGithub,
//     SiGit,
//     SiVercel,
//     SiTypescript,
// } from "react-icons/si";
// import type { IconType } from "react-icons";
// import vector from "@/public/images/Hero/hero_vector.svg";

// const playfair = Playfair_Display({
//     subsets: ["latin"],
//     weight: ["700", "800", "900"],
//     style: ["italic"],
// });

// type SkillLogo = {
//     name: string;
//     icon: IconType;
// };

// const skillLogos: SkillLogo[] = [
//     { name: "HTML5", icon: SiHtml5 },
//     { name: "JavaScript", icon: SiJavascript },
//     { name: "React", icon: SiReact },
//     { name: "Next.js", icon: SiNextdotjs },
//     { name: "Tailwind CSS", icon: SiTailwindcss },
//     { name: "Bootstrap", icon: SiBootstrap },
//     { name: "TypeScript", icon: SiTypescript },
//     { name: "Figma", icon: SiFigma },
//     { name: "Git", icon: SiGit },
//     { name: "GitHub", icon: SiGithub },
//     { name: "Vercel", icon: SiVercel },
// ];

// export default function Hero() {
//     return (
//         <section
//             id="home"
//             className="relative min-h-screen overflow-hidden bg-[#e9e9e9] px-4 pb-0 pt-[96px] text-[#171717] sm:px-6 sm:pt-[108px] lg:px-10 lg:pt-[118px]"
//         >
//             <div className="mx-auto flex min-h-[calc(100svh-96px)] w-full max-w-[1440px] flex-col sm:min-h-[calc(100svh-108px)] lg:min-h-[calc(100svh-118px)]">
//                 {/* Top Label */}
//                 <div className="flex items-center gap-3 md:gap-4">
//                     <span className="h-3 w-3 rounded-[4px] bg-[#ff412f] sm:h-3.5 sm:w-3.5 md:h-4 md:w-4" />

//                     <p className="text-[15px] font-semibold tracking-[-0.03em] text-[#111] sm:text-[19px] md:text-[22px]">
//                         Hey there I am,
//                     </p>
//                 </div>

//                 {/* Big Name */}
//                 <div className="flex flex-1 items-center justify-center py-7 sm:py-10 lg:py-8">
//                     <h1 className="w-full select-none text-center leading-[0.86] tracking-[-0.085em] text-[#1b1b1b]">
//                         <span
//                             className={`${playfair.className} block text-[clamp(4rem,21vw,13.5rem)] font-black italic sm:text-[clamp(5.8rem,18vw,13.5rem)] lg:inline lg:text-[clamp(4.2rem,17vw,13.5rem)]`}
//                         >
//                             Mohit
//                         </span>

//                         <span className="block font-sans text-[clamp(3.8rem,20vw,13.2rem)] font-light tracking-[-0.09em] sm:text-[clamp(5.4rem,17.5vw,13.2rem)] lg:ml-8 lg:inline lg:text-[clamp(4rem,17vw,13.2rem)]">
//                             Solanki
//                         </span>
//                     </h1>
//                 </div>

//                 {/* Bottom Text + Vector */}
//                 <div className="grid items-end gap-6 md:gap-9 lg:grid-cols-[minmax(0,1fr)_minmax(280px,390px)_minmax(0,1fr)] xl:grid-cols-[minmax(0,1fr)_minmax(330px,430px)_minmax(0,1fr)]">
//                     <p className="order-2 max-w-[440px] text-[12px] font-medium uppercase leading-[1.65] tracking-[-0.02em] text-[#374151] sm:text-[15px] md:text-[16px] lg:order-none">
//                         A <span className="text-[#ff412f]">Frontend Developer</span>{" "}
//                         turning ideas and UI designs into clean, responsive and modern web
//                         experiences.
//                     </p>

//                     <div className="order-1 mx-auto flex w-full max-w-[220px] justify-center sm:max-w-[315px] md:max-w-[360px] lg:order-none lg:max-w-[410px]">
//                         <Image
//                             src={vector}
//                             alt="Developer working on laptop illustration"
//                             width={430}
//                             height={280}
//                             priority
//                             unoptimized
//                             className="h-auto w-full object-contain"
//                         />
//                     </div>

//                     <p className="order-3 max-w-[440px] text-[12px] font-medium uppercase leading-[1.65] tracking-[-0.02em] text-[#374151] sm:text-[15px] md:text-[16px] lg:order-none lg:ml-auto">
//                         Passionate about creating beautiful interfaces, responsive layouts,
//                         and smooth frontend websites.
//                     </p>
//                 </div>

//                 {/* Skills Logo Marquee */}
//                 <div className="relative mt-9 w-full overflow-hidden border-t border-black/5 py-6 sm:mt-14 sm:py-8 md:mt-16">
//                     <div className="pointer-events-none absolute left-0 top-0 z-10 h-full w-12 bg-gradient-to-r from-[#e9e9e9] to-transparent sm:w-24" />
//                     <div className="pointer-events-none absolute right-0 top-0 z-10 h-full w-12 bg-gradient-to-l from-[#e9e9e9] to-transparent sm:w-24" />

//                     <div className="skill-marquee flex w-max items-center gap-8 sm:gap-14">
//                         {[...skillLogos, ...skillLogos].map((skill, index) => {
//                             const Icon = skill.icon;

//                             return (
//                                 <div
//                                     key={`${skill.name}-${index}`}
//                                     className="group flex min-w-[78px] items-center justify-center sm:min-w-[120px]"
//                                     title={skill.name}
//                                 >
//                                     <div className="grid h-[42px] w-[42px] place-items-center rounded-xl bg-[#171717] text-white shadow-sm transition duration-300 group-hover:-translate-y-1 group-hover:scale-110 sm:h-[52px] sm:w-[52px]">
//                                         <Icon className="text-[22px] sm:text-[28px]" />
//                                     </div>
//                                 </div>
//                             );
//                         })}
//                     </div>
//                 </div>
//             </div>
//         </section>
//     );
// }













"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Playfair_Display } from "next/font/google";
import {
    SiHtml5,
    SiJavascript,
    SiReact,
    SiNextdotjs,
    SiTailwindcss,
    SiBootstrap,
    SiFigma,
    SiGithub,
    SiGit,
    SiVercel,
    SiTypescript,
} from "react-icons/si";
import type { IconType } from "react-icons";
import vector from "@/public/images/Hero/hero_vector.svg";

const playfair = Playfair_Display({
    subsets: ["latin"],
    weight: ["700", "800", "900"],
    style: ["italic"],
});

type SkillLogo = {
    name: string;
    icon: IconType;
};

const skillLogos: SkillLogo[] = [
    { name: "HTML5", icon: SiHtml5 },
    { name: "JavaScript", icon: SiJavascript },
    { name: "React", icon: SiReact },
    { name: "Next.js", icon: SiNextdotjs },
    { name: "Tailwind CSS", icon: SiTailwindcss },
    { name: "Bootstrap", icon: SiBootstrap },
    { name: "TypeScript", icon: SiTypescript },
    { name: "Figma", icon: SiFigma },
    { name: "Git", icon: SiGit },
    { name: "GitHub", icon: SiGithub },
    { name: "Vercel", icon: SiVercel },
];

const premiumEase = [0.16, 1, 0.3, 1] as const;

const maskText = {
    hidden: {
        y: "115%",
        rotate: 4,
        filter: "blur(14px)",
    },
    visible: {
        y: "0%",
        rotate: 0,
        filter: "blur(0px)",
    },
};

const softReveal = {
    hidden: {
        opacity: 0,
        y: 34,
        filter: "blur(12px)",
    },
    visible: {
        opacity: 1,
        y: 0,
        filter: "blur(0px)",
    },
};

export default function Hero() {
    return (
        <section
            id="home"
            className="relative min-h-screen overflow-hidden bg-[#e9e9e9] px-4 pb-0 pt-[96px] text-[#171717] sm:px-6 sm:pt-[108px] lg:px-10 lg:pt-[118px]"
        >
            {/* Premium background glow */}
            <motion.div
                aria-hidden="true"
                initial={{ opacity: 0, scale: 0.7 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 1.4, ease: premiumEase }}
                className="pointer-events-none absolute left-1/2 top-[42%] h-[360px] w-[360px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#ff412f]/[0.055] blur-[80px] sm:h-[520px] sm:w-[520px]"
            />

            <div className="mx-auto flex min-h-[calc(100svh-96px)] w-full max-w-[1440px] flex-col sm:min-h-[calc(100svh-108px)] lg:min-h-[calc(100svh-118px)]">
                {/* Top Label */}
                <motion.div
                    variants={softReveal}
                    initial="hidden"
                    animate="visible"
                    transition={{
                        duration: 0.9,
                        delay: 0.15,
                        ease: premiumEase,
                    }}
                    className="flex items-center gap-3 md:gap-4"
                >
                    <motion.span
                        initial={{ scale: 0, rotate: -45 }}
                        animate={{ scale: 1, rotate: 0 }}
                        transition={{
                            duration: 0.7,
                            delay: 0.35,
                            ease: premiumEase,
                        }}
                        className="h-3 w-3 rounded-[4px] bg-[#ff412f] sm:h-3.5 sm:w-3.5 md:h-4 md:w-4"
                    />

                    <p className="text-[15px] font-semibold tracking-[-0.03em] text-[#111] sm:text-[19px] md:text-[22px]">
                        Hey there I am,
                    </p>
                </motion.div>

                {/* Big Name */}
                <div className="flex flex-1 items-center justify-center py-7 sm:py-10 lg:py-8">
                    <h1 className="w-full select-none text-center leading-[0.86] tracking-[-0.085em] text-[#1b1b1b]">
                        <span className="block overflow-hidden pb-1 lg:inline-block">
                            <motion.span
                                variants={maskText}
                                initial="hidden"
                                animate="visible"
                                transition={{
                                    duration: 1.15,
                                    delay: 0.28,
                                    ease: premiumEase,
                                }}
                                className={`${playfair.className} block text-[clamp(4rem,21vw,13.5rem)] font-black italic will-change-transform sm:text-[clamp(5.8rem,18vw,13.5rem)] lg:inline-block lg:text-[clamp(4.2rem,17vw,13.5rem)]`}
                            >
                                Mohit
                            </motion.span>
                        </span>

                        <span className="block overflow-hidden pb-1 lg:ml-8 lg:inline-block">
                            <motion.span
                                variants={maskText}
                                initial="hidden"
                                animate="visible"
                                transition={{
                                    duration: 1.15,
                                    delay: 0.42,
                                    ease: premiumEase,
                                }}
                                className="block font-sans text-[clamp(3.8rem,20vw,13.2rem)] font-light tracking-[-0.09em] will-change-transform sm:text-[clamp(5.4rem,17.5vw,13.2rem)] lg:inline-block lg:text-[clamp(4rem,17vw,13.2rem)]"
                            >
                                Solanki
                            </motion.span>
                        </span>
                    </h1>
                </div>

                {/* Bottom Text + Vector */}
                <div className="grid items-end gap-6 md:gap-9 lg:grid-cols-[minmax(0,1fr)_minmax(280px,390px)_minmax(0,1fr)] xl:grid-cols-[minmax(0,1fr)_minmax(330px,430px)_minmax(0,1fr)]">
                    <motion.p
                        variants={softReveal}
                        initial="hidden"
                        animate="visible"
                        transition={{
                            duration: 0.95,
                            delay: 0.9,
                            ease: premiumEase,
                        }}
                        className="order-2 max-w-[440px] text-[12px] font-medium uppercase leading-[1.65] tracking-[-0.02em] text-[#374151] sm:text-[15px] md:text-[16px] lg:order-none"
                    >
                        A <span className="text-[#ff412f]">Frontend Developer</span>{" "}
                        turning ideas and UI designs into clean, responsive and modern web
                        experiences.
                    </motion.p>

                    <motion.div
                        initial={{
                            opacity: 0,
                            y: 55,
                            scale: 0.88,
                            rotate: -2,
                            clipPath: "inset(18% 12% 18% 12% round 28px)",
                            filter: "blur(16px)",
                        }}
                        animate={{
                            opacity: 1,
                            y: 0,
                            scale: 1,
                            rotate: 0,
                            clipPath: "inset(0% 0% 0% 0% round 28px)",
                            filter: "blur(0px)",
                        }}
                        transition={{
                            duration: 1.25,
                            delay: 0.68,
                            ease: premiumEase,
                        }}
                        className="order-1 mx-auto flex w-full max-w-[220px] justify-center sm:max-w-[315px] md:max-w-[360px] lg:order-none lg:max-w-[410px]"
                    >
                        <motion.div
                            animate={{
                                y: [0, -10, 0],
                                rotate: [0, 1.2, 0],
                            }}
                            transition={{
                                duration: 6,
                                repeat: Infinity,
                                ease: "easeInOut",
                            }}
                            className="w-full"
                        >
                            <Image
                                src={vector}
                                alt="Developer working on laptop illustration"
                                width={430}
                                height={280}
                                priority
                                unoptimized
                                className="h-auto w-full object-contain"
                            />
                        </motion.div>
                    </motion.div>

                    <motion.p
                        variants={softReveal}
                        initial="hidden"
                        animate="visible"
                        transition={{
                            duration: 0.95,
                            delay: 1,
                            ease: premiumEase,
                        }}
                        className="order-3 max-w-[440px] text-[12px] font-medium uppercase leading-[1.65] tracking-[-0.02em] text-[#374151] sm:text-[15px] md:text-[16px] lg:order-none lg:ml-auto"
                    >
                        Passionate about creating beautiful interfaces, responsive layouts,
                        and smooth frontend websites.
                    </motion.p>
                </div>

                {/* Skills Logo Marquee */}
                <motion.div
                    initial={{
                        opacity: 0,
                        y: 30,
                        filter: "blur(12px)",
                    }}
                    animate={{
                        opacity: 1,
                        y: 0,
                        filter: "blur(0px)",
                    }}
                    transition={{
                        duration: 1,
                        delay: 1.15,
                        ease: premiumEase,
                    }}
                    className="relative mt-9 w-full overflow-hidden border-t border-black/5 py-6 sm:mt-14 sm:py-8 md:mt-16"
                >
                    <div className="pointer-events-none absolute left-0 top-0 z-10 h-full w-12 bg-gradient-to-r from-[#e9e9e9] to-transparent sm:w-24" />
                    <div className="pointer-events-none absolute right-0 top-0 z-10 h-full w-12 bg-gradient-to-l from-[#e9e9e9] to-transparent sm:w-24" />

                    <div className="skill-marquee flex w-max items-center gap-8 sm:gap-14">
                        {[...skillLogos, ...skillLogos].map((skill, index) => {
                            const Icon = skill.icon;

                            return (
                                <motion.div
                                    key={`${skill.name}-${index}`}
                                    initial={{
                                        opacity: 0,
                                        y: 20,
                                        scale: 0.86,
                                    }}
                                    animate={{
                                        opacity: 1,
                                        y: 0,
                                        scale: 1,
                                    }}
                                    transition={{
                                        duration: 0.65,
                                        delay: 1.25 + (index % skillLogos.length) * 0.035,
                                        ease: premiumEase,
                                    }}
                                    className="group flex min-w-[78px] items-center justify-center sm:min-w-[120px]"
                                    title={skill.name}
                                >
                                    <div className="grid h-[42px] w-[42px] place-items-center rounded-xl bg-[#171717] text-white shadow-sm transition duration-300 group-hover:-translate-y-1 group-hover:scale-110 sm:h-[52px] sm:w-[52px]">
                                        <Icon className="text-[22px] sm:text-[28px]" />
                                    </div>
                                </motion.div>
                            );
                        })}
                    </div>
                </motion.div>
            </div>
        </section>
    );
}