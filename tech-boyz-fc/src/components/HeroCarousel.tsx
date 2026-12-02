"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import anotherPlayImg from "@/images/anotherplay.jpg";
import playersImg from "@/images/players.jpg";
import techBoyzFcImg from "@/images/techboyzfc.jpg";
import { ClubCrest } from "@/components/ClubCrest";

interface HeroSlide {
    id: string;
    headlineTop: string;
    headlineBottom: string;
    subtext: string;
    primaryLabel: string;
    primaryHref: string;
    secondaryLabel: string;
    secondaryHref: string;
    imageUrl?: string;
}

const SLIDES: HeroSlide[] = [
    {
        id: "slide-1",
        headlineTop: "More than a club.",
        headlineBottom: "We are Tech Boyz FC.",
        subtext:
            "Competing across the MU League, Programme Cup, and SET Tournament with First Team, Women's Team, and Volleyball.",
        primaryLabel: "Join the club",
        primaryHref: "/#join",
        secondaryLabel: "Meet the teams",
        secondaryHref: "/#teams",
        imageUrl: techBoyzFcImg.src,
    },
    {
        id: "slide-2",
        headlineTop: "Code hard.",
        headlineBottom: "Play harder.",
        subtext:
            "Unbeaten at the top of the 2026/27 MU League standings. Follow every fixture, live kickoff, and squad update.",
        primaryLabel: "First Team squad",
        primaryHref: "/teams/first-team",
        secondaryLabel: "Fixtures & results",
        secondaryHref: "/#fixtures",
        imageUrl: playersImg.src,
    },
    {
        id: "slide-3",
        headlineTop: "Three squads.",
        headlineBottom: "One crest.",
        subtext:
            "Open to student-athletes from every programme in the ICT department across football and volleyball.",
        primaryLabel: "Explore gallery",
        primaryHref: "/#media",
        secondaryLabel: "MU League table",
        secondaryHref: "/#table",
        imageUrl: anotherPlayImg.src,
    },
];

export function HeroCarousel() {
    const [index, setIndex] = useState(0);

    useEffect(() => {
        const timer = setInterval(() => {
            setIndex((prev) => (prev + 1) % SLIDES.length);
        }, 4500);
        return () => clearInterval(timer);
    }, []);

    const current = SLIDES[index];

    return (
        <section className="relative overflow-hidden bg-blue-500 text-white">
            <AnimatePresence mode="wait">
                <motion.div
                    key={current.id}
                    initial={{ opacity: 0, scale: 1.02 }}
                    animate={{ opacity: 1, scale: 1.08, x: [0, -14, 0] }}
                    exit={{ opacity: 0 }}
                    transition={{
                        opacity: { duration: 0.6, ease: "easeOut" },
                        scale: { duration: 4.5, ease: "linear" },
                        x: { duration: 4.5, ease: "easeInOut" },
                    }}
                    className="absolute inset-0"
                >
                    {current.imageUrl ? (
                        <>
                            <img
                                src={current.imageUrl}
                                alt={current.headlineBottom}
                                className="h-full w-full object-cover object-center"
                            />
                            <div className="absolute inset-0 bg-black/55" />
                            <div className="absolute inset-0 bg-blue-500/35" />
                        </>
                    ) : (
                        <div className="relative h-full w-full bg-blue-500">
                            <div
                                className="absolute inset-0 opacity-15"
                                style={{
                                    backgroundImage:
                                        "radial-gradient(circle at 85% 50%, #000000 0%, transparent 55%)",
                                }}
                            />
                        </div>
                    )}
                </motion.div>
            </AnimatePresence>

            <div className="relative z-10 mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-14 md:py-16">
                <div className="grid items-center gap-8 lg:grid-cols-12">
                    <div className="lg:col-span-8">
                        <AnimatePresence mode="wait">
                            <motion.div
                                key={current.id}
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: 20 }}
                                transition={{ duration: 0.4, ease: "easeOut" }}
                            >
                                <h1 className="text-3xl font-bold leading-tight sm:text-4xl md:text-6xl md:leading-none">
                                    {current.headlineTop}
                                    <br />
                                    {current.headlineBottom}
                                </h1>
                                <p className="mt-4 max-w-xl text-sm leading-relaxed text-white/95 md:text-base">
                                    {current.subtext}
                                </p>

                                <div className="mt-7 flex flex-wrap items-center gap-3">
                                    <Link
                                        href={current.primaryHref}
                                        className="inline-flex min-h-11 items-center rounded-full bg-white px-4 py-3 text-[11px] font-bold uppercase tracking-wide text-black shadow-md transition hover:bg-black hover:text-white sm:px-6 sm:text-xs sm:tracking-wider"
                                    >
                                        {current.primaryLabel}
                                    </Link>
                                    <Link
                                        href={current.secondaryHref}
                                        className="inline-flex min-h-11 items-center rounded-full border border-white/80 px-4 py-3 text-[11px] font-bold uppercase tracking-wide text-white transition hover:bg-white hover:text-black sm:px-6 sm:text-xs sm:tracking-wider"
                                    >
                                        {current.secondaryLabel}
                                    </Link>
                                </div>
                            </motion.div>
                        </AnimatePresence>
                    </div>

                    <div className="hidden justify-end lg:col-span-4 lg:flex">
                        <div className="flex flex-col items-center rounded-2xl border border-white/25 bg-black/25 px-8 py-6 text-center backdrop-blur-sm">
                            <ClubCrest className="h-24 w-24" />
                            <p className="font-display mt-3 text-xl font-bold tracking-wide text-white">
                                TECH BOYZ FC
                            </p>
                            <p className="font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-white/80">
                                CODE HARD • PLAY HARDER
                            </p>
                        </div>
                    </div>
                </div>

                <div className="mt-8 flex items-center gap-2.5">
                    {SLIDES.map((slide, i) => (
                        <button
                            key={slide.id}
                            type="button"
                            onClick={() => setIndex(i)}
                            aria-label={`Slide ${i + 1}`}
                            className={`h-1.5 rounded-full transition-all ${
                                i === index
                                    ? "w-8 bg-white"
                                    : "w-2 bg-white/45 hover:bg-white"
                            }`}
                        />
                    ))}
                </div>
            </div>
        </section>
    );
}