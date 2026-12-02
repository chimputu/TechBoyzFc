"use client";

import Link from "next/link";
import { MATCHES } from "@/data/fixtures";
import { TEAMS } from "@/data/teams";
import { Reveal } from "@/components/Reveal";
import { TiltCard } from "@/components/TiltCard";

export function FreshOffPitchSection() {
    const latestResults = MATCHES.filter((m) => m.status === "completed").slice(
        0,
        2
    );

    const firstTeam = TEAMS.find((t) => t.slug === "first-team") ?? TEAMS[0];
    const topScorers = [...firstTeam.squad]
        .filter((p) => p.shortPos !== "GK")
        .sort((a, b) => b.seasonGoals - a.seasonGoals)
        .slice(0, 3);

    return (
        <section className="border-t border-black/10 bg-white">
            <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 md:py-24">
                <div className="grid gap-10 lg:grid-cols-12 lg:items-start lg:gap-12">
                    <div className="lg:col-span-8">
                        <Reveal from="left">
                            <div className="flex items-center gap-3">
                                <span className="h-0.5 w-7 bg-blue-500" />
                                <p className="font-mono text-xs font-bold uppercase tracking-widest text-blue-500">
                                    Latest Results
                                </p>
                            </div>
                            <h2 className="mt-2 text-3xl font-bold sm:text-4xl md:text-5xl">
                                Fresh Off The Pitch
                            </h2>
                        </Reveal>

                        <div className="mt-8 grid gap-6 sm:grid-cols-2">
                            {latestResults.map((match, i) => (
                                <Reveal
                                    key={match.id}
                                    from={i % 2 === 0 ? "left" : "up"}
                                    delay={i * 0.1}
                                >
                                    <TiltCard className="overflow-hidden rounded-2xl border border-black/15 bg-white shadow-xl transition hover:border-blue-500">
                                        <div className="relative flex min-h-[210px] flex-col justify-between bg-black p-4 text-white sm:p-6">
                                            <div
                                                className="pointer-events-none absolute inset-0 opacity-20"
                                                style={{
                                                    backgroundImage:
                                                        "radial-gradient(circle at 80% 25%, #3b82f6 0%, transparent 60%)",
                                                }}
                                            />

                                            <div className="relative z-10">
                        <span className="inline-block rounded-md bg-blue-500 px-3 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-white">
                          {match.competition}
                        </span>
                                            </div>

                                            <div className="relative z-10 mt-8 flex items-end justify-between gap-3 sm:gap-4">
                                                <div className="space-y-1">
                                                    <p className="font-display text-xl font-bold leading-tight text-white">
                                                        TECH BOYZ FC ({match.teamName})
                                                    </p>
                                                    <p className="font-display text-xl font-bold leading-tight text-white/85">
                                                        {match.opponent}
                                                    </p>
                                                </div>

                                                <p className="font-display shrink-0 text-3xl font-bold leading-none text-blue-500 sm:text-4xl">
                                                    {match.homeScore}-{match.awayScore}
                                                </p>
                                            </div>
                                        </div>

                                        <div className="flex flex-col items-start justify-between gap-2 bg-white px-4 py-4 text-xs font-semibold text-black/70 sm:flex-row sm:items-center sm:px-6">
                      <span>
                        {match.dateLabel} • {match.venue}
                      </span>
                                            <Link
                                                href={`/teams/${match.teamSlug}`}
                                                className="font-mono font-bold text-blue-500 hover:text-black"
                                            >
                                                Report &gt;
                                            </Link>
                                        </div>
                                    </TiltCard>
                                </Reveal>
                            ))}
                        </div>
                    </div>

                    <div className="lg:col-span-4">
                        <Reveal from="right">
                            <div className="flex items-center gap-3">
                                <span className="h-0.5 w-7 bg-blue-500" />
                                <p className="font-mono text-xs font-bold uppercase tracking-widest text-blue-500">
                                    Top Scorers
                                </p>
                            </div>
                            <h2 className="mt-2 text-3xl font-bold sm:text-4xl md:text-5xl">
                                Golden Boot Race
                            </h2>
                        </Reveal>

                        <div className="mt-8 space-y-4">
                            {topScorers.map((player, idx) => (
                                <Reveal key={player.id} from="right" delay={idx * 0.08}>
                                    <div className="flex items-center justify-between gap-2 rounded-2xl border border-black/15 bg-white px-4 py-4 shadow-md transition hover:border-blue-500 sm:px-5">
                                        <div className="flex items-center gap-4">
                      <span className="font-display w-5 text-2xl font-bold text-blue-500">
                        {idx + 1}
                      </span>

                                            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-blue-500 font-display text-base font-bold text-white">
                                                #{player.number}
                                            </div>

                                            <div className="min-w-0">
                                                <p className="break-words font-bold text-black">{player.name}</p>
                                                <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-black/55">
                                                    {player.shortPos} • #{player.number}
                                                </p>
                                            </div>
                                        </div>

                                        <div className="text-right">
                                            <p className="font-display text-2xl font-bold leading-none text-black">
                                                {player.seasonGoals}
                                            </p>
                                            <p className="mt-1 font-mono text-[10px] font-bold uppercase tracking-wider text-black/55">
                                                GOALS
                                            </p>
                                        </div>
                                    </div>
                                </Reveal>
                            ))}
                        </div>

                        <Reveal from="up" delay={0.2}>
                            <div className="mt-6">
                                <Link
                                    href="/teams/first-team#squad"
                                    className="font-mono text-xs font-bold uppercase tracking-widest text-blue-500 transition hover:text-black"
                                >
                                    FULL SQUAD →
                                </Link>
                            </div>
                        </Reveal>
                    </div>
                </div>
            </div>
        </section>
    );
}