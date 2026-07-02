// "use client";

// import Image from "next/image";
// import { useRef } from "react";
// import { motion } from "framer-motion";
// import { Playfair_Display } from "next/font/google";

// import memory1 from "@/public/images/memory/m1.png";
// import memory2 from "@/public/images/memory/m2.png";
// import memory3 from "@/public/images/memory/m3.jpg";
// import memory4 from "@/public/images/memory/m4.png";

// const playfair = Playfair_Display({
//     subsets: ["latin"],
//     weight: ["700", "800", "900"],
//     style: ["italic"],
// });

// const memoryImages = [memory1, memory2, memory3, memory4];

// const memoryTitles = [
//     "Capture Moments Not Things",
//     "Nature",
//     "Pasta is love",
//     "Beaches",
// ];

// const memoryPositions = [
//     "left-[5%] top-[8%] sm:left-[6%] sm:top-[22%]",
//     "right-[5%] top-[17%] sm:left-[30%] sm:right-auto sm:top-[18%]",
//     "left-[5%] top-[54%] sm:left-[56%] sm:top-[44%]",
//     "right-[5%] top-[63%] sm:left-[78%] sm:right-auto sm:top-[18%]",
// ];

// const memoryRotations = [-7, -4, -8, -12];

// const memoryStickers = [
//     {
//         sticker: "★",
//         stickerClass: "right-[-14px] bottom-[-14px] bg-[#ffb000]",
//     },
//     {
//         sticker: "✦",
//         stickerClass: "right-[-14px] bottom-[8px] bg-black text-[#5b7cfa]",
//     },
//     {
//         sticker: "✹",
//         stickerClass: "right-[-14px] bottom-[-14px] bg-black text-[#ff412f]",
//     },
//     {
//         sticker: "✹",
//         stickerClass: "right-[-14px] bottom-[8px] bg-[#ff412f]",
//     },
// ];

// const memories = memoryImages.map((image, index) => ({
//     title: memoryTitles[index] || `Weekend ${index + 1}`,
//     image,
//     position: memoryPositions[index % memoryPositions.length],
//     rotate: memoryRotations[index % memoryRotations.length],
//     sticker: memoryStickers[index % memoryStickers.length].sticker,
//     stickerClass: memoryStickers[index % memoryStickers.length].stickerClass,
// }));

// export default function MoveableMemories() {
//     const boardRef = useRef<HTMLDivElement | null>(null);

//     return (
//         <section className="relative overflow-hidden bg-[#e9e9e9] px-4 py-16 text-[#111] sm:px-6 sm:py-20 lg:px-10 lg:py-24">
//             {/* Background Pattern */}
//             <div className="pointer-events-none absolute inset-0 opacity-[0.22] [background-image:repeating-linear-gradient(135deg,rgba(0,0,0,0.08)_0px,rgba(0,0,0,0.08)_1px,transparent_1px,transparent_6px)]" />

//             {/* Soft Glow */}
//             <div className="pointer-events-none absolute -left-28 top-28 h-80 w-80 rounded-full bg-[#ff412f]/10 blur-[90px]" />
//             <div className="pointer-events-none absolute -right-28 bottom-24 h-96 w-96 rounded-full bg-black/5 blur-[100px]" />

//             <div className="relative z-10 mx-auto w-full max-w-[1440px] border-t border-black/10 pt-7 sm:pt-9">
//                 {/* Top Row */}
//                 <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-3 sm:gap-4">
//                     <div className="flex items-center gap-2.5 sm:gap-3">
//                         <span className="h-3 w-3 rounded-[4px] bg-[#ff412f] sm:h-3.5 sm:w-3.5" />

//                         <p className="text-[13px] font-semibold tracking-[-0.03em] text-[#222] sm:text-[18px]">
//                             Weekend Wall
//                         </p>
//                     </div>

//                     <p className="text-center text-[12px] font-semibold tracking-[-0.03em] text-[#2b2b2b] sm:text-[18px]">
//                         (MS — 05)
//                     </p>

//                     <p className="text-right text-[12px] font-semibold tracking-[-0.03em] text-[#2b2b2b] sm:text-[18px]">
//                         Drag Things
//                     </p>
//                 </div>

//                 {/* Heading */}
//                 <div className="mt-10 grid gap-6 sm:mt-14 sm:gap-7 lg:grid-cols-[1fr_0.85fr] lg:items-end">
//                     <div>
//                         <h2 className="max-w-[920px] text-[clamp(2.9rem,13vw,8rem)] font-light leading-[0.92] tracking-[-0.085em] text-black sm:text-[clamp(3rem,6vw,8rem)] sm:leading-[0.9]">
//                             When I&apos;m{" "}
//                             <span
//                                 className={`${playfair.className} font-black italic text-[#ff412f]`}
//                             >
//                                 off duty,
//                             </span>
//                             <br />
//                             weekends go like this.
//                         </h2>
//                     </div>

//                     <p className="max-w-[570px] text-[14px] font-medium leading-[1.75] text-[#555] sm:text-[17px] sm:leading-[1.65] lg:ml-auto lg:text-right">
//                         A small wall of personal images, weekend memories, random clicks
//                         and moments that keep me refreshed outside work.
//                     </p>
//                 </div>

//                 <div className="mt-9 flex items-center justify-center sm:mt-12">
//                     <div className="inline-flex items-center gap-3 rounded-full bg-white/65 p-2 shadow-sm ring-1 ring-black/5 backdrop-blur-md">
//                         <span className="grid h-7 w-7 place-items-center rounded-full bg-[#ff412f] text-[15px] text-white">
//                             ↔
//                         </span>

//                         {/* <span className="pr-3 text-[12px] font-black uppercase tracking-[0.16em] text-black/45 sm:text-[13px]">
//                             Drag memories
//                         </span> */}
//                     </div>
//                 </div>

//                 {/* Moveable Board */}
//                 <div
//                     ref={boardRef}
//                     className="relative mt-6 h-[620px] overflow-hidden rounded-[26px] border border-black/10 bg-white/75 shadow-[0_22px_70px_rgba(0,0,0,0.09)] backdrop-blur-md min-[430px]:h-[690px] sm:mt-7 sm:h-[680px] sm:rounded-[34px] sm:shadow-[0_30px_100px_rgba(0,0,0,0.10)] lg:h-[590px]"
//                 >
//                     {/* Board shine */}
//                     <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_30%,rgba(255,65,47,0.10),transparent_34%),linear-gradient(180deg,rgba(255,255,255,0.95),rgba(255,255,255,0.62))]" />

//                     {/* dotted pattern */}
//                     <div className="pointer-events-none absolute inset-0 opacity-70 [background-image:radial-gradient(rgba(0,0,0,0.12)_2px,transparent_2px)] [background-size:70px_48px] sm:[background-size:96px_62px]" />

//                     {/* border glow */}
//                     <div className="pointer-events-none absolute inset-3 rounded-[22px] border border-black/5 sm:inset-4 sm:rounded-[28px]" />

//                     {/* Quote Card */}
//                     <motion.div
//                         drag
//                         dragConstraints={boardRef}
//                         dragElastic={0.12}
//                         whileDrag={{ scale: 1.04, rotate: 0, zIndex: 90 }}
//                         whileHover={{ y: -8 }}
//                         className="absolute left-[36%] top-[8%] z-20 hidden w-[350px] cursor-grab select-none rounded-[10px] bg-white p-7 shadow-[0_24px_70px_rgba(0,0,0,0.16)] ring-1 ring-black/5 active:cursor-grabbing md:block"
//                         style={{ rotate: 5 }}
//                     >
//                         <div className="absolute -top-5 left-1/2 h-10 w-[96px] -translate-x-1/2 rotate-[-3deg] bg-black/80 shadow-lg" />

//                         <p
//                             className={`${playfair.className} text-[27px] italic leading-[1.15] text-black/70`}
//                         >
//                             “Weekends are for slowing down, collecting memories and
//                             coming back with better energy.”
//                         </p>

//                         <p className="mt-5 text-[14px] font-bold uppercase tracking-[0.16em] text-[#ff412f]">
//                             — Off Duty Notes
//                         </p>

//                         <span className="absolute -left-7 bottom-[-18px] grid h-14 w-14 place-items-center rounded-full bg-[#ff412f] text-[26px] text-white shadow-[0_14px_35px_rgba(255,65,47,0.35)]">
//                             ✹
//                         </span>
//                     </motion.div>

//                     {/* Image Cards */}
//                     {memories.map((item) => (
//                         <motion.div
//                             key={item.title}
//                             drag
//                             dragConstraints={boardRef}
//                             dragElastic={0.12}
//                             whileDrag={{
//                                 scale: 1.05,
//                                 rotate: 0,
//                                 zIndex: 100,
//                             }}
//                             whileHover={{
//                                 y: -10,
//                                 scale: 1.02,
//                             }}
//                             className={`absolute z-10 w-[132px] cursor-grab select-none rounded-[7px] bg-white p-2 shadow-[0_18px_50px_rgba(0,0,0,0.15)] ring-1 ring-black/5 active:cursor-grabbing min-[380px]:w-[150px] min-[430px]:w-[170px] sm:w-[245px] sm:p-3 sm:shadow-[0_24px_65px_rgba(0,0,0,0.18)] lg:w-[270px] ${item.position}`}
//                             style={{
//                                 rotate: item.rotate,
//                             }}
//                         >
//                             {/* Tape */}
//                             <div className="absolute -top-3 left-1/2 z-20 h-6 w-[58px] -translate-x-1/2 rotate-[-3deg] bg-black/80 shadow-lg sm:-top-5 sm:h-10 sm:w-[90px]" />

//                             {/* Image */}
//                             <div className="relative aspect-[4/5] overflow-hidden rounded-[5px] bg-[#ddd]">
//                                 <Image
//                                     src={item.image}
//                                     alt={item.title}
//                                     width={320}
//                                     height={420}
//                                     className="h-full w-full object-cover transition duration-700 hover:scale-110"
//                                 />

//                                 <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-white/10" />
//                             </div>

//                             {/* Sticker */}
//                             <div
//                                 className={`absolute grid h-9 w-9 place-items-center rounded-full text-[18px] font-black text-white shadow-[0_12px_25px_rgba(0,0,0,0.18)] sm:h-12 sm:w-12 sm:text-[24px] ${item.stickerClass}`}
//                             >
//                                 {item.sticker}
//                             </div>

//                             <div className="mt-2 flex items-center justify-between gap-2 sm:mt-3 sm:gap-3">
//                                 <p className="line-clamp-2 text-[9px] font-black uppercase tracking-[0.12em] text-black/40 sm:text-[12px] sm:tracking-[0.16em]">
//                                     {item.title}
//                                 </p>

//                                 <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#ff412f] sm:h-2 sm:w-2" />
//                             </div>
//                         </motion.div>
//                     ))}
//                 </div>
//             </div>
//         </section>
//     );
// }











"use client";

import Image from "next/image";
import { useRef } from "react";
import { motion } from "framer-motion";
import { Playfair_Display } from "next/font/google";

import memory1 from "@/public/images/memory/m1.png";
import memory2 from "@/public/images/memory/m2.png";
import memory3 from "@/public/images/memory/m3.jpg";
import memory4 from "@/public/images/memory/m4.png";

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

const memoryImages = [memory1, memory2, memory3, memory4];

const memoryTitles = [
    "Capture Moments Not Things",
    "Nature",
    "Pasta is love",
    "Beaches",
];

const memoryPositions = [
    "left-[5%] top-[8%] sm:left-[6%] sm:top-[22%]",
    "right-[5%] top-[17%] sm:left-[30%] sm:right-auto sm:top-[18%]",
    "left-[5%] top-[54%] sm:left-[56%] sm:top-[44%]",
    "right-[5%] top-[63%] sm:left-[78%] sm:right-auto sm:top-[18%]",
];

const memoryRotations = [-7, -4, -8, -12];

const memoryStickers = [
    {
        sticker: "★",
        stickerClass: "right-[-14px] bottom-[-14px] bg-[#ffb000]",
    },
    {
        sticker: "✦",
        stickerClass: "right-[-14px] bottom-[8px] bg-black text-[#5b7cfa]",
    },
    {
        sticker: "✹",
        stickerClass: "right-[-14px] bottom-[-14px] bg-black text-[#ff412f]",
    },
    {
        sticker: "✹",
        stickerClass: "right-[-14px] bottom-[8px] bg-[#ff412f]",
    },
];

const memories = memoryImages.map((image, index) => ({
    title: memoryTitles[index] || `Weekend ${index + 1}`,
    image,
    position: memoryPositions[index % memoryPositions.length],
    rotate: memoryRotations[index % memoryRotations.length],
    sticker: memoryStickers[index % memoryStickers.length].sticker,
    stickerClass: memoryStickers[index % memoryStickers.length].stickerClass,
}));

export default function MoveableMemories() {
    const boardRef = useRef<HTMLDivElement | null>(null);

    return (
        <section className="relative overflow-hidden bg-[#e9e9e9] px-4 py-16 text-[#111] sm:px-6 sm:py-20 lg:px-10 lg:py-24">
            {/* Background Pattern */}
            <div className="pointer-events-none absolute inset-0 opacity-[0.22] [background-image:repeating-linear-gradient(135deg,rgba(0,0,0,0.08)_0px,rgba(0,0,0,0.08)_1px,transparent_1px,transparent_6px)]" />

            {/* Soft Glow */}
            <div className="pointer-events-none absolute -left-28 top-28 h-80 w-80 rounded-full bg-[#ff412f]/10 blur-[90px]" />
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
                            Weekend Wall
                        </p>
                    </div>

                    <p className="text-center text-[12px] font-semibold tracking-[-0.03em] text-[#2b2b2b] sm:text-[18px]">
                        (MS — 05)
                    </p>

                    <p className="text-right text-[12px] font-semibold tracking-[-0.03em] text-[#2b2b2b] sm:text-[18px]">
                        Drag Things
                    </p>
                </motion.div>

                {/* Heading */}
                <div className="mt-10 grid gap-6 sm:mt-14 sm:gap-7 lg:grid-cols-[1fr_0.85fr] lg:items-end">
                    <motion.div
                        variants={fadeUp}
                        initial="hidden"
                        whileInView="show"
                        viewport={{ once: true, amount: 0.35 }}
                        transition={{ ...simpleTransition, delay: 0.08 }}
                    >
                        <h2 className="max-w-[920px] text-[clamp(2.9rem,13vw,8rem)] font-light leading-[0.92] tracking-[-0.085em] text-black sm:text-[clamp(3rem,6vw,8rem)] sm:leading-[0.9]">
                            When I&apos;m{" "}
                            <span
                                className={`${playfair.className} font-black italic text-[#ff412f]`}
                            >
                                off duty,
                            </span>
                            <br />
                            weekends go like this.
                        </h2>
                    </motion.div>

                    <motion.p
                        variants={fadeUp}
                        initial="hidden"
                        whileInView="show"
                        viewport={{ once: true, amount: 0.35 }}
                        transition={{ ...simpleTransition, delay: 0.18 }}
                        className="max-w-[570px] text-[14px] font-medium leading-[1.75] text-[#555] sm:text-[17px] sm:leading-[1.65] lg:ml-auto lg:text-right"
                    >
                        A small wall of personal images, weekend memories, random clicks
                        and moments that keep me refreshed outside work.
                    </motion.p>
                </div>

                <motion.div
                    variants={fadeUp}
                    initial="hidden"
                    whileInView="show"
                    viewport={{ once: true, amount: 0.35 }}
                    transition={{ ...simpleTransition, delay: 0.24 }}
                    className="mt-9 flex items-center justify-center sm:mt-12"
                >
                    <div className="inline-flex items-center gap-3 rounded-full bg-white/65 p-2 shadow-sm ring-1 ring-black/5 backdrop-blur-md">
                        <span className="grid h-7 w-7 place-items-center rounded-full bg-[#ff412f] text-[15px] text-white">
                            ↔
                        </span>
                    </div>
                </motion.div>

                {/* Moveable Board */}
                <motion.div
                    ref={boardRef}
                    variants={fadeUp}
                    initial="hidden"
                    whileInView="show"
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ ...simpleTransition, delay: 0.12 }}
                    className="relative mt-6 h-[620px] overflow-hidden rounded-[26px] border border-black/10 bg-white/75 shadow-[0_22px_70px_rgba(0,0,0,0.09)] backdrop-blur-md min-[430px]:h-[690px] sm:mt-7 sm:h-[680px] sm:rounded-[34px] sm:shadow-[0_30px_100px_rgba(0,0,0,0.10)] lg:h-[590px]"
                >
                    {/* Board shine */}
                    <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_30%,rgba(255,65,47,0.10),transparent_34%),linear-gradient(180deg,rgba(255,255,255,0.95),rgba(255,255,255,0.62))]" />

                    {/* dotted pattern */}
                    <div className="pointer-events-none absolute inset-0 opacity-70 [background-image:radial-gradient(rgba(0,0,0,0.12)_2px,transparent_2px)] [background-size:70px_48px] sm:[background-size:96px_62px]" />

                    {/* border glow */}
                    <div className="pointer-events-none absolute inset-3 rounded-[22px] border border-black/5 sm:inset-4 sm:rounded-[28px]" />

                    {/* Quote Card */}
                    <motion.div
                        drag
                        dragConstraints={boardRef}
                        dragElastic={0.12}
                        initial={{ opacity: 0, y: 40, rotate: 5 }}
                        whileInView={{ opacity: 1, y: 0, rotate: 5 }}
                        viewport={{ once: true }}
                        transition={{ ...simpleTransition, delay: 0.25 }}
                        whileDrag={{ scale: 1.04, rotate: 0, zIndex: 90 }}
                        whileHover={{ y: -8 }}
                        className="absolute left-[36%] top-[8%] z-20 hidden w-[350px] cursor-grab select-none rounded-[10px] bg-white p-7 shadow-[0_24px_70px_rgba(0,0,0,0.16)] ring-1 ring-black/5 active:cursor-grabbing md:block"
                    >
                        <div className="absolute -top-5 left-1/2 h-10 w-[96px] -translate-x-1/2 rotate-[-3deg] bg-black/80 shadow-lg" />

                        <p
                            className={`${playfair.className} text-[27px] italic leading-[1.15] text-black/70`}
                        >
                            “Weekends are for slowing down, collecting memories and
                            coming back with better energy.”
                        </p>

                        <p className="mt-5 text-[14px] font-bold uppercase tracking-[0.16em] text-[#ff412f]">
                            — Off Duty Notes
                        </p>

                        <span className="absolute -left-7 bottom-[-18px] grid h-14 w-14 place-items-center rounded-full bg-[#ff412f] text-[26px] text-white shadow-[0_14px_35px_rgba(255,65,47,0.35)]">
                            ✹
                        </span>
                    </motion.div>

                    {/* Image Cards */}
                    {memories.map((item, index) => (
                        <motion.div
                            key={item.title}
                            drag
                            dragConstraints={boardRef}
                            dragElastic={0.12}
                            initial={{
                                opacity: 0,
                                y: 70,
                                rotate: item.rotate,
                            }}
                            whileInView={{
                                opacity: 1,
                                y: 0,
                                rotate: item.rotate,
                            }}
                            viewport={{ once: true, amount: 0.25 }}
                            transition={{
                                ...simpleTransition,
                                delay: 0.25 + index * 0.16,
                            }}
                            whileDrag={{
                                scale: 1.05,
                                rotate: 0,
                                zIndex: 100,
                            }}
                            whileHover={{
                                y: -10,
                                scale: 1.02,
                            }}
                            className={`absolute z-10 w-[132px] cursor-grab select-none rounded-[7px] bg-white p-2 shadow-[0_18px_50px_rgba(0,0,0,0.15)] ring-1 ring-black/5 active:cursor-grabbing min-[380px]:w-[150px] min-[430px]:w-[170px] sm:w-[245px] sm:p-3 sm:shadow-[0_24px_65px_rgba(0,0,0,0.18)] lg:w-[270px] ${item.position}`}
                        >
                            {/* Tape */}
                            <div className="absolute -top-3 left-1/2 z-20 h-6 w-[58px] -translate-x-1/2 rotate-[-3deg] bg-black/80 shadow-lg sm:-top-5 sm:h-10 sm:w-[90px]" />

                            {/* Image */}
                            <div className="relative aspect-[4/5] overflow-hidden rounded-[5px] bg-[#ddd]">
                                <Image
                                    src={item.image}
                                    alt={item.title}
                                    width={320}
                                    height={420}
                                    className="h-full w-full object-cover transition duration-700 hover:scale-110"
                                />

                                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-white/10" />
                            </div>

                            {/* Sticker */}
                            <div
                                className={`absolute grid h-9 w-9 place-items-center rounded-full text-[18px] font-black text-white shadow-[0_12px_25px_rgba(0,0,0,0.18)] sm:h-12 sm:w-12 sm:text-[24px] ${item.stickerClass}`}
                            >
                                {item.sticker}
                            </div>

                            <div className="mt-2 flex items-center justify-between gap-2 sm:mt-3 sm:gap-3">
                                <p className="line-clamp-2 text-[9px] font-black uppercase tracking-[0.12em] text-black/40 sm:text-[12px] sm:tracking-[0.16em]">
                                    {item.title}
                                </p>

                                <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#ff412f] sm:h-2 sm:w-2" />
                            </div>
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
}