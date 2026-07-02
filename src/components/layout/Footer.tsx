// "use client";

// import { useEffect, useState } from "react";
// import { Playfair_Display } from "next/font/google";

// const playfair = Playfair_Display({
//     subsets: ["latin"],
//     weight: ["700", "800", "900"],
//     style: ["italic"],
// });

// const EMAIL = "mohitsolanki2509@gmail.com";
// const LINKEDIN_URL = "https://www.linkedin.com/in/mohitjsolanki/";
// const GITHUB_URL = "https://github.com/MohitSolanki09";
// const RESUME_URL = "/resume/Mohit_Solanki_Resume.pdf";
// const PHONE = "+917436080536";


// export default function Footer() {
//     const [copied, setCopied] = useState(false);
//     const [time, setTime] = useState("");

//     useEffect(() => {
//         const updateTime = () => {
//             const now = new Date();
//             setTime(
//                 now.toLocaleTimeString("en-IN", {
//                     hour: "numeric",
//                     minute: "2-digit",
//                     second: "2-digit",
//                     hour12: true,
//                 })
//             );
//         };

//         updateTime();
//         const timer = setInterval(updateTime, 1000);

//         return () => clearInterval(timer);
//     }, []);

//     const copyEmail = async () => {
//         try {
//             await navigator.clipboard.writeText(EMAIL);
//             setCopied(true);

//             setTimeout(() => {
//                 setCopied(false);
//             }, 1600);
//         } catch {
//             setCopied(false);
//         }
//     };
//     const scrollToTop = () => {
//         window.scrollTo({
//             top: 0,
//             behavior: "smooth",
//         });
//     };

//     return (
//         <footer
//             id="contact"
//             className="relative overflow-hidden bg-[#f3f3f3] px-4 py-16 text-[#111] sm:px-6 lg:px-10 lg:py-20"
//         >
//             {/* Premium Pattern */}
//             <div className="pointer-events-none absolute inset-0 opacity-[0.28] [background-image:repeating-linear-gradient(135deg,rgba(0,0,0,0.08)_0px,rgba(0,0,0,0.08)_1px,transparent_1px,transparent_6px)]" />

//             {/* Soft Glow */}
//             <div className="pointer-events-none absolute -left-24 top-10 h-72 w-72 rounded-full bg-[#ff412f]/10 blur-[90px]" />
//             <div className="pointer-events-none absolute -right-24 bottom-10 h-80 w-80 rounded-full bg-black/5 blur-[90px]" />

//             <div className="relative z-10 mx-auto w-full max-w-[1440px]">
//                 <div className="grid gap-12 lg:grid-cols-[1fr_390px] lg:items-start">
//                     {/* Left Content */}
//                     <div>
//                         <div className="mb-7 inline-flex items-center gap-3 rounded-full border border-black/10 bg-white/50 px-4 py-2 shadow-sm backdrop-blur-sm">
//                             <span className="h-2.5 w-2.5 rounded-[3px] bg-[#ff412f]" />
//                             <span className="text-[13px] font-bold uppercase tracking-[0.22em] text-black/55">
//                                 Let&apos;s Connect
//                             </span>
//                         </div>

//                         <h2 className="text-[clamp(3.4rem,8vw,7.4rem)] font-light leading-[0.9] tracking-[-0.085em] text-[#111]/45">
//                             Stay{" "}
//                             <span
//                                 className={`${playfair.className} font-black italic text-[#111]/35`}
//                             >
//                                 connected®
//                             </span>
//                         </h2>

//                         <a
//                             href={`mailto:${EMAIL}`}
//                             className="mt-4 block w-fit text-[clamp(2rem,4.3vw,4rem)] font-black leading-none tracking-[-0.085em] text-black transition duration-300 hover:text-[#ff412f]"
//                         >
//                             {EMAIL}
//                         </a>

//                         <p className="mt-9 max-w-[540px] text-[16px] font-medium leading-[1.65] text-[#4b5563] sm:text-[18px]">
//                             Crafted with creativity and passion. Let&apos;s build clean,
//                             responsive and meaningful frontend experiences together.
//                         </p>

//                         {/* Buttons */}
//                         <div className="mt-10 flex flex-wrap items-center gap-4">
//                             <button
//                                 type="button"
//                                 onClick={copyEmail}
//                                 className="group inline-flex h-[58px] items-center gap-4 rounded-[14px] border border-black/70 bg-white/35 px-7 text-[17px] font-semibold text-black shadow-sm backdrop-blur-sm transition hover:-translate-y-1 hover:bg-black hover:text-white"
//                             >
//                                 {copied ? "Copied!" : "Copy Email"}

//                                 <svg
//                                     width="22"
//                                     height="22"
//                                     viewBox="0 0 24 24"
//                                     fill="none"
//                                     aria-hidden="true"
//                                     className="transition group-hover:scale-110"
//                                 >
//                                     <path
//                                         d="M8 8H5.8C4.8 8 4 8.8 4 9.8v8.4C4 19.2 4.8 20 5.8 20h8.4c1 0 1.8-.8 1.8-1.8V16"
//                                         stroke="currentColor"
//                                         strokeWidth="1.8"
//                                     />
//                                     <path
//                                         d="M10 4h8.2c1 0 1.8.8 1.8 1.8V14h-10V4Z"
//                                         stroke="currentColor"
//                                         strokeWidth="1.8"
//                                     />
//                                 </svg>
//                             </button>

//                             <a
//                                 href={RESUME_URL}
//                                 target="_blank"
//                                 rel="noreferrer"
//                                 className="inline-flex h-[58px] items-center gap-3 rounded-full border border-black/70 bg-white/35 px-7 text-[17px] font-semibold text-black shadow-sm backdrop-blur-sm transition hover:-translate-y-1 hover:bg-black hover:text-white"
//                             >
//                                 View Resume
//                                 <span className="text-[20px]">↗</span>
//                             </a>

//                             <a
//                                 href={LINKEDIN_URL}
//                                 target="_blank"
//                                 rel="noreferrer"
//                                 aria-label="LinkedIn Profile"
//                                 className="grid h-[54px] w-[54px] place-items-center rounded-[14px] bg-black text-white shadow-sm transition hover:-translate-y-1 hover:bg-[#ff412f]"
//                             >
//                                 <svg
//                                     width="29"
//                                     height="29"
//                                     viewBox="0 0 24 24"
//                                     fill="currentColor"
//                                     aria-hidden="true"
//                                 >
//                                     <path d="M4.98 3.5C4.98 4.88 3.87 6 2.5 6S0 4.88 0 3.5 1.12 1 2.5 1s2.48 1.12 2.48 2.5ZM.3 8h4.4v15H.3V8Zm7.3 0h4.22v2.05h.06c.59-1.12 2.03-2.3 4.18-2.3 4.47 0 5.3 2.94 5.3 6.76V23h-4.4v-7.52c0-1.79-.03-4.1-2.5-4.1-2.5 0-2.88 1.95-2.88 3.97V23h-4.4V8Z" />
//                                 </svg>
//                             </a>
//                         </div>
//                     </div>

//                     {/* Right Modern Card */}
//                     <div className="relative rounded-[34px] border border-black/10 bg-white/45 p-6 shadow-[0_24px_80px_rgba(0,0,0,0.08)] backdrop-blur-md">
//                         <div className="pointer-events-none absolute inset-0 rounded-[34px] bg-[radial-gradient(circle_at_top_right,rgba(255,65,47,0.14),transparent_38%)]" />

//                         <div className="relative z-10 flex items-start justify-between gap-6">
//                             <div>
//                                 <p className="text-[13px] font-bold uppercase tracking-[0.25em] text-[#ff412f]">
//                                     Available For Work
//                                 </p>

//                                 <p className="mt-5 max-w-[240px] text-[15px] font-medium leading-[1.6] text-[#666]">
//                                     Open for frontend roles, freelance projects and clean
//                                     website builds.
//                                 </p>
//                             </div>

//                             <MascotHover />
//                         </div>

//                         <div className="relative z-10 mt-6 rounded-2xl bg-[#efefef] px-5 py-4">
//                             <p className={`${playfair.className} text-[18px] italic text-[#777]`}>
//                                 {time}
//                             </p>
//                             <p className="mt-1 text-[13px] font-bold uppercase tracking-[0.18em] text-black/35">
//                                 Local Time
//                             </p>
//                         </div>
//                     </div>
//                 </div>

//                 {/* Bottom CTA Row */}
//                 <div className="mt-12 flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
//                     <a
//                         href={`tel:${PHONE}`}
//                         aria-label="Call Mohit Solanki"
//                         className="group relative inline-flex h-[64px] w-[215px] items-center overflow-hidden rounded-full border border-black/10 bg-white/70 px-3 text-[17px] font-bold text-black shadow-[0_18px_55px_rgba(0,0,0,0.08)] backdrop-blur-md transition-all duration-500 hover:-translate-y-1 hover:border-[#ff412f]/30 hover:bg-black hover:text-white hover:shadow-[0_26px_75px_rgba(0,0,0,0.16)]"
//                     >
//                         <span className="absolute left-3 top-1/2 h-[50px] w-[50px] -translate-y-1/2 rounded-full bg-[#ff412f] transition-all duration-700 ease-[cubic-bezier(.22,1,.36,1)] group-hover:left-[calc(100%-58px)] group-hover:scale-[0.92]" />

//                         <span className="relative z-20 grid h-[50px] w-[50px] place-items-center rounded-full text-[25px] text-white transition-all duration-700 ease-[cubic-bezier(.22,1,.36,1)] group-hover:translate-x-[145px] ">
//                             →
//                         </span>

//                         <span className="relative z-10 ml-4 transition-all duration-700 ease-[cubic-bezier(.22,1,.36,1)] group-hover:-translate-x-[42px]">
//                             Contact Now
//                         </span>

//                     </a>

//                     <button
//                         type="button"
//                         onClick={scrollToTop}
//                         className="group inline-flex w-fit items-center gap-3 text-[18px] font-semibold text-black transition hover:text-[#ff412f]"
//                     >
//                         Back to top
//                         <span className="text-[22px] transition group-hover:-translate-y-1">
//                             ↑
//                         </span>
//                     </button>
//                 </div>
//             </div>
//         </footer>
//     );
// }

// function MascotHover() {
//     return (
//         <div className="group relative grid h-[92px] w-[92px] shrink-0 cursor-pointer place-items-center rounded-[28px] bg-[#f2f2f2] shadow-[inset_0_1px_0_rgba(255,255,255,0.9),0_18px_45px_rgba(0,0,0,0.10)] ring-1 ring-black/10 transition-all duration-500 hover:-translate-y-1 hover:bg-white hover:shadow-[0_24px_60px_rgba(0,0,0,0.14)]">
//             {/* Hover Me Curly Arrow - Fixed Position */}
//             <div className="pointer-events-none absolute -left-[92px] -top-[80px] z-30 hidden h-[78px] w-[118px] sm:block">
//                 <p className="absolute left-0 top-0 rotate-[-8deg] text-[12px] font-black uppercase tracking-[0.08em] text-[#ff412f]">
//                     hover me
//                 </p>

//                 <svg
//                     viewBox="0 0 118 78"
//                     className="absolute left-4 top-4 h-full w-full overflow-visible"
//                     fill="none"
//                     aria-hidden="true"
//                 >
//                     <path
//                         className="mascot-curly-arrow"
//                         d="M16 20C38 8 62 12 63 30C64 47 42 48 43 34C44 16 82 20 99 54"
//                         stroke="#ff412f"
//                         strokeWidth="3"
//                         strokeLinecap="round"
//                         strokeLinejoin="round"
//                     />

//                     <path
//                         className="mascot-arrow-head"
//                         d="M88 51L101 57L102 43"
//                         stroke="#ff412f"
//                         strokeWidth="3"
//                         strokeLinecap="round"
//                         strokeLinejoin="round"
//                     />
//                 </svg>
//             </div>

//             {/* Normal Sleep Face */}
//             <div className="absolute grid h-[62px] w-[62px] place-items-center rounded-[20px] bg-[#fafafa] transition-all duration-500 group-hover:scale-90 group-hover:opacity-0">
//                 <svg
//                     viewBox="0 0 80 80"
//                     className="h-[48px] w-[48px]"
//                     aria-hidden="true"
//                 >
//                     <rect x="14" y="10" width="52" height="52" rx="16" fill="#F7F7F7" />

//                     <path
//                         d="M27 38C29.5 42 34.5 42 37 38"
//                         stroke="#111"
//                         strokeWidth="3"
//                         strokeLinecap="round"
//                         fill="none"
//                     />

//                     <path
//                         d="M43 38C45.5 42 50.5 42 53 38"
//                         stroke="#111"
//                         strokeWidth="3"
//                         strokeLinecap="round"
//                         fill="none"
//                     />

//                     <path
//                         d="M34 50C38 53 43 53 47 50"
//                         stroke="#111"
//                         strokeWidth="2.5"
//                         strokeLinecap="round"
//                         fill="none"
//                     />
//                 </svg>
//             </div>

//             {/* Hover Sunglasses Face */}
//             <div className="absolute grid h-[62px] w-[62px] scale-95 place-items-center rounded-[20px] bg-[#fafafa] opacity-0 transition-all duration-500 group-hover:scale-100 group-hover:opacity-100">
//                 <svg
//                     viewBox="0 0 80 80"
//                     className="h-[48px] w-[48px]"
//                     aria-hidden="true"
//                 >
//                     <rect x="14" y="10" width="52" height="52" rx="16" fill="#F7F7F7" />

//                     <path
//                         d="M20 29L36 32L32 42L22 41L18 32C17.5 30.4 18.4 28.8 20 29Z"
//                         fill="#111"
//                     />

//                     <path
//                         d="M60 29L44 32L48 42L58 41L62 32C62.5 30.4 61.6 28.8 60 29Z"
//                         fill="#111"
//                     />

//                     <path
//                         d="M35 34H45"
//                         stroke="#111"
//                         strokeWidth="3"
//                         strokeLinecap="round"
//                     />

//                     <path
//                         d="M34 52C38 55 43 55 47 52"
//                         stroke="#111"
//                         strokeWidth="2.8"
//                         strokeLinecap="round"
//                         fill="none"
//                     />
//                 </svg>
//             </div>

//             {/* Hover Glow */}
//             <span className="pointer-events-none absolute inset-0 rounded-[28px] bg-[radial-gradient(circle_at_top_right,rgba(255,65,47,0.20),transparent_48%)] opacity-0 transition duration-500 group-hover:opacity-100" />

//             <style>{`
//                 .mascot-curly-arrow {
//                     stroke-dasharray: 170;
//                     stroke-dashoffset: 170;
//                     animation: mascotArrowDraw 1.8s ease-in-out infinite;
//                 }

//                 .mascot-arrow-head {
//                     opacity: 0;
//                     animation: mascotArrowHead 1.8s ease-in-out infinite;
//                 }

//                 @keyframes mascotArrowDraw {
//                     0% {
//                         stroke-dashoffset: 170;
//                         opacity: 0;
//                     }
//                     18% {
//                         opacity: 1;
//                     }
//                     70% {
//                         stroke-dashoffset: 0;
//                         opacity: 1;
//                     }
//                     100% {
//                         stroke-dashoffset: 0;
//                         opacity: 0;
//                     }
//                 }

//                 @keyframes mascotArrowHead {
//                     0%, 55% {
//                         opacity: 0;
//                         transform: translate(-3px, -3px);
//                     }
//                     70% {
//                         opacity: 1;
//                         transform: translate(0, 0);
//                     }
//                     100% {
//                         opacity: 0;
//                         transform: translate(0, 0);
//                     }
//                 }
//             `}</style>
//         </div>
//     );
// }














"use client";

import { useEffect, useState } from "react";
import { Playfair_Display } from "next/font/google";

const playfair = Playfair_Display({
    subsets: ["latin"],
    weight: ["700", "800", "900"],
    style: ["italic"],
});

const EMAIL = "mohitsolanki2509@gmail.com";
const LINKEDIN_URL = "https://www.linkedin.com/in/mohitjsolanki/";
const GITHUB_URL = "https://github.com/MohitSolanki09";
const RESUME_URL = "/resume/MohitSolankiResume.pdf";
const PHONE = "+917436080536";

export default function Footer() {
    const [copied, setCopied] = useState(false);
    const [time, setTime] = useState("");

    useEffect(() => {
        const updateTime = () => {
            const now = new Date();
            setTime(
                now.toLocaleTimeString("en-IN", {
                    hour: "numeric",
                    minute: "2-digit",
                    second: "2-digit",
                    hour12: true,
                })
            );
        };

        updateTime();
        const timer = setInterval(updateTime, 1000);

        return () => clearInterval(timer);
    }, []);

    const copyEmail = async () => {
        try {
            await navigator.clipboard.writeText(EMAIL);
            setCopied(true);

            setTimeout(() => {
                setCopied(false);
            }, 1600);
        } catch {
            setCopied(false);
        }
    };

    const scrollToTop = () => {
        window.scrollTo({
            top: 0,
            behavior: "smooth",
        });
    };

    return (
        <footer
            id="contact"
            className="relative overflow-hidden bg-[#f3f3f3] px-4 py-14 text-[#111] sm:px-6 sm:py-16 lg:px-10 lg:py-20"
        >
            {/* Premium Pattern */}
            <div className="pointer-events-none absolute inset-0 opacity-[0.28] [background-image:repeating-linear-gradient(135deg,rgba(0,0,0,0.08)_0px,rgba(0,0,0,0.08)_1px,transparent_1px,transparent_6px)]" />

            {/* Soft Glow */}
            <div className="pointer-events-none absolute -left-24 top-10 h-72 w-72 rounded-full bg-[#ff412f]/10 blur-[90px]" />
            <div className="pointer-events-none absolute -right-24 bottom-10 h-80 w-80 rounded-full bg-black/5 blur-[90px]" />

            <div className="relative z-10 mx-auto w-full max-w-[1440px]">
                {/* <div className="grid gap-9 lg:grid-cols-[1fr_390px] lg:items-start lg:gap-12"> */}
                <div className="grid gap-8 lg:grid-cols-[1fr_390px] lg:items-start lg:gap-12">
                    {/* Left Content */}
                    <div className="min-w-0">
                        <div className="mb-6 inline-flex items-center gap-3 rounded-full border border-black/10 bg-white/50 px-4 py-2 shadow-sm backdrop-blur-sm sm:mb-7">
                            <span className="h-2.5 w-2.5 rounded-[3px] bg-[#ff412f]" />
                            <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-black/55 sm:text-[13px] sm:tracking-[0.22em]">
                                Let&apos;s Connect
                            </span>
                        </div>

                        {/* <h2 className="text-[clamp(3rem,14vw,7.4rem)] font-light leading-[0.9] tracking-[-0.085em] text-[#111]/45 sm:text-[clamp(3.4rem,8vw,7.4rem)]"> */}
                        <h2 className="text-[clamp(2.7rem,12vw,7.4rem)] font-light leading-[0.92] tracking-[-0.07em] text-[#111]/45 sm:text-[clamp(3.4rem,8vw,7.4rem)] sm:tracking-[-0.085em]">
                            Stay{" "}
                            <span
                                className={`${playfair.className} font-black italic text-[#111]/35`}
                            >
                                connected®
                            </span>
                        </h2>

                        {/* <a
                            href={`mailto:${EMAIL}`}
                            className="mt-4 block w-fit max-w-full break-all text-[clamp(1.55rem,8vw,4rem)] font-black leading-[0.95] tracking-[-0.085em] text-black transition duration-300 hover:text-[#ff412f] sm:break-normal sm:text-[clamp(2rem,4.3vw,4rem)]"
                        >
                            {EMAIL}
                        </a> */}
                        {/* <a
                            href={`mailto:${EMAIL}`}
                            className="mt-4 block max-w-full break-all text-[clamp(1.1rem,6.8vw,2.2rem)] font-black leading-[1.02] tracking-[-0.05em] text-black transition duration-300 hover:text-[#ff412f] sm:text-[clamp(1.8rem,4.2vw,4rem)] sm:tracking-[-0.075em]"
                        >
                            {EMAIL}
                        </a> */}

                        <a
                            href={`mailto:${EMAIL}`}
                            className="mt-4 block max-w-full overflow-hidden text-ellipsis whitespace-nowrap text-[clamp(1.05rem,5.2vw,1.55rem)] font-black leading-[1.02] tracking-[-0.055em] text-black transition duration-300 hover:text-[#ff412f] sm:text-[clamp(1.8rem,4.2vw,4rem)] sm:tracking-[-0.075em]"
                        >
                            {EMAIL}
                        </a>

                        {/* <p className="mt-7 max-w-[540px] text-[15px] font-medium leading-[1.65] text-[#4b5563] sm:mt-9 sm:text-[18px]"> */}
                        <p className="mt-6 max-w-[540px] text-[14px] font-medium leading-[1.75] text-[#4b5563] sm:mt-9 sm:text-[18px]">
                            Crafted with creativity and passion. Let&apos;s build clean,
                            responsive and meaningful frontend experiences together.
                        </p>

                        {/* Buttons */}
                        {/* <div className="mt-8 flex flex-wrap items-center gap-3 sm:mt-10 sm:gap-4"> */}
                        <div className="mt-8 flex flex-col gap-3 sm:mt-10 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
                            {/* <button
                                type="button"
                                onClick={copyEmail}
                                className="group inline-flex h-[52px] items-center gap-3 rounded-[14px] border border-black/70 bg-white/35 px-5 text-[15px] font-semibold text-black shadow-sm backdrop-blur-sm transition hover:-translate-y-1 hover:bg-black hover:text-white sm:h-[58px] sm:gap-4 sm:px-7 sm:text-[17px]"
                            > */}
                            <button
                                type="button"
                                onClick={copyEmail}
                                className="group inline-flex h-[52px] w-full items-center justify-center gap-3 rounded-[14px] border border-black/70 bg-white/35 px-5 text-[15px] font-semibold text-black shadow-sm backdrop-blur-sm transition hover:-translate-y-1 hover:bg-black hover:text-white sm:h-[58px] sm:w-auto sm:gap-4 sm:px-7 sm:text-[17px]"
                            >
                                {copied ? "Copied!" : "Copy Email"}

                                <svg
                                    width="22"
                                    height="22"
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    aria-hidden="true"
                                    className="transition group-hover:scale-110"
                                >
                                    <path
                                        d="M8 8H5.8C4.8 8 4 8.8 4 9.8v8.4C4 19.2 4.8 20 5.8 20h8.4c1 0 1.8-.8 1.8-1.8V16"
                                        stroke="currentColor"
                                        strokeWidth="1.8"
                                    />
                                    <path
                                        d="M10 4h8.2c1 0 1.8.8 1.8 1.8V14h-10V4Z"
                                        stroke="currentColor"
                                        strokeWidth="1.8"
                                    />
                                </svg>
                            </button>

                            {/* <a
                                href={RESUME_URL}
                                target="_blank"
                                rel="noreferrer"
                                className="inline-flex h-[52px] items-center gap-3 rounded-full border border-black/70 bg-white/35 px-5 text-[15px] font-semibold text-black shadow-sm backdrop-blur-sm transition hover:-translate-y-1 hover:bg-black hover:text-white sm:h-[58px] sm:px-7 sm:text-[17px]"
                            > */}
                            <a
                                href={RESUME_URL}
                                target="_blank"
                                rel="noreferrer"
                                className="inline-flex h-[52px] w-full items-center justify-center gap-3 rounded-full border border-black/70 bg-white/35 px-5 text-[15px] font-semibold text-black shadow-sm backdrop-blur-sm transition hover:-translate-y-1 hover:bg-black hover:text-white sm:h-[58px] sm:w-auto sm:px-7 sm:text-[17px]"
                            >
                                View Resume
                                <span className="text-[20px]">↗</span>
                            </a>

                            {/* <a
                                href={LINKEDIN_URL}
                                target="_blank"
                                rel="noreferrer"
                                aria-label="LinkedIn Profile"
                                className="grid h-[50px] w-[50px] place-items-center rounded-[14px] bg-black text-white shadow-sm transition hover:-translate-y-1 hover:bg-[#ff412f] sm:h-[54px] sm:w-[54px]"
                            > */}
                            <a
                                href={LINKEDIN_URL}
                                target="_blank"
                                rel="noreferrer"
                                aria-label="LinkedIn Profile"
                                className="grid h-[50px] w-[50px] shrink-0 place-items-center rounded-[14px] bg-black text-white shadow-sm transition hover:-translate-y-1 hover:bg-[#ff412f] sm:h-[54px] sm:w-[54px]"
                            >
                                <svg
                                    width="27"
                                    height="27"
                                    viewBox="0 0 24 24"
                                    fill="currentColor"
                                    aria-hidden="true"
                                    className="sm:h-[29px] sm:w-[29px]"
                                >
                                    <path d="M4.98 3.5C4.98 4.88 3.87 6 2.5 6S0 4.88 0 3.5 1.12 1 2.5 1s2.48 1.12 2.48 2.5ZM.3 8h4.4v15H.3V8Zm7.3 0h4.22v2.05h.06c.59-1.12 2.03-2.3 4.18-2.3 4.47 0 5.3 2.94 5.3 6.76V23h-4.4v-7.52c0-1.79-.03-4.1-2.5-4.1-2.5 0-2.88 1.95-2.88 3.97V23h-4.4V8Z" />
                                </svg>
                            </a>
                        </div>
                    </div>

                    {/* Right Modern Card */}
                    <div className="relative rounded-[28px] border border-black/10 bg-white/45 p-5 shadow-[0_24px_80px_rgba(0,0,0,0.08)] backdrop-blur-md sm:rounded-[34px] sm:p-6">
                        <div className="pointer-events-none absolute inset-0 rounded-[28px] bg-[radial-gradient(circle_at_top_right,rgba(255,65,47,0.14),transparent_38%)] sm:rounded-[34px]" />

                        <div className="relative z-10 flex items-start justify-between gap-4 sm:gap-6">
                            <div className="min-w-0">
                                <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#ff412f] sm:text-[13px] sm:tracking-[0.25em]">
                                    Available For Work
                                </p>

                                <p className="mt-4 max-w-[240px] text-[14px] font-medium leading-[1.6] text-[#666] sm:mt-5 sm:text-[15px]">
                                    Open for frontend roles, freelance projects and clean
                                    website builds.
                                </p>
                            </div>

                            <MascotHover />
                        </div>

                        <div className="relative z-10 mt-5 rounded-2xl bg-[#efefef] px-5 py-4 sm:mt-6">
                            <p className={`${playfair.className} text-[17px] italic text-[#777] sm:text-[18px]`}>
                                {time}
                            </p>
                            <p className="mt-1 text-[12px] font-bold uppercase tracking-[0.18em] text-black/35 sm:text-[13px]">
                                Local Time
                            </p>
                        </div>
                    </div>
                </div>

                {/* Bottom CTA Row */}
                <div className="mt-10 flex flex-col gap-6 sm:mt-12 sm:flex-row sm:items-center sm:justify-between">
                    <a
                        href={`tel:${PHONE}`}
                        aria-label="Call Mohit Solanki"
                        className="group relative inline-flex h-[60px] w-[205px] items-center overflow-hidden rounded-full border border-black/10 bg-white/70 px-3 text-[16px] font-bold text-black shadow-[0_18px_55px_rgba(0,0,0,0.08)] backdrop-blur-md transition-all duration-500 hover:-translate-y-1 hover:border-[#ff412f]/30 hover:bg-black hover:text-white hover:shadow-[0_26px_75px_rgba(0,0,0,0.16)] sm:h-[64px] sm:w-[215px] sm:text-[17px]"
                    >
                        <span className="absolute left-3 top-1/2 h-[46px] w-[46px] -translate-y-1/2 rounded-full bg-[#ff412f] transition-all duration-700 ease-[cubic-bezier(.22,1,.36,1)] group-hover:left-[calc(100%-54px)] group-hover:scale-[0.92] sm:h-[50px] sm:w-[50px] sm:group-hover:left-[calc(100%-58px)]" />

                        <span className="relative z-20 grid h-[46px] w-[46px] place-items-center rounded-full text-[24px] text-white transition-all duration-700 ease-[cubic-bezier(.22,1,.36,1)] group-hover:translate-x-[137px] sm:h-[50px] sm:w-[50px] sm:text-[25px] sm:group-hover:translate-x-[145px]">
                            →
                        </span>

                        <span className="relative z-10 ml-4 transition-all duration-700 ease-[cubic-bezier(.22,1,.36,1)] group-hover:-translate-x-[38px] sm:group-hover:-translate-x-[42px]">
                            Contact Now
                        </span>
                    </a>

                    <button
                        type="button"
                        onClick={scrollToTop}
                        className="group inline-flex w-fit items-center gap-3 text-[17px] font-semibold text-black transition hover:text-[#ff412f] sm:text-[18px]"
                    >
                        Back to top
                        <span className="text-[22px] transition group-hover:-translate-y-1">
                            ↑
                        </span>
                    </button>
                </div>
            </div>
        </footer>
    );
}

function MascotHover() {
    return (
        <div className="group relative grid h-[74px] w-[74px] shrink-0 cursor-pointer place-items-center rounded-[22px] bg-[#f2f2f2] shadow-[inset_0_1px_0_rgba(255,255,255,0.9),0_18px_45px_rgba(0,0,0,0.10)] ring-1 ring-black/10 transition-all duration-500 hover:-translate-y-1 hover:bg-white hover:shadow-[0_24px_60px_rgba(0,0,0,0.14)] sm:h-[92px] sm:w-[92px] sm:rounded-[28px]">
            {/* Hover Me Curly Arrow - Fixed Position */}
            <div className="pointer-events-none absolute -left-[92px] -top-[80px] z-30 hidden h-[78px] w-[118px] sm:block">
                <p className="absolute left-0 top-0 rotate-[-8deg] text-[12px] font-black uppercase tracking-[0.08em] text-[#ff412f]">
                    hover me
                </p>

                <svg
                    viewBox="0 0 118 78"
                    className="absolute left-4 top-4 h-full w-full overflow-visible"
                    fill="none"
                    aria-hidden="true"
                >
                    <path
                        className="mascot-curly-arrow"
                        d="M16 20C38 8 62 12 63 30C64 47 42 48 43 34C44 16 82 20 99 54"
                        stroke="#ff412f"
                        strokeWidth="3"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                    />

                    <path
                        className="mascot-arrow-head"
                        d="M88 51L101 57L102 43"
                        stroke="#ff412f"
                        strokeWidth="3"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                    />
                </svg>
            </div>

            {/* Normal Sleep Face */}
            <div className="absolute grid h-[52px] w-[52px] place-items-center rounded-[18px] bg-[#fafafa] transition-all duration-500 group-hover:scale-90 group-hover:opacity-0 sm:h-[62px] sm:w-[62px] sm:rounded-[20px]">
                <svg
                    viewBox="0 0 80 80"
                    className="h-[42px] w-[42px] sm:h-[48px] sm:w-[48px]"
                    aria-hidden="true"
                >
                    <rect x="14" y="10" width="52" height="52" rx="16" fill="#F7F7F7" />

                    <path
                        d="M27 38C29.5 42 34.5 42 37 38"
                        stroke="#111"
                        strokeWidth="3"
                        strokeLinecap="round"
                        fill="none"
                    />

                    <path
                        d="M43 38C45.5 42 50.5 42 53 38"
                        stroke="#111"
                        strokeWidth="3"
                        strokeLinecap="round"
                        fill="none"
                    />

                    <path
                        d="M34 50C38 53 43 53 47 50"
                        stroke="#111"
                        strokeWidth="2.5"
                        strokeLinecap="round"
                        fill="none"
                    />
                </svg>
            </div>

            {/* Hover Sunglasses Face */}
            <div className="absolute grid h-[52px] w-[52px] scale-95 place-items-center rounded-[18px] bg-[#fafafa] opacity-0 transition-all duration-500 group-hover:scale-100 group-hover:opacity-100 sm:h-[62px] sm:w-[62px] sm:rounded-[20px]">
                <svg
                    viewBox="0 0 80 80"
                    className="h-[42px] w-[42px] sm:h-[48px] sm:w-[48px]"
                    aria-hidden="true"
                >
                    <rect x="14" y="10" width="52" height="52" rx="16" fill="#F7F7F7" />

                    <path
                        d="M20 29L36 32L32 42L22 41L18 32C17.5 30.4 18.4 28.8 20 29Z"
                        fill="#111"
                    />

                    <path
                        d="M60 29L44 32L48 42L58 41L62 32C62.5 30.4 61.6 28.8 60 29Z"
                        fill="#111"
                    />

                    <path
                        d="M35 34H45"
                        stroke="#111"
                        strokeWidth="3"
                        strokeLinecap="round"
                    />

                    <path
                        d="M34 52C38 55 43 55 47 52"
                        stroke="#111"
                        strokeWidth="2.8"
                        strokeLinecap="round"
                        fill="none"
                    />
                </svg>
            </div>

            {/* Hover Glow */}
            <span className="pointer-events-none absolute inset-0 rounded-[22px] bg-[radial-gradient(circle_at_top_right,rgba(255,65,47,0.20),transparent_48%)] opacity-0 transition duration-500 group-hover:opacity-100 sm:rounded-[28px]" />

            <style>{`
                .mascot-curly-arrow {
                    stroke-dasharray: 170;
                    stroke-dashoffset: 170;
                    animation: mascotArrowDraw 1.8s ease-in-out infinite;
                }

                .mascot-arrow-head {
                    opacity: 0;
                    animation: mascotArrowHead 1.8s ease-in-out infinite;
                }

                @keyframes mascotArrowDraw {
                    0% {
                        stroke-dashoffset: 170;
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

                @keyframes mascotArrowHead {
                    0%, 55% {
                        opacity: 0;
                        transform: translate(-3px, -3px);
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
    );
}