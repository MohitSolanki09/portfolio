"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import Image from "next/image";
import profile from '@/public/images/Hero/profile.png';

const navLinks = [
    { label: "Home", href: "/" },
    { label: "Projects", href: "/#projects" },
    { label: "About", href: "/about" },
    { label: "Creative corner", href: "/creative" }
];
const RESUME_URL = "/resume/MohitSolankiResume.pdf";

export default function Header() {
    const [menuOpen, setMenuOpen] = useState(false);
    const [isScrolled, setIsScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 80);
        };

        handleScroll();
        window.addEventListener("scroll", handleScroll);

        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <header className="fixed left-0 top-0 z-50 w-full bg-transparent px-4 py-6 sm:px-6 lg:px-10">
            <div className="relative mx-auto flex max-w-[1500px] items-center justify-center">
                <Link
                    href="/"
                    className={`absolute left-0 top-1/2 flex -translate-y-1/2 items-center gap-2 rounded-full bg-white/75 px-2 py-2 shadow-sm ring-1 ring-black/5 backdrop-blur-xl transition-all duration-500 sm:gap-3 sm:px-3 ${isScrolled
                        ? "translate-x-0 opacity-100 sm:pointer-events-none sm:-translate-x-6 sm:opacity-0"
                        : "translate-x-0 opacity-100"
                        }`}
                >
                    <div className="relative h-11 w-11 overflow-hidden rounded-full bg-[#222] ring-2 ring-white">
                        <Image
                            src={profile}
                            alt="Mohit Solanki"
                            fill
                            priority
                            quality={100}
                            sizes="44px"
                            className="scale-[1.03] object-cover"
                        />
                    </div>

                    <div className="hidden leading-tight md:block">
                        <h1 className="text-[16px] font-semibold text-[#111]">Mohit</h1>
                        <p className="text-[14px] font-normal text-[#555]">
                            Open to work
                        </p>
                    </div>
                </Link>

                {/* Center Menu - Always Show */}
                <nav
                    className={`hidden items-center rounded-full bg-white/75 px-3 py-2 shadow-sm ring-1 ring-black/5 backdrop-blur-xl transition-all duration-500 md:flex ${isScrolled
                        ? "scale-[0.94] shadow-[0_18px_55px_rgba(0,0,0,0.10)]"
                        : "scale-100"
                        }`}
                >
                    {navLinks.map((item) => (
                        <Link
                            key={item.label}
                            href={item.href}
                            className="rounded-full px-6 py-3 text-[16px] font-medium text-[#111] transition hover:bg-white hover:shadow-sm"
                        >
                            {item.label}
                        </Link>
                    ))}
                </nav>

                {/* Resume - Hide On Scroll */}
                <a
                    href={RESUME_URL}
                    target="_blank"
                    rel="noreferrer"
                    className={`absolute right-0 top-1/2 hidden -translate-y-1/2 items-center gap-2 rounded-full border border-[#f0d7c9] bg-[#f5e6de]/90 px-6 py-4 text-[14px] font-semibold uppercase text-[#ff4b16] backdrop-blur-xl transition-all duration-500 hover:bg-[#ffe0d1] lg:inline-flex ${isScrolled
                        ? "pointer-events-none translate-x-6 opacity-0"
                        : "translate-x-0 opacity-100"
                        }`}
                >
                    View Resume
                    <span className="text-lg leading-none">↗</span>
                </a>

                {/* Mobile Button */}
                <button
                    type="button"
                    onClick={() => setMenuOpen(!menuOpen)}
                    className="ml-auto grid h-11 w-11 place-items-center rounded-full bg-white/80 text-[#111] shadow-sm ring-1 ring-black/5 backdrop-blur-xl md:hidden"
                    aria-label="Toggle menu"
                >
                    <span className="flex flex-col gap-1.5">
                        <span className="h-[2px] w-5 rounded-full bg-current" />
                        <span className="h-[2px] w-5 rounded-full bg-current" />
                    </span>
                </button>
            </div>

            {/* Mobile Menu */}
            {menuOpen && (
                <div className="mx-auto mt-4 max-w-[1500px] rounded-[28px] bg-white/95 p-3 shadow-lg ring-1 ring-black/5 backdrop-blur-xl md:hidden">
                    <nav className="grid gap-1">
                        {navLinks.map((item) => (
                            <Link
                                key={item.label}
                                href={item.href}
                                onClick={() => setMenuOpen(false)}
                                className="rounded-2xl px-5 py-4 text-[16px] font-medium text-[#111] transition hover:bg-[#f4f4f4]"
                            >
                                {item.label}
                            </Link>
                        ))}

                        <a
                            href={RESUME_URL}
                            target="_blank"
                            rel="noreferrer"
                            onClick={() => setMenuOpen(false)}
                            className="mt-2 rounded-2xl bg-[#f5e6de] px-5 py-4 text-[14px] font-semibold uppercase text-[#ff4b16]"
                        >
                            View Resume ↗
                        </a>
                    </nav>
                </div>
            )}
        </header>
    );
}