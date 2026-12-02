"use client";

import Link from "next/link";
import { useState } from "react";
import { MATCHES } from "@/data/fixtures";
import { Reveal } from "@/components/Reveal";
import { TiltCard } from "@/components/TiltCard";

export function FixturesSection() {
    const [tab, setTab] = useState<"upcoming" | "completed">("upcoming");
    const filtered = MATCHES.filter((m) => m.status === tab);

    return (
        <section id="fixtures" className="border-t border-black/10 bg-white">
            <div className="mx-auto max-w-7xl px-6 py-24">
                <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
                    <Reveal from="left">
                        <p className="font-mono text-xs font-bold uppercase tracking-widest text-blue-500">
                            Match Center
                        </p>
                        <h2 className="mt-2 text-4xl font-bold md:text-5xl">
                            Fixtures &amp; Results
                        </h2>
                    </Reveal>

                    <Reveal from="right">
                        <div className="inline-flex rounded-full border border-black/20 p-1">
                            <button
                                type="button"
                                onClick={() => setTab("upcoming")}
                                className={`rounded-full px-5 py-2 text-xs font-bold uppercase tracking-wider transition ${
                                    tab === "upcoming"
                                        ? "bg-black text-white"
                                        : "text-black hover:text-blue-500"
                                }`}
                            >
                                Upcoming Fixtures
                            </button>
                            <button
                                type="button"
                                onClick={() => setTab("completed")}
                                className={`rounded-full px-5 py-2 text-xs font-bold uppercase tracking-wider transition ${
                                    tab === "completed"
                                        ? "bg-blue-500 text-white"
                                        : "text-black hover:text-blue-500"
                                }`}
                            >
                                Recent Results
                            </button>
                        </div>
                    </Reveal>
                </div>

                <div className="mt-12 grid gap-8 md:grid-cols-3">
                    {filtered.map((match, i) => {
                        const directions = ["left", "up", "right"] as const;
                        return (
                            <Reveal
                                key={match.id}
                                from={directions[i % 3]}
                                delay={i * 0.08}
                            >
                                <TiltCard className="flex h-full flex-col justify-between rounded-2xl border border-black/15 bg-white p-7 shadow-xl transition hover:border-blue-500">
                                    <div>
                                        <div className="flex items-center justify-between gap-2">
                                            <Link
                                                href={`/teams/${match.teamSlug}`}
                                                className="rounded-full bg-blue-500 px-3 py-1 text-xs font-bold uppercase tracking-wider text-white hover:bg-black"
                                            >
                                                {match.teamName}
                                            </Link>
                                            <span className="font-mono text-xs font-bold text-black/60">
                        {match.dateLabel}
                      </span>
                                        </div>

                                        <p className="mt-4 font-mono text-xs font-bold uppercase tracking-widest text-black/50">
                                            {match.competition}
                                        </p>

                                        <div className="mt-5 space-y-3 border-y border-black/10 py-5">
                                            <div className="flex items-center justify-between">
                        <span className="text-lg font-bold">
                          Tech Boyz FC
                        </span>
                                                {match.status === "completed" ? (
                                                    <span className="font-display rounded-lg bg-blue-500 px-3 py-1 text-lg font-bold text-white">
                            {match.homeScore}
                          </span>
                                                ) : (
                                                    <span className="font-mono text-xs font-bold uppercase text-black/50">
                            HOME
                          </span>
                                                )}
                                            </div>

                                            <div className="flex items-center justify-between">
                        <span className="text-lg font-bold text-black/80">
                          {match.opponent}
                        </span>
                                                {match.status === "completed" ? (
                                                    <span className="font-display rounded-lg border border-black/20 px-3 py-1 text-lg font-bold">
                            {match.awayScore}
                          </span>
                                                ) : (
                                                    <span className="font-mono text-xs font-bold uppercase text-black/50">
                            AWAY
                          </span>
                                                )}
                                            </div>
                                        </div>
                                    </div>

                                    <div className="mt-5 flex items-center justify-between text-xs font-bold text-black/70">
                                        <span>{match.venue}</span>
                                        <span className="font-mono text-blue-500">
                      {match.status === "completed" ? "FT" : match.kickoff}
                    </span>
                                    </div>
                                </TiltCard>
                            </Reveal>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}