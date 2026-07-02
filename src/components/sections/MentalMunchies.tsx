// "use client";

// import { useState } from "react";
// import { Playfair_Display } from "next/font/google";
// import Image, { StaticImageData } from "next/image";

// import listen1 from "@/public/images/About/munchies/1.jpg";
// import listen2 from "@/public/images/About/munchies/2.jpg";
// import listen3 from "@/public/images/About/munchies/3.jpg";
// import listen4 from "@/public/images/About/munchies/4.jpg";
// import listen5 from "@/public/images/About/munchies/5.jpg";
// import listen6 from "@/public/images/About/munchies/6.jpg";

// import book1 from "@/public/images/About/munchies/books/1.jpg";
// import book2 from "@/public/images/About/munchies/books/2.jpg";
// import book3 from "@/public/images/About/munchies/books/3.jpg";
// import book4 from "@/public/images/About/munchies/books/4.jpg";
// import book5 from "@/public/images/About/munchies/books/5.jpg";
// import book6 from "@/public/images/About/munchies/books/6.jpg";

// import series1 from "@/public/images/About/munchies/series/1.jpg";
// import series2 from "@/public/images/About/munchies/series/2.jpg";
// import series3 from "@/public/images/About/munchies/series/3.jpg";
// import series4 from "@/public/images/About/munchies/series/4.jpg";
// import series5 from "@/public/images/About/munchies/series/5.jpg";
// import series6 from "@/public/images/About/munchies/series/6.jpg";
// import series7 from "@/public/images/About/munchies/series/7.jpg";
// import series8 from "@/public/images/About/munchies/series/8.jpg";
// import series9 from "@/public/images/About/munchies/series/9.jpg";
// import series10 from "@/public/images/About/munchies/series/10.jpg";

// const playfair = Playfair_Display({
//     subsets: ["latin"],
//     weight: ["700", "800", "900"],
//     style: ["italic"],
// });

// const codingMusic = [
//     {
//         title: "Die With A Smile",
//         artist: "Bruno Mars & Lady Gaga",
//         image: listen1,
//         mood: "soft coding",
//     },
//     {
//         title: "Blinding Lights",
//         artist: "The Weeknd",
//         image: listen2,
//         mood: "night coding",
//     },
//     {
//         title: "Saiyaara",
//         artist: "Saiyaara",
//         image: listen3,
//         mood: "emotional loop",
//     },
//     {
//         title: "Born To Die",
//         artist: "Lana Del Rey",
//         image: listen4,
//         mood: "deep focus",
//     },
//     {
//         title: "Lover",
//         artist: "Taylor Swift",
//         image: listen5,
//         mood: "calm mood",
//     },
//     {
//         title: "Nadaan Parindey",
//         artist: "Rockstar",
//         image: listen6,
//         mood: "soulful loop",
//     },
// ];

// const books = [
//     {
//         title: "Rich Dad Poor Dad",
//         author: "Robert T. Kiyosaki",
//         image: book1,
//         mood: "money mindset",
//     },
//     {
//         title: "It Ends With Us",
//         author: "Colleen Hoover",
//         image: book2,
//         mood: "emotional read",
//     },
//     {
//         title: "The Psychology of Money",
//         author: "Morgan Housel",
//         image: book3,
//         mood: "finance book",
//     },
//     {
//         title: "Atomic Habits",
//         author: "James Clear",
//         image: book4,
//         mood: "habit book",
//     },
//     {
//         title: "They Both Die at the End",
//         author: "Adam Silvera",
//         image: book5,
//         mood: "story book",
//     },
//     {
//         title: "Maybe in Another Life",
//         author: "Taylor Jenkins Reid",
//         image: book6,
//         mood: "fiction read",
//     },
// ];

// const webSeries = [
//     {
//         title: "Money Heist",
//         platform: "Netflix",
//         image: series2,
//         mood: "thriller watch",
//     },
//     {
//         title: "Dark",
//         platform: "Netflix",
//         image: series1,
//         mood: "mind bending",
//     },
//     {
//         title: "3 Body Problem",
//         platform: "Netflix",
//         image: series3,
//         mood: "sci-fi mood",
//     },
//     {
//         title: "Wednesday",
//         platform: "Netflix",
//         image: series4,
//         mood: "dark comedy",
//     },
//     {
//         title: "Alice in Borderland",
//         platform: "Netflix",
//         image: series5,
//         mood: "survival game",
//     },
//     {
//         title: "Asur",
//         platform: "JioCinema",
//         image: series6,
//         mood: "crime thriller",
//     },
//     {
//         title: "Kaleidoscope",
//         platform: "Netflix",
//         image: series7,
//         mood: "heist puzzle",
//     },
//     {
//         title: "Stranger Things",
//         platform: "Netflix",
//         image: series8,
//         mood: "comfort binge",
//     },
//     {
//         title: "The Protector",
//         platform: "Netflix",
//         image: series9,
//         mood: "fantasy action",
//     },
//     {
//         title: "The Wheel of Time",
//         platform: "Prime Video",
//         image: series10,
//         mood: "fantasy action",
//     },
// ];

// export default function MentalMunchies() {
//     const [musicIndex, setMusicIndex] = useState(0);
//     const [bookIndex, setBookIndex] = useState(0);
//     const [seriesIndex, setSeriesIndex] = useState(0);

//     const music = codingMusic[musicIndex];
//     const book = books[bookIndex];
//     const series = webSeries[seriesIndex];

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
//                             Mental Munchies
//                         </p>
//                     </div>

//                     <p className="text-center text-[12px] font-semibold tracking-[-0.03em] text-[#2b2b2b] sm:text-[18px]">
//                         (MS — 06)
//                     </p>

//                     <p className="text-right text-[12px] font-semibold tracking-[-0.03em] text-[#2b2b2b] sm:text-[18px]">
//                         Loops
//                     </p>
//                 </div>

//                 {/* Heading */}
//                 <div className="mt-10 grid gap-6 sm:mt-14 sm:gap-7 lg:grid-cols-[1fr_0.85fr] lg:items-end">
//                     <div>
//                         <h2 className="max-w-[980px] text-[clamp(2.85rem,13vw,8rem)] font-light leading-[0.92] tracking-[-0.085em] text-black sm:text-[clamp(3rem,6vw,8rem)] sm:leading-[0.9]">
//                             Coding with{" "}
//                             <span
//                                 className={`${playfair.className} font-black italic text-[#ff412f]`}
//                             >
//                                 music,
//                             </span>
//                             <br />
//                             books & web series.
//                         </h2>
//                     </div>

//                     <p className="max-w-[570px] text-[14px] font-medium leading-[1.75] text-[#555] sm:text-[17px] sm:leading-[1.65] lg:ml-auto lg:text-right">
//                         A small personal shelf of what I listen to while coding, what I
//                         read for growth, and what I watch on relaxed weekends.
//                     </p>
//                 </div>

//                 {/* Premium Board */}
//                 <div className="relative mt-10 overflow-hidden rounded-[28px] border border-black/10 bg-white/55 p-4 shadow-[0_24px_80px_rgba(0,0,0,0.10)] backdrop-blur-md sm:mt-14 sm:rounded-[40px] sm:p-7 sm:shadow-[0_35px_110px_rgba(0,0,0,0.12)] lg:p-10">
//                     <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_20%_25%,rgba(255,65,47,0.11),transparent_32%),radial-gradient(circle_at_82%_78%,rgba(0,0,0,0.06),transparent_34%)]" />

//                     <div className="relative z-10 flex items-center justify-center gap-3 text-center sm:gap-4">
//                         <span className="text-[20px] text-[#ff412f] sm:text-[28px]">
//                             ✦
//                         </span>

//                         <p className="font-mono text-[11px] font-black uppercase tracking-[0.16em] text-black/45 sm:text-[22px] sm:tracking-[0.28em]">
//                             Mental Munchies On Loop
//                         </p>

//                         <span className="text-[20px] text-[#ff412f] sm:text-[28px]">
//                             ✦
//                         </span>
//                     </div>

//                     <div className="relative z-10 mt-8 grid gap-5 md:grid-cols-2 lg:mt-12 lg:grid-cols-3 lg:gap-6">
//                         <LoopCard
//                             bigLabel="CODE"
//                             eyebrow={music.mood}
//                             title={music.title}
//                             subtitle={music.artist}
//                             image={music.image}
//                             count={`${musicIndex + 1}/${codingMusic.length}`}
//                             type="codingMusic"
//                             onNext={() =>
//                                 setMusicIndex((prev) => (prev + 1) % codingMusic.length)
//                             }
//                         />

//                         <LoopCard
//                             bigLabel="READ"
//                             eyebrow={book.mood}
//                             title={book.title}
//                             subtitle={book.author}
//                             image={book.image}
//                             count={`${bookIndex + 1}/${books.length}`}
//                             type="book"
//                             onNext={() =>
//                                 setBookIndex((prev) => (prev + 1) % books.length)
//                             }
//                         />

//                         <LoopCard
//                             bigLabel="WATCH"
//                             eyebrow={series.mood}
//                             title={series.title}
//                             subtitle={series.platform}
//                             image={series.image}
//                             count={`${seriesIndex + 1}/${webSeries.length}`}
//                             type="series"
//                             onNext={() =>
//                                 setSeriesIndex((prev) => (prev + 1) % webSeries.length)
//                             }
//                         />
//                     </div>
//                 </div>
//             </div>
//         </section>
//     );
// }

// function LoopCard({
//     bigLabel,
//     eyebrow,
//     title,
//     subtitle,
//     image,
//     count,
//     type,
//     onNext,
// }: {
//     bigLabel: string;
//     eyebrow: string;
//     title: string;
//     subtitle: string;
//     image: StaticImageData;
//     count: string;
//     type: "codingMusic" | "book" | "series";
//     onNext: () => void;
// }) {
//     return (
//         <article className="group relative min-h-[430px] overflow-hidden rounded-[26px] border border-black/10 bg-[#f7f7f7] p-5 shadow-[0_20px_65px_rgba(0,0,0,0.09)] ring-1 ring-white/60 transition-all duration-500 hover:-translate-y-2 hover:bg-white hover:shadow-[0_34px_100px_rgba(0,0,0,0.14)] sm:min-h-[465px] sm:rounded-[34px] sm:p-6 sm:shadow-[0_26px_85px_rgba(0,0,0,0.10)]">
//             {/* Background pattern */}
//             <div className="pointer-events-none absolute inset-0 opacity-[0.20] [background-image:repeating-linear-gradient(135deg,rgba(0,0,0,0.10)_0px,rgba(0,0,0,0.10)_1px,transparent_1px,transparent_7px)]" />

//             {/* Big Label */}
//             <h3 className="pointer-events-none absolute left-4 top-5 font-mono text-[44px] font-black uppercase tracking-[0.02em] text-black/[0.055] sm:left-5 sm:text-[60px]">
//                 {bigLabel}
//             </h3>

//             {/* Side Label */}
//             <p className="absolute left-4 top-[118px] -rotate-90 origin-left font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-black/25 sm:left-5 sm:top-[135px] sm:text-[12px]">
//                 {eyebrow}
//             </p>

//             {/* Count */}
//             <span className="absolute right-4 top-5 rounded-full border border-black/10 bg-white/70 px-3 py-1.5 font-mono text-[10px] font-bold text-black/40 backdrop-blur-md sm:right-5 sm:px-4 sm:py-2 sm:text-[11px]">
//                 {count}
//             </span>

//             <div className="relative z-10 flex min-h-[385px] flex-col items-center justify-center sm:min-h-[405px]">
//                 {/* Visual */}
//                 <div className="relative flex h-[250px] w-full items-center justify-center sm:h-[280px]">
//                     {type === "codingMusic" && (
//                         <div className="absolute left-[48%] h-[165px] w-[165px] rounded-full bg-[repeating-radial-gradient(circle,#a86438_0px,#a86438_5px,#82431f_6px,#82431f_10px)] shadow-[0_24px_70px_rgba(0,0,0,0.22)] transition-all duration-700 group-hover:rotate-[45deg] group-hover:scale-105 sm:h-[200px] sm:w-[200px]">
//                             <div className="absolute left-1/2 top-1/2 h-12 w-12 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#f7f7f7] shadow-inner sm:h-14 sm:w-14" />
//                         </div>
//                     )}

//                     {type === "book" && (
//                         <div className="absolute h-[215px] w-[142px] translate-x-7 rotate-[7deg] rounded-[14px] bg-black/10 shadow-[0_24px_70px_rgba(0,0,0,0.18)] transition-all duration-700 group-hover:translate-x-10 group-hover:rotate-[10deg] sm:h-[245px] sm:w-[162px]" />
//                     )}

//                     {type === "series" && (
//                         <div className="absolute h-[190px] w-[150px] translate-x-7 rotate-[8deg] rounded-[24px] bg-[#ff412f]/22 blur-2xl transition-all duration-700 group-hover:scale-110 group-hover:bg-[#ff412f]/30 sm:h-[215px] sm:w-[172px]" />
//                     )}

//                     {/* Image */}
//                     <div className="relative z-10 h-[215px] w-[174px] overflow-hidden rounded-[16px] bg-[#151515] shadow-[0_24px_70px_rgba(0,0,0,0.20)] ring-1 ring-black/10 transition-all duration-700 group-hover:-rotate-2 group-hover:scale-[1.035] sm:h-[240px] sm:w-[195px] sm:rounded-[18px] sm:shadow-[0_28px_80px_rgba(0,0,0,0.22)]">
//                         <Image
//                             src={image}
//                             alt={title}
//                             fill
//                             sizes="(max-width: 640px) 174px, 195px"
//                             className="object-fill transition duration-700 group-hover:scale-110"
//                         />

//                         <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-white/10" />

//                         <button
//                             type="button"
//                             onClick={onNext}
//                             className="absolute right-3 top-1/2 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full bg-white/20 text-[23px] text-white shadow-lg backdrop-blur-md transition-all duration-300 hover:scale-110 hover:bg-[#ff412f] sm:h-11 sm:w-11 sm:text-[25px]"
//                             aria-label={`Next ${bigLabel}`}
//                         >
//                             ›
//                         </button>
//                     </div>
//                 </div>

//                 {/* Text */}
//                 <div className="mt-4 text-center sm:mt-5">
//                     <p className="font-mono text-[10px] font-black uppercase tracking-[0.18em] text-[#ff412f] sm:text-[11px] sm:tracking-[0.2em]">
//                         {eyebrow}
//                     </p>

//                     <h4 className="mt-2 text-[23px] font-black leading-[0.98] tracking-[-0.06em] text-black sm:text-[30px] sm:leading-[0.95]">
//                         {title}
//                     </h4>

//                     <p className="mt-2 font-mono text-[12px] text-black/45 sm:text-[13px]">
//                         {subtitle}
//                     </p>
//                 </div>
//             </div>

//             {/* Bottom Hover Line */}
//             <div className="pointer-events-none absolute bottom-0 left-0 h-[3px] w-0 bg-[#ff412f] transition-all duration-700 group-hover:w-full" />
//         </article>
//     );
// }



















"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Playfair_Display } from "next/font/google";
import Image, { StaticImageData } from "next/image";

import listen1 from "@/public/images/About/munchies/1.jpg";
import listen2 from "@/public/images/About/munchies/2.jpg";
import listen3 from "@/public/images/About/munchies/3.jpg";
import listen4 from "@/public/images/About/munchies/4.jpg";
import listen5 from "@/public/images/About/munchies/5.jpg";
import listen6 from "@/public/images/About/munchies/6.jpg";

import book1 from "@/public/images/About/munchies/books/1.jpg";
import book2 from "@/public/images/About/munchies/books/2.jpg";
import book3 from "@/public/images/About/munchies/books/3.jpg";
import book4 from "@/public/images/About/munchies/books/4.jpg";
import book5 from "@/public/images/About/munchies/books/5.jpg";
import book6 from "@/public/images/About/munchies/books/6.jpg";

import series1 from "@/public/images/About/munchies/series/1.jpg";
import series2 from "@/public/images/About/munchies/series/2.jpg";
import series3 from "@/public/images/About/munchies/series/3.jpg";
import series4 from "@/public/images/About/munchies/series/4.jpg";
import series5 from "@/public/images/About/munchies/series/5.jpg";
import series6 from "@/public/images/About/munchies/series/6.jpg";
import series7 from "@/public/images/About/munchies/series/7.jpg";
import series8 from "@/public/images/About/munchies/series/8.jpg";
import series9 from "@/public/images/About/munchies/series/9.jpg";
import series10 from "@/public/images/About/munchies/series/10.jpg";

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

const codingMusic = [
    {
        title: "Die With A Smile",
        artist: "Bruno Mars & Lady Gaga",
        image: listen1,
        mood: "soft coding",
    },
    {
        title: "Blinding Lights",
        artist: "The Weeknd",
        image: listen2,
        mood: "night coding",
    },
    {
        title: "Saiyaara",
        artist: "Saiyaara",
        image: listen3,
        mood: "emotional loop",
    },
    {
        title: "Born To Die",
        artist: "Lana Del Rey",
        image: listen4,
        mood: "deep focus",
    },
    {
        title: "Lover",
        artist: "Taylor Swift",
        image: listen5,
        mood: "calm mood",
    },
    {
        title: "Nadaan Parindey",
        artist: "Rockstar",
        image: listen6,
        mood: "soulful loop",
    },
];

const books = [
    {
        title: "Rich Dad Poor Dad",
        author: "Robert T. Kiyosaki",
        image: book1,
        mood: "money mindset",
    },
    {
        title: "It Ends With Us",
        author: "Colleen Hoover",
        image: book2,
        mood: "emotional read",
    },
    {
        title: "The Psychology of Money",
        author: "Morgan Housel",
        image: book3,
        mood: "finance book",
    },
    {
        title: "Atomic Habits",
        author: "James Clear",
        image: book4,
        mood: "habit book",
    },
    {
        title: "They Both Die at the End",
        author: "Adam Silvera",
        image: book5,
        mood: "story book",
    },
    {
        title: "Maybe in Another Life",
        author: "Taylor Jenkins Reid",
        image: book6,
        mood: "fiction read",
    },
];

const webSeries = [
    {
        title: "Money Heist",
        platform: "Netflix",
        image: series2,
        mood: "thriller watch",
    },
    {
        title: "Dark",
        platform: "Netflix",
        image: series1,
        mood: "mind bending",
    },
    {
        title: "3 Body Problem",
        platform: "Netflix",
        image: series3,
        mood: "sci-fi mood",
    },
    {
        title: "Wednesday",
        platform: "Netflix",
        image: series4,
        mood: "dark comedy",
    },
    {
        title: "Alice in Borderland",
        platform: "Netflix",
        image: series5,
        mood: "survival game",
    },
    {
        title: "Asur",
        platform: "JioCinema",
        image: series6,
        mood: "crime thriller",
    },
    {
        title: "Kaleidoscope",
        platform: "Netflix",
        image: series7,
        mood: "heist puzzle",
    },
    {
        title: "Stranger Things",
        platform: "Netflix",
        image: series8,
        mood: "comfort binge",
    },
    {
        title: "The Protector",
        platform: "Netflix",
        image: series9,
        mood: "fantasy action",
    },
    {
        title: "The Wheel of Time",
        platform: "Prime Video",
        image: series10,
        mood: "fantasy action",
    },
];

export default function MentalMunchies() {
    const [musicIndex, setMusicIndex] = useState(0);
    const [bookIndex, setBookIndex] = useState(0);
    const [seriesIndex, setSeriesIndex] = useState(0);

    const music = codingMusic[musicIndex];
    const book = books[bookIndex];
    const series = webSeries[seriesIndex];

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
                            Mental Munchies
                        </p>
                    </div>

                    <p className="text-center text-[12px] font-semibold tracking-[-0.03em] text-[#2b2b2b] sm:text-[18px]">
                        (MS — 06)
                    </p>

                    <p className="text-right text-[12px] font-semibold tracking-[-0.03em] text-[#2b2b2b] sm:text-[18px]">
                        Loops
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
                        <h2 className="max-w-[980px] text-[clamp(2.85rem,13vw,8rem)] font-light leading-[0.92] tracking-[-0.085em] text-black sm:text-[clamp(3rem,6vw,8rem)] sm:leading-[0.9]">
                            Coding with{" "}
                            <span
                                className={`${playfair.className} font-black italic text-[#ff412f]`}
                            >
                                music,
                            </span>
                            <br />
                            books & web series.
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
                        A small personal shelf of what I listen to while coding, what I
                        read for growth, and what I watch on relaxed weekends.
                    </motion.p>
                </div>

                {/* Premium Board */}
                <motion.div
                    variants={fadeUp}
                    initial="hidden"
                    whileInView="show"
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ ...simpleTransition, delay: 0.12 }}
                    className="relative mt-10 overflow-hidden rounded-[28px] border border-black/10 bg-white/55 p-4 shadow-[0_24px_80px_rgba(0,0,0,0.10)] backdrop-blur-md sm:mt-14 sm:rounded-[40px] sm:p-7 sm:shadow-[0_35px_110px_rgba(0,0,0,0.12)] lg:p-10"
                >
                    <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_20%_25%,rgba(255,65,47,0.11),transparent_32%),radial-gradient(circle_at_82%_78%,rgba(0,0,0,0.06),transparent_34%)]" />

                    <motion.div
                        variants={fadeUp}
                        initial="hidden"
                        whileInView="show"
                        viewport={{ once: true, amount: 0.35 }}
                        transition={{ ...simpleTransition, delay: 0.2 }}
                        className="relative z-10 flex items-center justify-center gap-3 text-center sm:gap-4"
                    >
                        <span className="text-[20px] text-[#ff412f] sm:text-[28px]">
                            ✦
                        </span>

                        <p className="font-mono text-[11px] font-black uppercase tracking-[0.16em] text-black/45 sm:text-[22px] sm:tracking-[0.28em]">
                            Mental Munchies On Loop
                        </p>

                        <span className="text-[20px] text-[#ff412f] sm:text-[28px]">
                            ✦
                        </span>
                    </motion.div>

                    <div className="relative z-10 mt-8 grid gap-5 md:grid-cols-2 lg:mt-12 lg:grid-cols-3 lg:gap-6">
                        <LoopCard
                            index={0}
                            bigLabel="CODE"
                            eyebrow={music.mood}
                            title={music.title}
                            subtitle={music.artist}
                            image={music.image}
                            count={`${musicIndex + 1}/${codingMusic.length}`}
                            type="codingMusic"
                            onNext={() =>
                                setMusicIndex((prev) => (prev + 1) % codingMusic.length)
                            }
                        />

                        <LoopCard
                            index={1}
                            bigLabel="READ"
                            eyebrow={book.mood}
                            title={book.title}
                            subtitle={book.author}
                            image={book.image}
                            count={`${bookIndex + 1}/${books.length}`}
                            type="book"
                            onNext={() =>
                                setBookIndex((prev) => (prev + 1) % books.length)
                            }
                        />

                        <LoopCard
                            index={2}
                            bigLabel="WATCH"
                            eyebrow={series.mood}
                            title={series.title}
                            subtitle={series.platform}
                            image={series.image}
                            count={`${seriesIndex + 1}/${webSeries.length}`}
                            type="series"
                            onNext={() =>
                                setSeriesIndex((prev) => (prev + 1) % webSeries.length)
                            }
                        />
                    </div>
                </motion.div>
            </div>
        </section>
    );
}

function LoopCard({
    index,
    bigLabel,
    eyebrow,
    title,
    subtitle,
    image,
    count,
    type,
    onNext,
}: {
    index: number;
    bigLabel: string;
    eyebrow: string;
    title: string;
    subtitle: string;
    image: StaticImageData;
    count: string;
    type: "codingMusic" | "book" | "series";
    onNext: () => void;
}) {
    return (
        <motion.article
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.25 }}
            transition={{
                ...simpleTransition,
                delay: 0.25 + index * 0.18,
            }}
            className="group relative min-h-[430px] overflow-hidden rounded-[26px] border border-black/10 bg-[#f7f7f7] p-5 shadow-[0_20px_65px_rgba(0,0,0,0.09)] ring-1 ring-white/60 transition-all duration-500 hover:-translate-y-2 hover:bg-white hover:shadow-[0_34px_100px_rgba(0,0,0,0.14)] sm:min-h-[465px] sm:rounded-[34px] sm:p-6 sm:shadow-[0_26px_85px_rgba(0,0,0,0.10)]"
        >
            {/* Background pattern */}
            <div className="pointer-events-none absolute inset-0 opacity-[0.20] [background-image:repeating-linear-gradient(135deg,rgba(0,0,0,0.10)_0px,rgba(0,0,0,0.10)_1px,transparent_1px,transparent_7px)]" />

            {/* Big Label */}
            <h3 className="pointer-events-none absolute left-4 top-5 font-mono text-[44px] font-black uppercase tracking-[0.02em] text-black/[0.055] sm:left-5 sm:text-[60px]">
                {bigLabel}
            </h3>

            {/* Side Label */}
            <p className="absolute left-4 top-[118px] -rotate-90 origin-left font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-black/25 sm:left-5 sm:top-[135px] sm:text-[12px]">
                {eyebrow}
            </p>

            {/* Count */}
            <span className="absolute right-4 top-5 rounded-full border border-black/10 bg-white/70 px-3 py-1.5 font-mono text-[10px] font-bold text-black/40 backdrop-blur-md sm:right-5 sm:px-4 sm:py-2 sm:text-[11px]">
                {count}
            </span>

            <div className="relative z-10 flex min-h-[385px] flex-col items-center justify-center sm:min-h-[405px]">
                {/* Visual */}
                <div className="relative flex h-[250px] w-full items-center justify-center sm:h-[280px]">
                    {type === "codingMusic" && (
                        <div className="absolute left-[48%] h-[165px] w-[165px] rounded-full bg-[repeating-radial-gradient(circle,#a86438_0px,#a86438_5px,#82431f_6px,#82431f_10px)] shadow-[0_24px_70px_rgba(0,0,0,0.22)] transition-all duration-700 group-hover:rotate-[45deg] group-hover:scale-105 sm:h-[200px] sm:w-[200px]">
                            <div className="absolute left-1/2 top-1/2 h-12 w-12 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#f7f7f7] shadow-inner sm:h-14 sm:w-14" />
                        </div>
                    )}

                    {type === "book" && (
                        <div className="absolute h-[215px] w-[142px] translate-x-7 rotate-[7deg] rounded-[14px] bg-black/10 shadow-[0_24px_70px_rgba(0,0,0,0.18)] transition-all duration-700 group-hover:translate-x-10 group-hover:rotate-[10deg] sm:h-[245px] sm:w-[162px]" />
                    )}

                    {type === "series" && (
                        <div className="absolute h-[190px] w-[150px] translate-x-7 rotate-[8deg] rounded-[24px] bg-[#ff412f]/22 blur-2xl transition-all duration-700 group-hover:scale-110 group-hover:bg-[#ff412f]/30 sm:h-[215px] sm:w-[172px]" />
                    )}

                    {/* Image */}
                    <div className="relative z-10 h-[215px] w-[174px] overflow-hidden rounded-[16px] bg-[#151515] shadow-[0_24px_70px_rgba(0,0,0,0.20)] ring-1 ring-black/10 transition-all duration-700 group-hover:-rotate-2 group-hover:scale-[1.035] sm:h-[240px] sm:w-[195px] sm:rounded-[18px] sm:shadow-[0_28px_80px_rgba(0,0,0,0.22)]">
                        <Image
                            src={image}
                            alt={title}
                            fill
                            sizes="(max-width: 640px) 174px, 195px"
                            className="object-fill transition duration-700 group-hover:scale-110"
                        />

                        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-white/10" />

                        <button
                            type="button"
                            onClick={onNext}
                            className="absolute right-3 top-1/2 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full bg-white/20 text-[23px] text-white shadow-lg backdrop-blur-md transition-all duration-300 hover:scale-110 hover:bg-[#ff412f] sm:h-11 sm:w-11 sm:text-[25px]"
                            aria-label={`Next ${bigLabel}`}
                        >
                            ›
                        </button>
                    </div>
                </div>

                {/* Text */}
                <div className="mt-4 text-center sm:mt-5">
                    <p className="font-mono text-[10px] font-black uppercase tracking-[0.18em] text-[#ff412f] sm:text-[11px] sm:tracking-[0.2em]">
                        {eyebrow}
                    </p>

                    <h4 className="mt-2 text-[23px] font-black leading-[0.98] tracking-[-0.06em] text-black sm:text-[30px] sm:leading-[0.95]">
                        {title}
                    </h4>

                    <p className="mt-2 font-mono text-[12px] text-black/45 sm:text-[13px]">
                        {subtitle}
                    </p>
                </div>
            </div>

            {/* Bottom Hover Line */}
            <div className="pointer-events-none absolute bottom-0 left-0 h-[3px] w-0 bg-[#ff412f] transition-all duration-700 group-hover:w-full" />
        </motion.article>
    );
}