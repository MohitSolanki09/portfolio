// import Image from "next/image";
// import { Playfair_Display } from "next/font/google";

// const playfair = Playfair_Display({
//     subsets: ["latin"],
//     weight: ["700", "800", "900"],
//     style: ["italic"],
// });

// const projects = [
//     {
//         title: "Vancouver Lookout",
//         year: "2026",
//         description:
//             "Premium travel experience website for Vancouver Lookout with smooth sections, clean UI and responsive design.",
//         image: "/images/projects/vancouver-lookout.jpg",
//         tags: ["Next.js", "Tailwind"],
//         href: "https://vancouverlookout.com",
//         bg: "from-[#111111] to-[#ff412f]",
//     },
//     {
//         title: "MindBuild",
//         year: "2026",
//         description:
//             "Modern web design and development agency website with premium UI, service sections, work showcase and responsive business layout.",
//         image: "/images/projects/mindbuild.jpg",
//         tags: ["Next.js", "Tailwind"],
//         href: "https://mindbuild.in",
//         bg: "from-[#111111] to-[#ff412f]",
//     },
//     {
//         title: "Sanvicasa Group",
//         year: "2025",
//         description:
//             "Real estate developer website for Sanvicasa Group, showcasing premium residential and commercial projects with clean sections and responsive UI.",
//         image: "/images/projects/sanvicasa-group.jpg",
//         tags: ["React", "Tailwind", "UI"],
//         href: "https://sanvicasagroup.in/",
//         bg: "from-[#111111] to-[#ff412f]",
//     },
//     {
//         title: "Varni Chem Impex",
//         year: "2025",
//         description:
//             "Chemical manufacturer and exporter website for Varni Chem Impex, showcasing products, facilities, certifications and business enquiries.",
//         image: "/images/projects/varni-chem-impex.jpg",
//         tags: ["React", "UI"],
//         href: "https://varnichemimpex.com/",
//         bg: "from-[#111111] to-[#ff412f]",
//     },
// ];

// const projectRows = projects.reduce<(typeof projects)[]>((rows, project, index) => {
//     if (index % 2 === 0) {
//         rows.push([project]);
//     } else {
//         rows[rows.length - 1].push(project);
//     }

//     return rows;
// }, []);

// export default function FeaturedWork() {
//     return (
//         <section
//             id="projects"
//             className="relative overflow-visible bg-[#e9e9e9] px-4 py-16 text-[#171717] sm:px-6 sm:py-20 lg:px-10 lg:py-24"
//         >
//             <div className="mx-auto w-full max-w-[1440px] border-t border-black/10 pt-7 sm:pt-9">
//                 {/* Top Meta Row */}
//                 <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-3 sm:gap-4">
//                     <div className="flex items-center gap-2.5 sm:gap-3">
//                         <span className="h-3 w-3 rounded-[4px] bg-[#ff412f] sm:h-3.5 sm:w-3.5" />

//                         <p className="text-[13px] font-semibold tracking-[-0.03em] text-[#222] sm:text-[18px]">
//                             Projects
//                         </p>
//                     </div>

//                     <p className="text-center text-[12px] font-semibold tracking-[-0.03em] text-[#2b2b2b] sm:text-[18px]">
//                         (MS — 01)
//                     </p>

//                     <p className="text-right text-[12px] font-semibold tracking-[-0.03em] text-[#2b2b2b] sm:text-[18px]">
//                         2023 - 2026
//                     </p>
//                 </div>

//                 {/* Big Title */}

//                 <div className="relative mt-10 h-[128px] overflow-hidden sm:mt-14 sm:h-[145px] md:h-[155px] lg:h-[190px]">
//                     <h2 className="pointer-events-none absolute left-1/2 top-0 w-full -translate-x-1/2 select-none text-center leading-[0.88] tracking-[-0.09em] text-[#111]/70">
//                         <span
//                             className={`${playfair.className} block text-[clamp(3.2rem,16vw,13rem)] font-black italic sm:inline sm:text-[clamp(5rem,14vw,13rem)]`}
//                         >
//                             Featured
//                         </span>

//                         <span className="block text-[clamp(3.2rem,16vw,13rem)] font-light sm:ml-3 sm:inline sm:text-[clamp(5rem,14vw,13rem)]">
//                             Work
//                         </span>
//                     </h2>
//                 </div>

//                 {/* Project Cards - Proper Stacking Effect */}
//                 <div className="relative z-10 -mt-3 sm:-mt-8 lg:-mt-16">
//                     {projectRows.map((row, rowIndex) => (
//                         <div
//                             key={rowIndex}
//                             className="relative mb-5 grid gap-5 md:grid-cols-2 lg:sticky lg:top-[104px] lg:mb-6 lg:gap-6"
//                             style={{ zIndex: rowIndex + 10 }}
//                         >
//                             {row.map((project) => (
//                                 <a
//                                     key={project.title}
//                                     href={project.href}
//                                     target={project.href !== "#" ? "_blank" : undefined}
//                                     rel={project.href !== "#" ? "noreferrer" : undefined}
//                                     className="group relative isolate block overflow-hidden rounded-[20px] bg-[#f3f3f3] p-3 shadow-[0_18px_60px_rgba(0,0,0,0.06)] ring-1 ring-black/5 transition duration-300 hover:-translate-y-2 hover:bg-[#f7f7f7] hover:shadow-[0_28px_80px_rgba(0,0,0,0.10)] sm:rounded-[28px]"
//                                 >
//                                     {/* Soft Pattern Background */}
//                                     <div className="pointer-events-none absolute inset-0 z-0 opacity-[0.28] [background-image:repeating-linear-gradient(135deg,rgba(0,0,0,0.08)_0px,rgba(0,0,0,0.08)_1px,transparent_1px,transparent_6px)]" />

//                                     {/* Image Area */}
//                                     <div
//                                         className={`relative z-10 flex aspect-[4/3] items-center justify-center overflow-hidden rounded-[15px] bg-gradient-to-br ${project.bg} sm:aspect-[16/9] sm:rounded-[22px]`}
//                                     >
//                                         <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(255,255,255,0.35),transparent_35%)]" />

//                                         <Image
//                                             src={project.image}
//                                             alt={project.title}
//                                             width={850}
//                                             height={520}
//                                             className="relative z-10 h-full w-full object-cover object-top transition duration-500 group-hover:scale-[1.05]"
//                                         />
//                                     </div>

//                                     {/* Card Content */}
//                                     <div className="relative z-10 grid gap-4 px-1 pb-2 pt-5 sm:grid-cols-[1fr_auto] sm:gap-5 sm:px-4">
//                                         <div>
//                                             <h3 className="text-[20px] font-bold tracking-[-0.04em] text-[#151515] sm:text-[20px] md:text-[19px] lg:text-[20px]">
//                                                 {project.title}
//                                             </h3>

//                                             <p className="mt-1 text-[14px] font-medium text-[#747474] sm:text-[15px]">
//                                                 {project.year}
//                                             </p>

//                                             <p className="mt-2 text-[14px] font-medium leading-[1.55] text-[#ff412f] sm:text-[16px] md:text-[14px] lg:text-[16px]">
//                                                 {project.description}
//                                             </p>
//                                         </div>

//                                         <div className="flex flex-wrap gap-2 sm:flex-row sm:justify-end md:max-w-[170px] lg:max-w-none">
//                                             {project.tags.map((tag) => (
//                                                 <span
//                                                     key={tag}
//                                                     className="grid h-10 min-w-12 place-items-center rounded-full bg-[#eeeeee] px-4 text-[12px] font-bold text-[#333] shadow-sm sm:h-12 sm:min-w-16 sm:text-[15px] md:h-10 md:min-w-12 md:text-[12px] lg:h-12 lg:min-w-16 lg:text-[15px]"
//                                                 >
//                                                     {tag}
//                                                 </span>
//                                             ))}
//                                         </div>
//                                     </div>
//                                 </a>
//                             ))}
//                         </div>
//                     ))}
//                 </div>
//             </div>
//         </section>
//     );
// }






"use client";

import Image from "next/image";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { Playfair_Display } from "next/font/google";
import type { MouseEvent } from "react";

const playfair = Playfair_Display({
    subsets: ["latin"],
    weight: ["700", "800", "900"],
    style: ["italic"],
});

const premiumEase = [0.16, 1, 0.3, 1] as const;

const projects = [
    {
        title: "Vancouver Lookout",
        year: "2026",
        description:
            "Premium travel experience website for Vancouver Lookout with smooth sections, clean UI and responsive design.",
        image: "/images/projects/vancouver-lookout.jpg",
        tags: ["Next.js", "Tailwind"],
        href: "https://vancouverlookout.com",
        bg: "from-[#111111] to-[#ff412f]",
    },
    {
        title: "MindBuild",
        year: "2026",
        description:
            "Modern web design and development agency website with premium UI, service sections, work showcase and responsive business layout.",
        image: "/images/projects/mindbuild.jpg",
        tags: ["Next.js", "Tailwind"],
        href: "https://mindbuild.in",
        bg: "from-[#111111] to-[#ff412f]",
    },
    {
        title: "Sanvicasa Group",
        year: "2025",
        description:
            "Real estate developer website for Sanvicasa Group, showcasing premium residential and commercial projects with clean sections and responsive UI.",
        image: "/images/projects/sanvicasa-group.jpg",
        tags: ["React", "Tailwind", "UI"],
        href: "https://sanvicasagroup.in/",
        bg: "from-[#111111] to-[#ff412f]",
    },
    {
        title: "Varni Chem Impex",
        year: "2025",
        description:
            "Chemical manufacturer and exporter website for Varni Chem Impex, showcasing products, facilities, certifications, business enquiries and a clean product-focused user experience.",
        image: "/images/projects/varni-chem-impex.jpg",
        tags: ["React", "UI"],
        href: "https://varnichemimpex.com/",
        bg: "from-[#111111] to-[#ff412f]",
    },
];

const projectRows = projects.reduce<(typeof projects)[]>((rows, project, index) => {
    if (index % 2 === 0) {
        rows.push([project]);
    } else {
        rows[rows.length - 1].push(project);
    }

    return rows;
}, []);

export default function FeaturedWork() {
    return (
        <section
            id="projects"
            className="relative overflow-visible bg-[#e9e9e9] px-4 py-16 text-[#171717] sm:px-6 sm:py-20 lg:px-10 lg:py-24"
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
                        transition={{ duration: 1.35, delay: 0.15, ease: premiumEase }}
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
                            transition={{ duration: 0.65, delay: 0.15, ease: premiumEase }}
                            className="h-3 w-3 rounded-[4px] bg-[#ff412f] sm:h-3.5 sm:w-3.5"
                        />

                        <p className="text-[13px] font-semibold tracking-[-0.03em] text-[#222] sm:text-[18px]">
                            Projects
                        </p>
                    </div>

                    <p className="text-center text-[12px] font-semibold tracking-[-0.03em] text-[#2b2b2b] sm:text-[18px]">
                        (MS — 01)
                    </p>

                    <p className="text-right text-[12px] font-semibold tracking-[-0.03em] text-[#2b2b2b] sm:text-[18px]">
                        2023 - 2026
                    </p>
                </motion.div>


                {/* Big Title */}
                <div className="relative mt-10 h-[150px] overflow-visible sm:mt-14 sm:h-[170px] md:h-[185px] lg:h-[220px]">
                    <h2 className="pointer-events-none absolute left-1/2 top-0 w-full -translate-x-1/2 select-none text-center leading-[0.88] tracking-[-0.09em] text-[#111]/70">
                        <span className="inline-block overflow-hidden pb-3 align-bottom">
                            <motion.span
                                initial={{ y: "105%", rotate: 4, filter: "blur(16px)" }}
                                whileInView={{ y: "0%", rotate: 0, filter: "blur(0px)" }}
                                viewport={{ once: true, margin: "-40px" }}
                                transition={{
                                    duration: 1.05,
                                    delay: 0.05,
                                    ease: premiumEase,
                                }}
                                className={`${playfair.className} block text-[clamp(3.2rem,16vw,13rem)] font-black italic sm:inline-block sm:text-[clamp(5rem,14vw,13rem)]`}
                            >
                                Featured
                            </motion.span>
                        </span>

                        <span className="block overflow-hidden pb-3 align-bottom sm:ml-3 sm:inline-block">
                            <motion.span
                                initial={{ y: "105%", rotate: -4, filter: "blur(16px)" }}
                                whileInView={{ y: "0%", rotate: 0, filter: "blur(0px)" }}
                                viewport={{ once: true, margin: "-40px" }}
                                transition={{
                                    duration: 1.05,
                                    delay: 0.18,
                                    ease: premiumEase,
                                }}
                                className="block text-[clamp(3.2rem,16vw,13rem)] font-light sm:inline-block sm:text-[clamp(5rem,14vw,13rem)]"
                            >
                                Work
                            </motion.span>
                        </span>
                    </h2>
                </div>

                {/* Project Cards */}
                <div className="relative z-10 -mt-3 sm:-mt-8 lg:-mt-16">
                    {projectRows.map((row, rowIndex) => (
                        <div
                            key={rowIndex}
                            className="relative mb-5 grid gap-5 md:grid-cols-2 lg:sticky lg:top-[104px] lg:mb-6 lg:gap-6"
                            style={{ zIndex: rowIndex + 10 }}
                        >
                            {row.map((project, index) => (
                                <PremiumProjectCard
                                    key={project.title}
                                    project={project}
                                    delay={rowIndex * 0.16 + index * 0.1}
                                />
                            ))}
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}

function PremiumProjectCard({
    project,
    delay,
}: {
    project: (typeof projects)[number];
    delay: number;
}) {
    const rawX = useMotionValue(0);
    const rawY = useMotionValue(0);

    const mouseX = useMotionValue(50);
    const mouseY = useMotionValue(50);

    const springX = useSpring(rawX, {
        stiffness: 160,
        damping: 22,
        mass: 0.45,
    });

    const springY = useSpring(rawY, {
        stiffness: 160,
        damping: 22,
        mass: 0.45,
    });

    const rotateX = useTransform(springY, [-0.5, 0.5], [5, -5]);
    const rotateY = useTransform(springX, [-0.5, 0.5], [-5, 5]);

    const glowBackground = useTransform(
        [mouseX, mouseY],
        ([latestX, latestY]) =>
            `radial-gradient(circle at ${latestX}% ${latestY}%, rgba(255,65,47,0.22), transparent 34%)`
    );

    const handleMove = (event: MouseEvent<HTMLAnchorElement>) => {
        const rect = event.currentTarget.getBoundingClientRect();

        rawX.set((event.clientX - rect.left) / rect.width - 0.5);
        rawY.set((event.clientY - rect.top) / rect.height - 0.5);

        mouseX.set(((event.clientX - rect.left) / rect.width) * 100);
        mouseY.set(((event.clientY - rect.top) / rect.height) * 100);
    };

    const handleLeave = () => {
        rawX.set(0);
        rawY.set(0);
        mouseX.set(50);
        mouseY.set(50);
    };

    return (
        // <motion.div
        //     initial={{
        //         y: 90,
        //         rotateX: 12,
        //         scale: 0.96,
        //         opacity: 0,
        //         clipPath: "inset(16% 0% 16% 0% round 28px)",
        //         filter: "blur(16px)",
        //     }}
        //     whileInView={{
        //         y: 0,
        //         rotateX: 0,
        //         scale: 1,
        //         opacity: 1,
        //         clipPath: "inset(0% 0% 0% 0% round 28px)",
        //         filter: "blur(0px)",
        //     }}
        //     viewport={{ once: true, margin: "-80px" }}
        //     transition={{ duration: 1.1, delay, ease: premiumEase }}
        //     style={{
        //         transformPerspective: 1000,
        //         transformStyle: "preserve-3d",
        //     }}
        // >
        //     <motion.a
        //         href={project.href}
        //         target={project.href !== "#" ? "_blank" : undefined}
        //         rel={project.href !== "#" ? "noreferrer" : undefined}
        //         onMouseMove={handleMove}
        //         onMouseLeave={handleLeave}
        //         style={{
        //             rotateX,
        //             rotateY,
        //             transformPerspective: 1000,
        //             transformStyle: "preserve-3d",
        //         }}
        //         className="group relative isolate block overflow-hidden rounded-[20px] bg-[#f3f3f3] p-3 shadow-[0_18px_60px_rgba(0,0,0,0.06)] ring-1 ring-black/5 transition duration-500 hover:-translate-y-2 hover:bg-[#f7f7f7] hover:shadow-[0_30px_90px_rgba(0,0,0,0.12)] sm:rounded-[28px]"
        //     >
        //         {/* Soft Pattern Background */}
        //         <div className="pointer-events-none absolute inset-0 z-0 opacity-[0.28] [background-image:repeating-linear-gradient(135deg,rgba(0,0,0,0.08)_0px,rgba(0,0,0,0.08)_1px,transparent_1px,transparent_6px)]" />

        //         {/* Cursor Glow */}
        //         <motion.div
        //             className="pointer-events-none absolute inset-0 z-[1] opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        //             style={{ background: glowBackground }}
        //         />

        //         {/* Image Area */}
        //         <motion.div
        //             style={{ transform: "translateZ(28px)" }}
        //             className={`relative z-10 flex aspect-[4/3] items-center justify-center overflow-hidden rounded-[15px] bg-gradient-to-br ${project.bg} sm:aspect-[16/9] sm:rounded-[22px]`}
        //         >
        //             <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(255,255,255,0.35),transparent_35%)]" />

        //             <Image
        //                 src={project.image}
        //                 alt={project.title}
        //                 width={850}
        //                 height={520}
        //                 className="relative z-10 h-full w-full object-cover object-top transition duration-700"
        //             />

        //             {/* Premium shine */}
        //             <div className="pointer-events-none absolute inset-y-0 left-[-70%] z-20 w-[45%] rotate-12 bg-gradient-to-r from-transparent via-white/30 to-transparent transition-all duration-1000 group-hover:left-[125%]" />
        //         </motion.div>

        //         {/* Card Content */}
        //         <motion.div
        //             style={{ transform: "translateZ(18px)" }}
        //             className="relative z-10 grid gap-4 px-1 pb-2 pt-5 sm:grid-cols-[1fr_auto] sm:gap-5 sm:px-4"
        //         >
        //             <div>
        //                 <h3 className="text-[20px] font-bold tracking-[-0.04em] text-[#151515] sm:text-[20px] md:text-[19px] lg:text-[20px]">
        //                     {project.title}
        //                 </h3>

        //                 <p className="mt-1 text-[14px] font-medium text-[#747474] sm:text-[15px]">
        //                     {project.year}
        //                 </p>

        //                 <p className="mt-2 text-[14px] font-medium leading-[1.55] text-[#ff412f] sm:text-[16px] md:text-[14px] lg:text-[16px]">
        //                     {project.description}
        //                 </p>
        //             </div>

        //             <div className="flex flex-wrap gap-2 sm:flex-row sm:justify-end md:max-w-[170px] lg:max-w-none">
        //                 {project.tags.map((tag) => (
        //                     <span
        //                         key={tag}
        //                         className="grid h-10 min-w-12 place-items-center rounded-full bg-[#eeeeee] px-4 text-[12px] font-bold text-[#333] shadow-sm transition duration-300 group-hover:bg-white sm:h-12 sm:min-w-16 sm:text-[15px] md:h-10 md:min-w-12 md:text-[12px] lg:h-12 lg:min-w-16 lg:text-[15px]"
        //                     >
        //                         {tag}
        //                     </span>
        //                 ))}
        //             </div>
        //         </motion.div>
        //     </motion.a>
        // </motion.div>
        <motion.div
            initial={{
                y: 90,
                opacity: 0,
                clipPath: "inset(16% 0% 16% 0% round 28px)",
                filter: "blur(16px)",
            }}
            whileInView={{
                y: 0,
                opacity: 1,
                clipPath: "inset(0% 0% 0% 0% round 28px)",
                filter: "blur(0px)",
            }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 1.1, delay, ease: premiumEase }}
        >
            <a
                href={project.href}
                target={project.href !== "#" ? "_blank" : undefined}
                rel={project.href !== "#" ? "noreferrer" : undefined}
                onMouseMove={handleMove}
                onMouseLeave={handleLeave}
                className="group relative isolate block overflow-hidden rounded-[20px] bg-[#f3f3f3] p-3 shadow-[0_18px_60px_rgba(0,0,0,0.06)] ring-1 ring-black/5 transition duration-500 hover:bg-[#f7f7f7] hover:shadow-[0_30px_90px_rgba(0,0,0,0.12)] sm:rounded-[28px]"
            >
                {/* Soft Pattern Background */}
                <div className="pointer-events-none absolute inset-0 z-0 opacity-[0.28] [background-image:repeating-linear-gradient(135deg,rgba(0,0,0,0.08)_0px,rgba(0,0,0,0.08)_1px,transparent_1px,transparent_6px)]" />

                {/* Cursor Glow */}
                <motion.div
                    className="pointer-events-none absolute inset-0 z-[1] opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                    style={{ background: glowBackground }}
                />

                {/* Image Area */}
                <div
                    className={`relative z-10 flex aspect-[4/3] items-center justify-center overflow-hidden rounded-[15px] bg-gradient-to-br ${project.bg} sm:aspect-[16/9] sm:rounded-[22px]`}
                >
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(255,255,255,0.35),transparent_35%)]" />

                    <Image
                        src={project.image}
                        alt={project.title}
                        width={850}
                        height={520}
                        className="relative z-10 h-full w-full object-cover object-top"
                    />

                    {/* Premium shine */}
                    <div className="pointer-events-none absolute inset-y-0 left-[-70%] z-20 w-[45%] rotate-12 bg-gradient-to-r from-transparent via-white/30 to-transparent transition-all duration-1000 group-hover:left-[125%]" />
                </div>

                {/* Card Content */}
                <div className="relative z-10 grid gap-4 px-1 pb-2 pt-5 sm:grid-cols-[1fr_auto] sm:gap-5 sm:px-4">
                    <div>
                        <h3 className="text-[20px] font-bold tracking-[-0.04em] text-[#151515] sm:text-[20px] md:text-[19px] lg:text-[20px]">
                            {project.title}
                        </h3>

                        <p className="mt-1 text-[14px] font-medium text-[#747474] sm:text-[15px]">
                            {project.year}
                        </p>

                        <p className="mt-2 text-[14px] font-medium leading-[1.55] text-[#ff412f] sm:text-[16px] md:text-[14px] lg:text-[16px]">
                            {project.description}
                        </p>
                    </div>

                    <div className="flex flex-wrap gap-2 sm:flex-row sm:justify-end md:max-w-[170px] lg:max-w-none">
                        {project.tags.map((tag) => (
                            <span
                                key={tag}
                                className="grid h-10 min-w-12 place-items-center rounded-full bg-[#eeeeee] px-4 text-[12px] font-bold text-[#333] shadow-sm transition duration-300 group-hover:bg-white sm:h-12 sm:min-w-16 sm:text-[15px] md:h-10 md:min-w-12 md:text-[12px] lg:h-12 lg:min-w-16 lg:text-[15px]"
                            >
                                {tag}
                            </span>
                        ))}
                    </div>
                </div>
            </a>
        </motion.div>
    );
}