"use client";

import { useState } from "react";
import { Playfair_Display } from "next/font/google";
import { motion } from "framer-motion";

const playfair = Playfair_Display({
    subsets: ["latin"],
    weight: ["700", "800", "900"],
    style: ["italic"],
});

const experiences = [
    {
        company: "Spigot Developers",
        role: "Frontend Developer Intern",
        year: "2025",
        text: "Worked on responsive web pages, Figma to React UI conversion, clean layouts, reusable components and frontend improvements.",
        icon1: "💻",
        icon2: "🎨",
        openClass: "lg:left-[4%] lg:top-[170px] lg:-rotate-[18deg] xl:left-[6%]",
        closedClass: "lg:left-1/2 lg:top-[425px] lg:-translate-x-1/2 lg:rotate-[-5deg]",
    },
    {
        company: "Full-Time Job",
        role: "Frontend Developer",
        year: "2025 - Present",
        text: "Working on real client websites with responsive layouts, modern UI sections, clean frontend code and business-focused user experience.",
        icon1: "⚡",
        icon2: "🚀",
        openClass: "lg:left-1/2 lg:top-[72px] lg:-translate-x-1/2 lg:rotate-[0deg]",
        closedClass: "lg:left-1/2 lg:top-[415px] lg:-translate-x-1/2 lg:rotate-[3deg]",
    },
    {
        company: "Freelance Work",
        role: "Web Designer & Frontend Developer",
        year: "2025 - Present",
        text: "Created freelance and live projects including Vancouver Lookout, MindBuild, Sanvicasa Group and Varni Chem Impex with clean UI and responsive design.",
        icon1: "🌐",
        icon2: "🧩",
        openClass: "lg:right-[4%] lg:top-[170px] lg:rotate-[18deg] xl:right-[6%]",
        closedClass: "lg:left-1/2 lg:top-[430px] lg:-translate-x-1/2 lg:rotate-[5deg]",
    },
];

export default function ExperienceShowcase() {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <section
            id="experience"
            className="relative overflow-hidden bg-[#e9e9e9] px-4 py-16 text-[#171717] sm:px-6 sm:py-20 lg:px-10 lg:py-24"
        >
            <div className="mx-auto w-full max-w-[1440px] border-t border-black/10 pt-7 sm:pt-9">
                {/* Top Meta Row */}
                <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-2 sm:gap-4">
                    <div className="flex items-center gap-2 sm:gap-3">
                        <span className="h-3 w-3 rounded-[4px] bg-[#ff412f] sm:h-3.5 sm:w-3.5" />
                        <p className="text-[12px] font-semibold tracking-[-0.03em] text-[#222] sm:text-[18px]">
                            Experience
                        </p>
                    </div>

                    <p className="text-center text-[12px] font-semibold tracking-[-0.03em] text-[#2b2b2b] sm:text-[18px]">
                        (MS — 03)
                    </p>

                    <p className="text-right text-[12px] font-semibold tracking-[-0.03em] text-[#2b2b2b] sm:text-[18px]">
                        2025 - Present
                    </p>
                </div>

                {/* Big Title */}
                {/* <div className="pointer-events-none relative mt-10 h-[92px] overflow-visible sm:mt-14 sm:h-[145px] md:h-[170px] lg:h-[190px]">
                    <h2 className="absolute left-1/2 top-0 w-full -translate-x-1/2 select-none text-center leading-[0.85] tracking-[-0.09em] text-[#111]/70">
                        <span
                            className={`${playfair.className} text-[clamp(3.6rem,14vw,13rem)] font-black italic`}
                        >
                            Work
                        </span>

                        <span className="ml-2 text-[clamp(3.6rem,14vw,13rem)] font-light sm:ml-3">
                            Experience
                        </span>
                    </h2>
                </div> */}
                {/* <div className="pointer-events-none relative mt-10 h-[82px] overflow-visible sm:mt-14 sm:h-[120px] md:h-[145px] lg:h-[165px] xl:h-[180px]">
                    <h2 className="absolute left-1/2 top-0 w-full -translate-x-1/2 select-none text-center leading-[0.9] tracking-[-0.075em] text-[#111]/70">
                        <span
                            className={`${playfair.className} text-[clamp(3rem,10vw,10.5rem)] font-black italic`}
                        >
                            Work
                        </span>

                        <span className="ml-2 text-[clamp(3rem,10vw,10.5rem)] font-light sm:ml-3">
                            Experience
                        </span>
                    </h2>
                </div> */}
                <div className="pointer-events-none relative mt-10 h-[82px] overflow-visible sm:mt-14 sm:h-[120px] md:h-[145px] lg:h-[165px] xl:h-[180px]">
                    <h2 className="absolute left-1/2 top-0 w-full -translate-x-1/2 select-none text-center leading-[0.9] tracking-[-0.075em] text-[#111]/70">
                        <span className="inline-block overflow-hidden pb-2 align-bottom sm:pb-3">
                            <motion.span
                                initial={{
                                    opacity: 0,
                                    y: 60,
                                }}
                                whileInView={{
                                    opacity: 1,
                                    y: 0,
                                }}
                                viewport={{ once: true, amount: 0.45 }}
                                transition={{
                                    duration: 0.75,
                                    delay: 0.05,
                                    ease: [0.16, 1, 0.3, 1],
                                }}
                                className={`${playfair.className} inline-block text-[clamp(3rem,10vw,10.5rem)] font-black italic`}
                            >
                                Work
                            </motion.span>
                        </span>

                        <span className="ml-2 inline-block overflow-hidden pb-2 align-bottom sm:ml-3 sm:pb-3">
                            <motion.span
                                initial={{
                                    opacity: 0,
                                    y: 60,
                                }}
                                whileInView={{
                                    opacity: 1,
                                    y: 0,
                                }}
                                viewport={{ once: true, amount: 0.45 }}
                                transition={{
                                    duration: 0.75,
                                    delay: 0.2,
                                    ease: [0.16, 1, 0.3, 1],
                                }}
                                className="inline-block text-[clamp(3rem,10vw,10.5rem)] font-light"
                            >
                                Experience
                            </motion.span>
                        </span>
                    </h2>
                </div>

                {/* Stage */}
                <div
                    className="relative z-10 -mt-2 min-h-0 lg:-mt-14 lg:min-h-[790px]"
                    onMouseLeave={() => setIsOpen(false)}
                >
                    {/* Cards */}
                    <div className="grid gap-5 md:grid-cols-2 lg:block">
                        {experiences.map((item, index) => (
                            <article
                                key={item.company}
                                className={`relative overflow-hidden rounded-[26px] bg-[#f8f8f8] p-5 shadow-[0_24px_75px_rgba(0,0,0,0.12)] ring-1 ring-black/10 transition-all duration-700 ease-[cubic-bezier(.22,1,.36,1)] hover:-translate-y-2 hover:bg-white sm:rounded-[30px] sm:p-7 lg:absolute lg:h-[255px] lg:w-[290px] xl:w-[340px] 2xl:w-[380px] ${isOpen
                                    ? `${item.openClass} lg:translate-y-0 lg:scale-100 lg:opacity-100`
                                    : `${item.closedClass} lg:translate-y-[55px] lg:scale-[0.56] lg:opacity-0 lg:pointer-events-none`
                                    }`}
                                style={{
                                    zIndex: isOpen ? 20 + index : 1,
                                    transitionDelay: isOpen ? `${index * 70}ms` : "0ms",
                                }}
                            >
                                <div className="pointer-events-none absolute inset-0 opacity-[0.24] [background-image:repeating-linear-gradient(135deg,rgba(0,0,0,0.08)_0px,rgba(0,0,0,0.08)_1px,transparent_1px,transparent_6px)]" />
                                <div className="pointer-events-none absolute -right-16 -top-16 h-40 w-40 rounded-full bg-[#ff412f]/15 blur-2xl" />

                                <div className="relative z-10">
                                    <div className="mb-5 flex items-center justify-between gap-4 sm:mb-6">
                                        <span className="rounded-full bg-white px-4 py-2 text-[12px] font-bold uppercase text-[#ff412f] shadow-sm ring-1 ring-black/5">
                                            {item.year}
                                        </span>

                                        <span className="grid h-10 w-10 place-items-center rounded-full bg-[#171717] text-white transition duration-500 hover:rotate-45 hover:bg-[#ff412f]">
                                            ↗
                                        </span>
                                    </div>

                                    <h3 className="text-[23px] font-black leading-[0.95] tracking-[-0.06em] text-[#171717] sm:text-[30px] lg:text-[26px] xl:text-[28px] 2xl:text-[30px]">
                                        {item.company}
                                    </h3>

                                    <p className="mt-2 text-[13px] font-bold text-[#ff412f]">
                                        {item.role}
                                    </p>

                                    <div className="mt-5 grid grid-cols-[36px_1fr] gap-3">
                                        <div className="grid gap-2">
                                            <span className="grid h-8 w-8 place-items-center rounded-xl bg-white text-[15px] shadow-sm ring-1 ring-black/5">
                                                {item.icon1}
                                            </span>
                                            <span className="grid h-8 w-8 place-items-center rounded-xl bg-white text-[15px] shadow-sm ring-1 ring-black/5">
                                                {item.icon2}
                                            </span>
                                        </div>

                                        <p className="text-[14px] font-medium leading-[1.55] text-[#696969]">
                                            {item.text}
                                        </p>
                                    </div>
                                </div>
                            </article>
                        ))}
                    </div>

                    {/* Folder Hover Target */}
                    <div
                        className="absolute bottom-[45px] left-1/2 z-40 hidden w-[360px] -translate-x-1/2 cursor-pointer lg:block xl:w-[420px]"
                        onMouseEnter={() => setIsOpen(true)}
                        onMouseLeave={() => setIsOpen(false)}
                        onFocus={() => setIsOpen(true)}
                        onBlur={() => setIsOpen(false)}
                        tabIndex={0}
                    >
                        {/* Live Curly Hover Me Arrow */}
                        <div
                            className={`pointer-events-none absolute -right-[8px] top-[-55px] z-50 hidden h-[98px] w-[145px] transition-all duration-500 lg:block xl:-right-[30px] xl:h-[112px] xl:w-[170px] ${isOpen
                                ? "translate-y-2 scale-95 opacity-0"
                                : "translate-y-0 scale-100 opacity-100"
                                }`}
                        >
                            <p className="absolute right-2 top-0 rotate-[-8deg] text-[11px] font-black uppercase tracking-[0.08em] text-[#ff412f] xl:text-[12px]">
                                hover me
                            </p>

                            <svg
                                viewBox="0 0 170 112"
                                className="absolute left-0 top-5 h-full w-full overflow-visible"
                                fill="none"
                                aria-hidden="true"
                            >
                                <path
                                    className="folder-curly-arrow"
                                    d="M150 18C124 13 99 22 101 43C103 65 135 58 124 36C110 8 57 28 35 82"
                                    stroke="#ff412f"
                                    strokeWidth="3"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                />

                                <path
                                    className="folder-arrow-head"
                                    d="M25 70L34 86L50 77"
                                    stroke="#ff412f"
                                    strokeWidth="3"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                />
                            </svg>
                        </div>

                        <div className="relative mx-auto h-[300px] xl:h-[330px]">
                            {/* Folder Shadow */}
                            <div
                                className={`absolute bottom-[24px] left-1/2 h-[34px] w-[280px] -translate-x-1/2 rounded-full bg-black/20 blur-2xl transition-all duration-700 xl:h-[38px] xl:w-[320px] ${isOpen ? "scale-110 opacity-60" : "scale-100 opacity-35"
                                    }`}
                            />

                            {/* Premium Blue Folder */}
                            <div
                                className={`absolute bottom-[38px] left-1/2 h-[250px] w-[320px] -translate-x-1/2 transition-all duration-700 ease-[cubic-bezier(.22,1,.36,1)] xl:h-[285px] xl:w-[360px] ${isOpen ? "-translate-y-4 scale-[1.04]" : "translate-y-0 scale-100"
                                    }`}
                            >
                                <svg
                                    viewBox="0 0 520 450"
                                    className="h-full w-full drop-shadow-[0_24px_55px_rgba(0,0,0,0.18)]"
                                    fill="none"
                                    xmlns="http://www.w3.org/2000/svg"
                                >
                                    <defs>
                                        <linearGradient id="backFolderBlue" x1="260" y1="48" x2="260" y2="330" gradientUnits="userSpaceOnUse">
                                            <stop offset="0" stopColor="#62BDF9" />
                                            <stop offset="1" stopColor="#2389D4" />
                                        </linearGradient>

                                        <linearGradient id="frontFolderBlue" x1="260" y1="178" x2="260" y2="395" gradientUnits="userSpaceOnUse">
                                            <stop offset="0" stopColor="#B8E5FF" />
                                            <stop offset="0.48" stopColor="#7EC4EA" />
                                            <stop offset="1" stopColor="#3F9CD4" />
                                        </linearGradient>

                                        <linearGradient id="paperOne" x1="260" y1="118" x2="260" y2="230" gradientUnits="userSpaceOnUse">
                                            <stop offset="0" stopColor="#FFFFFF" />
                                            <stop offset="1" stopColor="#EFF4F4" />
                                        </linearGradient>

                                        <linearGradient id="paperTwo" x1="260" y1="142" x2="260" y2="255" gradientUnits="userSpaceOnUse">
                                            <stop offset="0" stopColor="#FFFFFF" />
                                            <stop offset="1" stopColor="#E7EEEE" />
                                        </linearGradient>

                                        <filter id="softInnerShadow" x="-20%" y="-20%" width="140%" height="140%">
                                            <feDropShadow dx="0" dy="8" stdDeviation="10" floodColor="#0A5F9A" floodOpacity="0.18" />
                                        </filter>
                                    </defs>

                                    {/* Back folder with tab */}
                                    <path
                                        d="M57 104C57 70 82 45 116 45H183C200 45 211 51 224 61L266 91H419C451 91 476 116 476 148V302C476 333 451 358 420 358H100C76 358 57 339 57 315V104Z"
                                        fill="url(#backFolderBlue)"
                                    />

                                    {/* Back top shine */}
                                    <path
                                        d="M79 101C79 78 96 62 119 62H178C195 62 206 68 219 78L260 108H415C439 108 457 126 457 150V166H79V101Z"
                                        fill="white"
                                        fillOpacity="0.14"
                                    />

                                    {/* Paper back */}
                                    <path
                                        className="transition-all duration-700 ease-[cubic-bezier(.22,1,.36,1)]"
                                        style={{
                                            transformOrigin: "center bottom",
                                            transform: isOpen
                                                ? "translateY(-26px) rotate(-1.5deg)"
                                                : "translateY(0px) rotate(0deg)",
                                        }}
                                        d="M79 153C79 132 96 115 117 115H402C424 115 441 132 441 153V300H79V153Z"
                                        fill="url(#paperOne)"
                                        filter="url(#softInnerShadow)"
                                    />

                                    {/* Paper front */}
                                    <path
                                        className="transition-all duration-700 ease-[cubic-bezier(.22,1,.36,1)]"
                                        style={{
                                            transformOrigin: "center bottom",
                                            transform: isOpen
                                                ? "translateY(-14px) rotate(1.5deg)"
                                                : "translateY(0px) rotate(0deg)",
                                        }}
                                        d="M91 174C91 153 108 136 129 136H390C412 136 429 153 429 174V309H91V174Z"
                                        fill="url(#paperTwo)"
                                        filter="url(#softInnerShadow)"
                                    />

                                    {/* Front folder */}
                                    <path
                                        className="transition-all duration-700 ease-[cubic-bezier(.22,1,.36,1)]"
                                        style={{
                                            transformOrigin: "center top",
                                            transform: isOpen
                                                ? "translateY(14px) scaleY(0.96)"
                                                : "translateY(0px) scaleY(1)",
                                        }}
                                        d="M53 204C53 180 72 161 96 161H424C448 161 467 180 467 204V335C467 374 436 405 397 405H123C84 405 53 374 53 335V204Z"
                                        fill="url(#frontFolderBlue)"
                                    />

                                    {/* Front gloss */}
                                    <path
                                        d="M72 200C72 187 83 176 96 176H424C437 176 448 187 448 200V230H72V200Z"
                                        fill="white"
                                        fillOpacity="0.20"
                                    />

                                    {/* Left shine */}
                                    <path
                                        d="M54 201C54 179 72 161 94 161H178C117 223 98 302 103 393C73 383 53 354 53 321V204C53 203 53 202 54 201Z"
                                        fill="white"
                                        fillOpacity="0.16"
                                    />

                                    {/* Bottom label */}
                                    <text
                                        x="260"
                                        y="355"
                                        textAnchor="middle"
                                        fontSize="31"
                                        fontWeight="900"
                                        letterSpacing="-1"
                                        fill="#BDEEFF"
                                        opacity="0.85"
                                    >
                                        2025 - Present
                                    </text>
                                </svg>
                            </div>

                            {/* Work Text */}
                            <h3
                                className={`absolute bottom-[-18px] left-1/2 -translate-x-1/2 text-center text-[42px] font-black tracking-[-0.07em] text-[#171717] transition-all duration-500 ${isOpen ? "translate-y-1 opacity-70" : "translate-y-0 opacity-100"
                                    }`}
                            >
                                {/* Work */}
                            </h3>
                        </div>
                    </div>

                    <style>{`
                        .folder-curly-arrow {
                            stroke-dasharray: 195;
                            stroke-dashoffset: 195;
                            animation: folderArrowDraw 1.8s ease-in-out infinite;
                        }

                        .folder-arrow-head {
                            opacity: 0;
                            animation: folderArrowHead 1.8s ease-in-out infinite;
                        }

                        @keyframes folderArrowDraw {
                            0% {
                                stroke-dashoffset: 195;
                                opacity: 0;
                            }

                            18% {
                                opacity: 1;
                            }

                            70% {
                                stroke-dashoffset: 0;
                                opacity: 1;
                            }

                            100% {
                                stroke-dashoffset: 0;
                                opacity: 0;
                            }
                        }

                        @keyframes folderArrowHead {
                            0%, 55% {
                                opacity: 0;
                                transform: translate(5px, -5px);
                            }

                            70% {
                                opacity: 1;
                                transform: translate(0, 0);
                            }

                            100% {
                                opacity: 0;
                                transform: translate(0, 0);
                            }
                        }
                    `}</style>
                </div>
            </div>
        </section>
    );
}