// import { Playfair_Display } from "next/font/google";

// const playfair = Playfair_Display({
//     subsets: ["latin"],
//     weight: ["700", "800", "900"],
//     style: ["italic"],
// });

// const education = [
//     {
//         year: "2024",
//         label: "Edu",
//         title: "Master of Computer Applications",
//         place: "Dr.Subhash University",
//         text: "Completed MCA with a strong focus on web development, programming fundamentals, UI building and practical project work.",
//     },
//     {
//         year: "2022",
//         label: "Edu",
//         title: "Bachelor of Computer Application",
//         place: "Bhakta Kavi Narsinh Mehta University",
//         text: "Built my foundation in logic, software concepts, database basics and practical development thinking.",
//     },
// ];

// const experience = [
//     {
//         year: "2025",
//         label: "Live Exp",
//         title: "Frontend Developer",
//         place: "Spigot Infotech",
//         text: "Designed and developed a premium airport advertising website with modern UI, gallery sections and SEO-friendly structure.",
//     },
//     {
//         year: "2026",
//         label: "Live Exp",
//         title: "Frontend Developer",
//         place: "Spigot Infotech",
//         text: "Created an industrial business website with product sections, process flow, professional layout and responsive design.",
//     },
// ];

// export default function AboutJourney() {
//     return (
//         <section className="relative overflow-hidden bg-[#e9e9e9] px-4 py-16 text-[#111] sm:px-6 sm:py-20 lg:px-10 lg:py-24">
//             {/* Background Pattern */}
//             <div className="pointer-events-none absolute inset-0 opacity-[0.22] [background-image:repeating-linear-gradient(135deg,rgba(0,0,0,0.08)_0px,rgba(0,0,0,0.08)_1px,transparent_1px,transparent_6px)]" />

//             {/* Soft Glows */}
//             <div className="pointer-events-none absolute -left-28 top-24 h-80 w-80 rounded-full bg-[#ff412f]/10 blur-[90px]" />
//             <div className="pointer-events-none absolute -right-28 bottom-24 h-96 w-96 rounded-full bg-black/5 blur-[100px]" />

//             <div className="relative z-10 mx-auto w-full max-w-[1440px] border-t border-black/10 pt-7 sm:pt-9">
//                 {/* Top Row */}
//                 <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-3 sm:gap-4">
//                     <div className="flex items-center gap-2.5 sm:gap-3">
//                         <span className="h-3 w-3 rounded-[4px] bg-[#ff412f] sm:h-3.5 sm:w-3.5" />

//                         <p className="text-[13px] font-semibold tracking-[-0.03em] text-[#222] sm:text-[18px]">
//                             Journey
//                         </p>
//                     </div>

//                     <p className="text-center text-[12px] font-semibold tracking-[-0.03em] text-[#2b2b2b] sm:text-[18px]">
//                         (MS — 04)
//                     </p>

//                     <p className="text-right text-[11px] font-semibold tracking-[-0.03em] text-[#2b2b2b] sm:text-[18px]">
//                         Education & Work
//                     </p>
//                 </div>

//                 {/* Heading */}
//                 <div className="mt-10 grid gap-6 sm:mt-14 sm:gap-8 lg:grid-cols-[1fr_0.82fr] lg:items-end">
//                     <div>
//                         <h2 className="max-w-[940px] text-[clamp(2.9rem,13vw,8rem)] font-light leading-[0.92] tracking-[-0.085em] text-black sm:text-[clamp(3rem,6vw,8rem)] sm:leading-[0.9]">
//                             My route from{" "}
//                             <span
//                                 className={`${playfair.className} font-black italic text-[#ff412f]`}
//                             >
//                                 learning
//                             </span>
//                             <br />
//                             to real frontend work.
//                         </h2>
//                     </div>

//                     <p className="max-w-[560px] text-[14px] font-medium leading-[1.75] text-[#555] sm:text-[17px] sm:leading-[1.65] lg:ml-auto lg:text-right">
//                         A quick visual map of my education, internship and live frontend
//                         projects — designed like a creative journey board, not a normal resume.
//                     </p>
//                 </div>

//                 {/* Main Creative Board */}
//                 <div className="relative mt-10 overflow-hidden rounded-[28px] border border-black/10 bg-white/55 p-4 shadow-[0_24px_80px_rgba(0,0,0,0.08)] backdrop-blur-md sm:mt-14 sm:rounded-[36px] sm:p-7 lg:rounded-[42px] lg:p-10 lg:shadow-[0_32px_110px_rgba(0,0,0,0.10)]">
//                     <div className="pointer-events-none absolute inset-0 opacity-[0.18] [background-image:repeating-linear-gradient(135deg,rgba(0,0,0,0.12)_0px,rgba(0,0,0,0.12)_1px,transparent_1px,transparent_7px)]" />

//                     <div className="pointer-events-none absolute left-1/2 top-0 hidden h-full w-px -translate-x-1/2 bg-black/10 lg:block" />
//                     <div className="pointer-events-none absolute left-1/2 top-1/2 hidden h-[340px] w-[340px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-black/10 lg:block" />
//                     <div className="pointer-events-none absolute left-1/2 top-1/2 hidden h-[170px] w-[170px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#ff412f]/10 lg:block" />

//                     {/* Center Badge */}
//                     <div className="relative z-10 mx-auto mb-10 hidden w-fit rounded-full border border-black/10 bg-[#e9e9e9] p-2 shadow-[0_18px_55px_rgba(0,0,0,0.08)] lg:block">
//                         <div className="grid h-[92px] w-[92px] place-items-center rounded-full bg-black text-center text-[12px] font-black uppercase leading-[1.1] tracking-[0.13em] text-white">
//                             My
//                             <br />
//                             Path
//                         </div>
//                     </div>

//                     <div className="relative z-10 grid gap-8 lg:grid-cols-2">
//                         <JourneyLane
//                             title="Education"
//                             subtitle="Academic foundation"
//                             number="01"
//                             items={education}
//                             align="left"
//                         />

//                         <JourneyLane
//                             title="Work Experience"
//                             subtitle="Practical frontend work"
//                             number="02"
//                             items={experience}
//                             align="right"
//                         />
//                     </div>
//                 </div>
//             </div>
//         </section>
//     );
// }

// function JourneyLane({
//     title,
//     subtitle,
//     number,
//     items,
//     align,
// }: {
//     title: string;
//     subtitle: string;
//     number: string;
//     align: "left" | "right";
//     items: {
//         year: string;
//         label: string;
//         title: string;
//         place: string;
//         text: string;
//     }[];
// }) {
//     return (
//         <div className="relative min-w-0">
//             {/* Lane Header */}
//             <div
//                 className={`mb-5 flex items-end justify-between gap-4 sm:mb-6 sm:gap-5 ${align === "right" ? "lg:flex-row-reverse lg:text-right" : ""
//                     }`}
//             >
//                 <div className="min-w-0">
//                     <p className="text-[11px] font-black uppercase tracking-[0.18em] text-[#ff412f] sm:text-[12px] sm:tracking-[0.22em]">
//                         {subtitle}
//                     </p>

//                     <h3 className="mt-2 text-[34px] font-black leading-[0.9] tracking-[-0.08em] text-black sm:text-[48px] md:text-[52px] lg:text-[58px]">
//                         {title}
//                     </h3>
//                 </div>

//                 <span className="grid h-12 w-12 shrink-0 place-items-center rounded-[16px] bg-black text-[15px] font-black text-white shadow-[0_18px_45px_rgba(0,0,0,0.16)] sm:h-16 sm:w-16 sm:rounded-[22px] sm:text-[18px]">
//                     {number}
//                 </span>
//             </div>

//             {/* Cards */}
//             <div className="space-y-5">
//                 {items.map((item, index) => (
//                     <article
//                         key={`${item.title}-${index}`}
//                         className="group relative overflow-hidden rounded-[24px] border border-black/10 bg-[#f7f7f7] p-4 shadow-[0_18px_65px_rgba(0,0,0,0.07)] transition-all duration-500 hover:-translate-y-1 hover:bg-white hover:shadow-[0_28px_90px_rgba(0,0,0,0.10)] sm:rounded-[30px] sm:p-5"
//                     >
//                         {/* Ticket cut circles */}
//                         <span className="absolute -left-4 top-1/2 h-8 w-8 -translate-y-1/2 rounded-full bg-white/70 ring-1 ring-black/10" />
//                         <span className="absolute -right-4 top-1/2 h-8 w-8 -translate-y-1/2 rounded-full bg-white/70 ring-1 ring-black/10" />

//                         <div className="pointer-events-none absolute inset-0 opacity-[0.16] [background-image:repeating-linear-gradient(135deg,rgba(0,0,0,0.12)_0px,rgba(0,0,0,0.12)_1px,transparent_1px,transparent_7px)]" />

//                         <div className="relative z-10 grid gap-4 sm:grid-cols-[104px_1fr] sm:items-stretch sm:gap-5">
//                             {/* Year Block */}
//                             <div className="relative overflow-hidden rounded-[20px] bg-black p-4 text-white sm:rounded-[24px] sm:p-5">
//                                 <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,65,47,0.45),transparent_42%)]" />

//                                 <p className="relative z-10 text-[11px] font-black uppercase tracking-[0.2em] text-white/45 sm:text-[13px] sm:tracking-[0.22em]">
//                                     {item.label}
//                                 </p>

//                                 <p className="relative z-10 mt-5 text-[26px] font-black leading-none tracking-[-0.06em] text-white sm:mt-8 sm:text-[30px]">
//                                     {item.year}
//                                 </p>
//                             </div>

//                             {/* Content */}
//                             <div className="flex min-w-0 flex-col justify-between py-1">
//                                 <div>
//                                     <p className="text-[11px] font-black uppercase tracking-[0.16em] text-[#ff412f] sm:text-[12px] sm:tracking-[0.2em]">
//                                         {item.place}
//                                     </p>

//                                     <h4 className="mt-2 max-w-[520px] text-[24px] font-black leading-[0.96] tracking-[-0.07em] text-black sm:text-[34px] sm:leading-[0.92]">
//                                         {item.title}
//                                     </h4>

//                                     <p className="mt-4 max-w-[560px] text-[14px] font-medium leading-[1.68] text-[#666] sm:text-[15px] sm:leading-[1.62]">
//                                         {item.text}
//                                     </p>
//                                 </div>

//                                 <div className="mt-5 flex items-center justify-between border-t border-black/10 pt-4">
//                                     <span className="text-[10px] font-black uppercase tracking-[0.16em] text-black/30 sm:text-[12px] sm:tracking-[0.18em]">
//                                         Journey Mark
//                                     </span>

//                                     <span className="grid h-10 w-10 place-items-center rounded-full bg-black text-[18px] text-white transition duration-500 group-hover:rotate-45 group-hover:bg-[#ff412f] sm:h-11 sm:w-11 sm:text-[20px]">
//                                         →
//                                     </span>
//                                 </div>
//                             </div>
//                         </div>
//                     </article>
//                 ))}
//             </div>
//         </div>
//     );
// }






"use client";

import { motion } from "framer-motion";
import { Playfair_Display } from "next/font/google";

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

const education = [
    {
        year: "2024",
        label: "Edu",
        title: "Master of Computer Applications",
        place: "Dr.Subhash University",
        text: "Completed MCA with a strong focus on web development, programming fundamentals, UI building and practical project work.",
    },
    {
        year: "2022",
        label: "Edu",
        title: "Bachelor of Computer Application",
        place: "Bhakta Kavi Narsinh Mehta University",
        text: "Built my foundation in logic, software concepts, database basics and practical development thinking.",
    },
];

const experience = [
    {
        year: "2025",
        label: "Live Exp",
        title: "Frontend Developer",
        place: "Spigot Infotech",
        text: "Designed and developed a premium airport advertising website with modern UI, gallery sections and SEO-friendly structure.",
    },
    {
        year: "2026",
        label: "Live Exp",
        title: "Frontend Developer",
        place: "Spigot Infotech",
        text: "Created an industrial business website with product sections, process flow, professional layout and responsive design.",
    },
];

export default function AboutJourney() {
    return (
        <section className="relative overflow-hidden bg-[#e9e9e9] px-4 py-16 text-[#111] sm:px-6 sm:py-20 lg:px-10 lg:py-24">
            {/* Background Pattern */}
            <div className="pointer-events-none absolute inset-0 opacity-[0.22] [background-image:repeating-linear-gradient(135deg,rgba(0,0,0,0.08)_0px,rgba(0,0,0,0.08)_1px,transparent_1px,transparent_6px)]" />

            {/* Soft Glows */}
            <div className="pointer-events-none absolute -left-28 top-24 h-80 w-80 rounded-full bg-[#ff412f]/10 blur-[90px]" />
            <div className="pointer-events-none absolute -right-28 bottom-24 h-96 w-96 rounded-full bg-black/5 blur-[100px]" />

            <div className="relative z-10 mx-auto w-full max-w-[1440px] border-t border-black/10 pt-7 sm:pt-9">
                {/* Top Row */}
                <motion.div
                    variants={fadeUp}
                    initial="hidden"
                    whileInView="show"
                    viewport={{ once: true, amount: 0.35 }}
                    transition={simpleTransition}
                    className="grid grid-cols-[1fr_auto_1fr] items-center gap-3 sm:gap-4"
                >
                    <div className="flex items-center gap-2.5 sm:gap-3">
                        <span className="h-3 w-3 rounded-[4px] bg-[#ff412f] sm:h-3.5 sm:w-3.5" />

                        <p className="text-[13px] font-semibold tracking-[-0.03em] text-[#222] sm:text-[18px]">
                            Journey
                        </p>
                    </div>

                    <p className="text-center text-[12px] font-semibold tracking-[-0.03em] text-[#2b2b2b] sm:text-[18px]">
                        (MS — 04)
                    </p>

                    <p className="text-right text-[11px] font-semibold tracking-[-0.03em] text-[#2b2b2b] sm:text-[18px]">
                        Education & Work
                    </p>
                </motion.div>

                {/* Heading */}
                <div className="mt-10 grid gap-6 sm:mt-14 sm:gap-8 lg:grid-cols-[1fr_0.82fr] lg:items-end">
                    <motion.div
                        variants={fadeUp}
                        initial="hidden"
                        whileInView="show"
                        viewport={{ once: true, amount: 0.35 }}
                        transition={{ ...simpleTransition, delay: 0.08 }}
                    >
                        <h2 className="max-w-[940px] text-[clamp(2.9rem,13vw,8rem)] font-light leading-[0.92] tracking-[-0.085em] text-black sm:text-[clamp(3rem,6vw,8rem)] sm:leading-[0.9]">
                            My route from{" "}
                            <span
                                className={`${playfair.className} font-black italic text-[#ff412f]`}
                            >
                                learning
                            </span>
                            <br />
                            to real frontend work.
                        </h2>
                    </motion.div>

                    <motion.p
                        variants={fadeUp}
                        initial="hidden"
                        whileInView="show"
                        viewport={{ once: true, amount: 0.35 }}
                        transition={{ ...simpleTransition, delay: 0.18 }}
                        className="max-w-[560px] text-[14px] font-medium leading-[1.75] text-[#555] sm:text-[17px] sm:leading-[1.65] lg:ml-auto lg:text-right"
                    >
                        A quick visual map of my education, internship and live frontend
                        projects — designed like a creative journey board, not a normal
                        resume.
                    </motion.p>
                </div>

                {/* Main Creative Board */}
                <motion.div
                    variants={fadeUp}
                    initial="hidden"
                    whileInView="show"
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ ...simpleTransition, delay: 0.12 }}
                    className="relative mt-10 overflow-hidden rounded-[28px] border border-black/10 bg-white/55 p-4 shadow-[0_24px_80px_rgba(0,0,0,0.08)] backdrop-blur-md sm:mt-14 sm:rounded-[36px] sm:p-7 lg:rounded-[42px] lg:p-10 lg:shadow-[0_32px_110px_rgba(0,0,0,0.10)]"
                >
                    <div className="pointer-events-none absolute inset-0 opacity-[0.18] [background-image:repeating-linear-gradient(135deg,rgba(0,0,0,0.12)_0px,rgba(0,0,0,0.12)_1px,transparent_1px,transparent_7px)]" />

                    <div className="pointer-events-none absolute left-1/2 top-0 hidden h-full w-px -translate-x-1/2 bg-black/10 lg:block" />
                    <div className="pointer-events-none absolute left-1/2 top-1/2 hidden h-[340px] w-[340px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-black/10 lg:block" />
                    <div className="pointer-events-none absolute left-1/2 top-1/2 hidden h-[170px] w-[170px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#ff412f]/10 lg:block" />

                    {/* Center Badge */}
                    <div className="relative z-10 mx-auto mb-10 hidden w-fit rounded-full border border-black/10 bg-[#e9e9e9] p-2 shadow-[0_18px_55px_rgba(0,0,0,0.08)] lg:block">
                        <div className="grid h-[92px] w-[92px] place-items-center rounded-full bg-black text-center text-[12px] font-black uppercase leading-[1.1] tracking-[0.13em] text-white">
                            My
                            <br />
                            Path
                        </div>
                    </div>

                    <div className="relative z-10 grid gap-8 lg:grid-cols-2">
                        <JourneyLane
                            title="Education"
                            subtitle="Academic foundation"
                            number="01"
                            items={education}
                            align="left"
                            laneIndex={0}
                        />

                        <JourneyLane
                            title="Work Experience"
                            subtitle="Practical frontend work"
                            number="02"
                            items={experience}
                            align="right"
                            laneIndex={1}
                        />
                    </div>
                </motion.div>
            </div>
        </section>
    );
}

function JourneyLane({
    title,
    subtitle,
    number,
    items,
    align,
    laneIndex,
}: {
    title: string;
    subtitle: string;
    number: string;
    align: "left" | "right";
    laneIndex: number;
    items: {
        year: string;
        label: string;
        title: string;
        place: string;
        text: string;
    }[];
}) {
    return (
        <div className="relative min-w-0">
            {/* Lane Header */}
            <motion.div
                variants={fadeUp}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, amount: 0.35 }}
                transition={{
                    ...simpleTransition,
                    delay: laneIndex * 0.12,
                }}
                className={`mb-5 flex items-end justify-between gap-4 sm:mb-6 sm:gap-5 ${align === "right" ? "lg:flex-row-reverse lg:text-right" : ""
                    }`}
            >
                <div className="min-w-0">
                    <p className="text-[11px] font-black uppercase tracking-[0.18em] text-[#ff412f] sm:text-[12px] sm:tracking-[0.22em]">
                        {subtitle}
                    </p>

                    <h3 className="mt-2 text-[34px] font-black leading-[0.9] tracking-[-0.08em] text-black sm:text-[48px] md:text-[52px] lg:text-[58px]">
                        {title}
                    </h3>
                </div>

                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-[16px] bg-black text-[15px] font-black text-white shadow-[0_18px_45px_rgba(0,0,0,0.16)] sm:h-16 sm:w-16 sm:rounded-[22px] sm:text-[18px]">
                    {number}
                </span>
            </motion.div>

            {/* Cards */}
            <div className="space-y-5">
                {items.map((item, index) => (
                    <motion.article
                        key={`${item.title}-${index}`}
                        variants={fadeUp}
                        initial="hidden"
                        whileInView="show"
                        viewport={{ once: true, amount: 0.3 }}
                        transition={{
                            ...simpleTransition,
                            delay: laneIndex * 0.14 + index * 0.18,
                        }}
                        className="group relative overflow-hidden rounded-[24px] border border-black/10 bg-[#f7f7f7] p-4 shadow-[0_18px_65px_rgba(0,0,0,0.07)] transition-all duration-500 hover:-translate-y-1 hover:bg-white hover:shadow-[0_28px_90px_rgba(0,0,0,0.10)] sm:rounded-[30px] sm:p-5"
                    >
                        {/* Ticket cut circles */}
                        <span className="absolute -left-4 top-1/2 h-8 w-8 -translate-y-1/2 rounded-full bg-white/70 ring-1 ring-black/10" />
                        <span className="absolute -right-4 top-1/2 h-8 w-8 -translate-y-1/2 rounded-full bg-white/70 ring-1 ring-black/10" />

                        <div className="pointer-events-none absolute inset-0 opacity-[0.16] [background-image:repeating-linear-gradient(135deg,rgba(0,0,0,0.12)_0px,rgba(0,0,0,0.12)_1px,transparent_1px,transparent_7px)]" />

                        <div className="relative z-10 grid gap-4 sm:grid-cols-[104px_1fr] sm:items-stretch sm:gap-5">
                            {/* Year Block */}
                            <div className="relative overflow-hidden rounded-[20px] bg-black p-4 text-white sm:rounded-[24px] sm:p-5">
                                <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,65,47,0.45),transparent_42%)]" />

                                <p className="relative z-10 text-[11px] font-black uppercase tracking-[0.2em] text-white/45 sm:text-[13px] sm:tracking-[0.22em]">
                                    {item.label}
                                </p>

                                <p className="relative z-10 mt-5 text-[26px] font-black leading-none tracking-[-0.06em] text-white sm:mt-8 sm:text-[30px]">
                                    {item.year}
                                </p>
                            </div>

                            {/* Content */}
                            <div className="flex min-w-0 flex-col justify-between py-1">
                                <div>
                                    <p className="text-[11px] font-black uppercase tracking-[0.16em] text-[#ff412f] sm:text-[12px] sm:tracking-[0.2em]">
                                        {item.place}
                                    </p>

                                    <h4 className="mt-2 max-w-[520px] text-[24px] font-black leading-[0.96] tracking-[-0.07em] text-black sm:text-[34px] sm:leading-[0.92]">
                                        {item.title}
                                    </h4>

                                    <p className="mt-4 max-w-[560px] text-[14px] font-medium leading-[1.68] text-[#666] sm:text-[15px] sm:leading-[1.62]">
                                        {item.text}
                                    </p>
                                </div>

                                <div className="mt-5 flex items-center justify-between border-t border-black/10 pt-4">
                                    <span className="text-[10px] font-black uppercase tracking-[0.16em] text-black/30 sm:text-[12px] sm:tracking-[0.18em]">
                                        Journey Mark
                                    </span>

                                    <span className="grid h-10 w-10 place-items-center rounded-full bg-black text-[18px] text-white transition duration-500 group-hover:rotate-45 group-hover:bg-[#ff412f] sm:h-11 sm:w-11 sm:text-[20px]">
                                        →
                                    </span>
                                </div>
                            </div>
                        </div>
                    </motion.article>
                ))}
            </div>
        </div>
    );
}