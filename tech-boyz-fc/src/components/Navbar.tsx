"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { ClubCrest } from "@/components/ClubCrest";

const navItems = [
    { href: "/", label: "Home" },
    { href: "/teams/first-team", label: "First Team" },
    { href: "/#teams", label: "Teams" },
    { href: "/teams/first-team#squad", label: "Squad" },
    { href: "/#fixtures", label: "Fixtures" },
    { href: "/#live", label: "Live" },
    { href: "/#table", label: "Table" },
    { href: "/#news", label: "News" },
    { href: "/#media", label: "Gallery" },
    { href: "/#about", label: "About" },
    { href: "/#contact", label: "Contact" },
];

export function Navbar() {
    const pathname = usePathname();
    const [open, setOpen] = useState(false);

    return (
        <header className="sticky top-0 z-50 border-b border-black/10 bg-white/95 backdrop-blur-md">
            <div className="bg-black text-white">
                <div className="mx-auto flex h-8 max-w-7xl items-center justify-between px-4 sm:px-6">
                    <p className="font-mono text-[10px] font-bold uppercase tracking-[0.2em]">
                        CODE HARD. <span className="text-blue-500">PLAY HARDER.</span>
                    </p>
                    <p className="hidden font-mono text-[10px] font-bold uppercase tracking-[0.16em] sm:block">
                        OFFICIAL PARTNER:{" "}
                        <span className="text-blue-500">
              ICTAZ MULUNGUSHI UNIVERSITY CHAPTER
            </span>
                    </p>
                </div>
            </div>

            <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-2 px-3 sm:gap-3 sm:px-6">
                <Link href="/" className="group flex min-w-0 shrink items-center gap-2 sm:gap-3">
                    <ClubCrest className="h-9 w-9 shrink-0 transition-transform duration-300 group-hover:scale-105 sm:h-10 sm:w-10" />
                    <div className="min-w-0 leading-none">
            <span className="font-display block whitespace-nowrap text-[15px] font-bold tracking-tight text-black sm:text-xl">
              TECH BOYZ <span className="text-blue-500">FC</span>
            </span>
                        <span className="font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-black/50">
              EST. 2026
            </span>
                    </div>
                </Link>

                <div className="hidden items-center gap-1 xl:flex">
                    {navItems.map((item) => {
                        const isHashLink = item.href.includes("#");
                        const active =
                            !isHashLink &&
                            (item.href === "/"
                                ? pathname === "/"
                                : pathname === item.href);

                        return (
                            <Link
                                key={item.label}
                                href={item.href}
                                className={`relative whitespace-nowrap px-2.5 py-2 text-xs font-bold uppercase tracking-wider transition ${
                                    active
                                        ? "text-blue-500"
                                        : "text-black/80 hover:text-blue-500"
                                }`}
                            >
                                {item.label}
                                {active && (
                                    <span className="absolute inset-x-2.5 bottom-0 h-0.5 rounded-full bg-blue-500" />
                                )}
                            </Link>
                        );
                    })}
                </div>

                <div className="flex shrink-0 items-center gap-1.5 sm:gap-2.5">
                    <Link
                        href="/#join"
                        className="flex min-h-11 items-center whitespace-nowrap rounded-full bg-blue-500 px-2.5 text-[10px] font-bold uppercase tracking-wide text-white shadow-sm transition hover:bg-black sm:px-5 sm:text-xs sm:tracking-wider"
                    >
                        <span className="sm:hidden">Join</span>
                        <span className="hidden sm:inline">Join the club</span>
                    </Link>
                    <button
                        type="button"
                        onClick={() => setOpen((v) => !v)}
                        aria-label="Toggle navigation menu"
                        className="min-h-11 min-w-11 rounded-lg border border-black/20 bg-white px-2 py-2 font-mono text-[10px] font-bold uppercase text-black transition hover:border-black hover:bg-black hover:text-white sm:px-3 sm:text-xs xl:hidden"
                    >
                        {open ? "Close" : "Menu"}
                    </button>
                </div>
            </nav>

            {open && (
                <div className="border-t border-black/10 bg-white px-4 py-4 xl:hidden">
                    <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
                        {navItems.map((item) => {
                            const isHashLink = item.href.includes("#");
                            const active =
                                !isHashLink &&
                                (item.href === "/"
                                    ? pathname === "/"
                                    : pathname === item.href);

                            return (
                                <Link
                                    key={item.label}
                                    href={item.href}
                                    onClick={() => setOpen(false)}
                                    className={`rounded-lg border px-3 py-2 text-xs font-bold uppercase tracking-wide transition ${
                                        active
                                            ? "border-blue-500 bg-blue-500 text-white"
                                            : "border-black/10 text-black hover:border-blue-500 hover:bg-blue-500 hover:text-white"
                                    }`}
                                >
                                    {item.label}
                                </Link>
                            );
                        })}
                    </div>
                </div>
            )}
        </header>
    );
}