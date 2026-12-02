"use client";

import Link from "next/link";
import { useState } from "react";
import { TEAMS } from "@/data/teams";
import { Reveal } from "@/components/Reveal";

export function PlayersShowcase() {
    const firstTeam = TEAMS.find((t) => t.slug === "first-team") ?? TEAMS[0];
    const players = firstTeam.squad;
    const loopPlayers = [...players, ...players];
    const [activeKey, setActiveKey] = useState<string | null>(null);

    return (
        <section
            id="players"
            className="overflow-hidden border-t border-black/10 bg-white"
        >
            <div className="mx-auto max-w-7xl px-4 pt-14 pb-8 sm:px-6 sm:pt-20 sm:pb-10">
                <div className="flex flex-wrap items-end justify-between gap-4">
                    <Reveal from="left">
                        <p className="font-mono text-[10px] font-bold uppercase tracking-widest text-blue-500 sm:text-xs">
                            First Team • Tap or Hover for Stats
                        </p>
                        <h2 className="mt-2 text-3xl font-bold sm:text-4xl md:text-5xl">Players</h2>
                    </Reveal>

                    <Reveal from="right">
                        <Link
                            href="/teams/first-team#squad"
                            className="inline-flex min-h-11 items-center rounded-full border border-black/20 px-4 py-2 font-mono text-[10px] font-bold uppercase tracking-widest text-black transition hover:border-blue-500 hover:bg-blue-500 hover:text-white sm:px-5 sm:text-xs"
                        >
                            Full Squad →
                        </Link>
                    </Reveal>
                </div>
            </div>

            <div className="relative w-full snap-x snap-mandatory overflow-x-auto overscroll-x-contain scroll-smooth pb-14 touch-pan-x sm:pb-20 md:overflow-hidden md:snap-none md:touch-auto">
                <div className="animate-marquee-ltr gap-4 px-4 max-md:animate-none md:gap-6 md:px-3">
                    {loopPlayers.map((player, idx) => {
                        const cardKey = `${player.id}-${idx}`;
                        const isOpen = activeKey === cardKey;

                        return (
                            <div
                                key={cardKey}
                                onClick={() =>
                                    setActiveKey((prev) => (prev === cardKey ? null : cardKey))
                                }
                                onKeyDown={(event) => {
                                    if (event.key === "Enter" || event.key === " ") {
                                        event.preventDefault();
                                        setActiveKey((prev) => (prev === cardKey ? null : cardKey));
                                    }
                                }}
                                role="button"
                                tabIndex={0}
                                aria-label={`Toggle stats for ${player.name}`}
                                aria-expanded={isOpen}
                                className="group relative h-[420px] w-[285px] shrink-0 snap-start cursor-pointer overflow-hidden rounded-2xl border border-black/15 bg-blue-500 text-white shadow-xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500 sm:w-[300px]"
                            >
                                <div className="relative flex h-full w-full flex-col items-center justify-center bg-blue-500">
                  <span className="font-display pointer-events-none select-none text-[185px] font-bold leading-none text-white/20 transition-transform duration-500 group-hover:scale-110">
                    {player.number}
                  </span>
                                </div>

                                {player.imageUrl && (
                                    <div
                                        role="img"
                                        aria-label={player.name}
                                        style={{ backgroundImage: `url(${player.imageUrl})` }}
                                        className="absolute inset-0 bg-cover bg-top transition-transform duration-500 group-hover:scale-105"
                                    />
                                )}

                                <div className="absolute top-4 left-4 right-4 z-10 flex items-center justify-between">
                  <span className="rounded-full bg-black/75 px-3 py-1 font-mono text-xs font-bold uppercase text-white backdrop-blur-sm">
                    {player.shortPos}
                  </span>
                                    <span className="rounded-full bg-white px-3 py-1 font-mono text-xs font-bold text-black">
                    #{player.number}
                  </span>
                                </div>

                                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-black/85 via-black/45 to-transparent" />

                                <div className="absolute inset-x-0 bottom-0 z-10 p-6 text-center">
                                    <div
                                        className={`transition-transform duration-300 ease-out ${
                                            isOpen
                                                ? "-translate-y-2"
                                                : "translate-y-0 md:group-hover:-translate-y-2"
                                        }`}
                                    >
                                        <h3 className="text-3xl font-bold leading-none text-white">
                                            {player.name}
                                        </h3>
                                        <p className="mt-1.5 font-mono text-xs font-bold uppercase tracking-widest text-blue-500">
                                            {player.position}
                                        </p>
                                    </div>

                                    <div
                                        className={`grid transition-all duration-300 ease-out ${
                                            isOpen
                                                ? "mt-4 grid-rows-[1fr] opacity-100"
                                                : "mt-0 grid-rows-[0fr] opacity-0 md:group-hover:mt-4 md:group-hover:grid-rows-[1fr] md:group-hover:opacity-100"
                                        }`}
                                    >
                                        <div className="overflow-hidden border-t border-white/25 pt-4">
                                            <div className="grid grid-cols-3 gap-2 text-center">
                                                <div>
                                                    <p className="font-mono text-[9px] font-bold uppercase tracking-wider text-white/75">
                                                        {player.statLabels[0]}
                                                    </p>
                                                    <p className="font-display mt-0.5 text-2xl font-bold text-white">
                                                        {player.appearances}
                                                    </p>
                                                    <p className="font-mono text-[9px] text-white/60">
                                                        2026/2027
                                                    </p>
                                                    <p className="font-display text-sm font-bold text-blue-500">
                                                        {player.seasonApps}
                                                    </p>
                                                </div>

                                                <div>
                                                    <p className="font-mono text-[9px] font-bold uppercase tracking-wider text-white/75">
                                                        {player.statLabels[1]}
                                                    </p>
                                                    <p className="font-display mt-0.5 text-2xl font-bold text-white">
                                                        {player.goalsOrPoints}
                                                    </p>
                                                    <p className="font-mono text-[9px] text-white/60">
                                                        2026/2027
                                                    </p>
                                                    <p className="font-display text-sm font-bold text-blue-500">
                                                        {player.seasonGoals}
                                                    </p>
                                                </div>

                                                <div>
                                                    <p className="font-mono text-[9px] font-bold uppercase tracking-wider text-white/75">
                                                        {player.statLabels[2]}
                                                    </p>
                                                    <p className="font-display mt-0.5 text-2xl font-bold text-white">
                                                        {player.assistsOrBlocks}
                                                    </p>
                                                    <p className="font-mono text-[9px] text-white/60">
                                                        2026/2027
                                                    </p>
                                                    <p className="font-display text-sm font-bold text-blue-500">
                                                        {player.seasonAssists}
                                                    </p>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}