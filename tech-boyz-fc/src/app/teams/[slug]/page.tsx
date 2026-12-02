"use client";

import Link from "next/link";
import { notFound, useParams } from "next/navigation";
import { useState } from "react";
import { TEAMS, Player, getTeamBySlug } from "@/data/teams";
import { MATCHES } from "@/data/fixtures";
import { Reveal } from "@/components/Reveal";
import { TiltCard } from "@/components/TiltCard";
import { ClubCrest } from "@/components/ClubCrest";
import { TacticalPitch } from "@/components/TacticalPitch";

function SquadImageCard({
                            player,
                            roleBadge,
                            isOpen,
                            onToggle,
                        }: {
    player: Player;
    roleBadge: string;
    isOpen: boolean;
    onToggle: () => void;
}) {
    return (
        <div
            onClick={onToggle}
            onKeyDown={(event) => {
                if (event.key === "Enter" || event.key === " ") {
                    event.preventDefault();
                    onToggle();
                }
            }}
            role="button"
            tabIndex={0}
            aria-label={`Toggle stats for ${player.name}`}
            aria-expanded={isOpen}
            className="group relative h-[430px] w-[285px] shrink-0 snap-start cursor-pointer overflow-hidden rounded-2xl border border-black/15 bg-blue-500 text-white shadow-xl transition hover:border-blue-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500 sm:w-full"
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

            <div className="absolute top-4 left-4 right-4 z-10 flex items-center justify-between gap-2">
                <div className="flex items-center gap-1.5">
          <span className="rounded-full bg-black/80 px-3 py-1 font-mono text-xs font-bold uppercase text-white backdrop-blur-sm">
            {player.shortPos}
          </span>
                    <span className="rounded-full bg-blue-500 px-2.5 py-1 font-mono text-[10px] font-bold uppercase text-white shadow-sm">
            {roleBadge}
          </span>
                </div>
                <span className="rounded-full bg-white px-3 py-1 font-mono text-xs font-bold text-black shadow-sm">
          #{player.number}
        </span>
            </div>

            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-3/4 bg-gradient-to-t from-black/90 via-black/50 to-transparent" />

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
                    <p className="mt-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-white/75">
                        {player.programme} • {player.year}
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
                                <p className="font-mono text-[9px] text-white/60">2026/27</p>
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
                                <p className="font-mono text-[9px] text-white/60">2026/27</p>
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
                                <p className="font-mono text-[9px] text-white/60">2026/27</p>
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
}

function SquadCarouselGrid({
                               players,
                               roleBadge,
                               activeId,
                               setActiveId,
                           }: {
    players: Player[];
    roleBadge: string;
    activeId: string | null;
    setActiveId: (id: string | null) => void;
}) {
    return (
        <div
            onMouseLeave={() => setActiveId(null)}
            className="mt-8 flex snap-x snap-mandatory gap-4 overflow-x-auto overscroll-x-contain scroll-smooth pb-4 touch-pan-x sm:grid sm:grid-cols-2 sm:gap-6 sm:overflow-visible sm:pb-0 sm:touch-auto lg:grid-cols-3 xl:grid-cols-4"
        >
            {players.map((player) => (
                <SquadImageCard
                    key={player.id}
                    player={player}
                    roleBadge={roleBadge}
                    isOpen={activeId === player.id}
                    onToggle={() =>
                        setActiveId(activeId === player.id ? null : player.id)
                    }
                />
            ))}
        </div>
    );
}

export default function TeamPage() {
    const params = useParams<{ slug: string }>();
    const slug = params?.slug ?? "";
    const team = getTeamBySlug(slug);
    const [activeId, setActiveId] = useState<string | null>(null);

    if (!team) {
        notFound();
    }

    const starters = team.squad.filter((p) => p.squadRole === "starter");
    const substitutions = team.squad.filter(
        (p) => p.squadRole === "substitution"
    );
    const reserves = team.squad.filter((p) => p.squadRole === "reserve");
    const teamMatches = MATCHES.filter((m) => m.teamSlug === team.slug);

    return (
        <main className="bg-white text-black">
            <section className="bg-blue-500 text-white">
                <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20">
                    <div className="flex flex-col justify-between gap-8 md:flex-row md:items-center">
                        <Reveal from="left">
                            <div className="flex flex-wrap items-center gap-3 font-mono text-xs font-bold uppercase tracking-widest">
                                <Link href="/" className="underline hover:text-black">
                                    Home
                                </Link>
                                <span>/</span>
                                <span>Teams</span>
                            </div>
                            <p className="mt-6 font-mono text-xs font-bold uppercase tracking-widest">
                                {team.tagline}
                            </p>
                            <h1 className="mt-2 text-4xl font-bold sm:text-5xl md:text-6xl">
                                {team.name}
                            </h1>
                            <p className="mt-4 max-w-2xl text-base leading-relaxed text-white/95 sm:text-lg">
                                {team.blurb}
                            </p>

                            <div className="mt-8 flex flex-wrap gap-3">
                                {TEAMS.map((item) => (
                                    <Link
                                        key={item.slug}
                                        href={`/teams/${item.slug}`}
                                        className={`inline-flex min-h-11 items-center rounded-full px-4 py-2 text-[10px] font-bold uppercase tracking-wide transition sm:px-5 sm:text-xs sm:tracking-wider ${
                                            item.slug === team.slug
                                                ? "bg-black text-white"
                                                : "bg-white text-black hover:bg-black hover:text-white"
                                        }`}
                                    >
                                        {item.name}
                                    </Link>
                                ))}
                            </div>
                        </Reveal>

                        <Reveal from="right">
                            <div className="hidden rounded-2xl border border-white/25 bg-black/20 p-6 text-center backdrop-blur-sm md:block">
                                <ClubCrest className="mx-auto h-20 w-20" />
                                <p className="font-mono mt-3 text-[11px] font-bold uppercase tracking-widest">
                                    {team.squad.length} Registered
                                </p>
                            </div>
                        </Reveal>
                    </div>
                </div>
            </section>

            <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20">
                <Reveal from="right">
                    <TiltCard className="rounded-2xl border border-black/15 bg-white p-5 shadow-xl transition hover:border-blue-500 sm:p-8">
                        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
                            <div>
                <span className="rounded-full bg-blue-500 px-3 py-1 text-xs font-bold uppercase tracking-wider text-white">
                  Technical Bench
                </span>
                                <h2 className="mt-4 text-2xl font-bold sm:text-3xl">{team.coach.name}</h2>
                                <p className="mt-1 text-sm font-bold text-blue-500">
                                    {team.coach.role}
                                </p>
                                <p className="mt-4 max-w-2xl text-black/80">{team.coach.bio}</p>
                            </div>
                            <div className="font-display flex h-24 w-24 shrink-0 items-center justify-center rounded-2xl bg-blue-500 text-2xl font-bold text-white shadow-md">
                                COACH
                            </div>
                        </div>
                    </TiltCard>
                </Reveal>
            </section>

            <section className="border-t border-black/10 bg-black/[0.02]">
                <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20">
                    <Reveal from="up">
                        <div className="flex items-center gap-3">
                            <span className="h-0.5 w-7 bg-blue-500" />
                            <p className="font-mono text-xs font-bold uppercase tracking-widest text-blue-500">
                                Matchday Tactical Shape
                            </p>
                        </div>
                        <h2 className="mt-2 text-2xl font-bold sm:text-3xl md:text-4xl">
                            {team.slug === "volleyball"
                                ? "Starting Court Rotation"
                                : "4-3-3 Starting Formation"}
                        </h2>
                    </Reveal>

                    <Reveal from="up" delay={0.1}>
                        <TacticalPitch
                            players={starters}
                            isVolleyball={team.slug === "volleyball"}
                        />
                    </Reveal>
                </div>
            </section>

            <section id="squad" className="border-t border-black/10 bg-white">
                <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20">
                    <Reveal from="up">
                        <div className="flex flex-wrap items-end justify-between gap-4">
                            <div>
                                <p className="font-mono text-[10px] font-bold uppercase tracking-widest text-blue-500 sm:text-xs">
                                    Starting Lineup ({starters.length} Players) • Tap or Hover for
                                    Stats
                                </p>
                                <h2 className="mt-2 text-3xl font-bold sm:text-4xl md:text-5xl">
                                    {team.name} Starting Squad
                                </h2>
                            </div>

                            <div className="flex flex-wrap gap-2 font-mono text-xs font-bold uppercase">
                                <a
                                    href="#substitutions"
                                    className="rounded-full border border-black/20 px-4 py-1.5 transition hover:border-blue-500 hover:bg-blue-500 hover:text-white"
                                >
                                    Substitutions ({substitutions.length})
                                </a>
                                <a
                                    href="#reserves"
                                    className="rounded-full border border-black/20 px-4 py-1.5 transition hover:border-blue-500 hover:bg-blue-500 hover:text-white"
                                >
                                    Reserves ({reserves.length})
                                </a>
                            </div>
                        </div>
                    </Reveal>

                    <SquadCarouselGrid
                        players={starters}
                        roleBadge="Starter"
                        activeId={activeId}
                        setActiveId={setActiveId}
                    />
                </div>
            </section>

            <section
                id="substitutions"
                className="border-t border-black/10 bg-black/[0.02]"
            >
                <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20">
                    <Reveal from="left">
                        <p className="font-mono text-xs font-bold uppercase tracking-widest text-blue-500">
                            Matchday Bench ({substitutions.length} Players) • Tap or Hover for
                            Stats
                        </p>
                        <h2 className="mt-2 text-3xl font-bold md:text-4xl">
                            Substitutions
                        </h2>
                    </Reveal>

                    <SquadCarouselGrid
                        players={substitutions}
                        roleBadge="Sub"
                        activeId={activeId}
                        setActiveId={setActiveId}
                    />
                </div>
            </section>

            <section id="reserves" className="border-t border-black/10 bg-white">
                <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20">
                    <Reveal from="right">
                        <p className="font-mono text-xs font-bold uppercase tracking-widest text-blue-500">
                            Extended Squad ({reserves.length} Players) • Hover Card For Stats
                        </p>
                        <h2 className="mt-2 text-3xl font-bold md:text-4xl">Reserves</h2>
                    </Reveal>

                    <SquadCarouselGrid
                        players={reserves}
                        roleBadge="Reserve"
                        activeId={activeId}
                        setActiveId={setActiveId}
                    />
                </div>
            </section>

            <section className="border-t border-black/10 bg-black/[0.02]">
                <div className="mx-auto max-w-7xl px-6 py-20">
                    <Reveal from="left">
                        <h2 className="text-3xl font-bold">
                            {team.name} Fixtures &amp; Results
                        </h2>
                    </Reveal>

                    <div className="mt-8 grid gap-6 md:grid-cols-2">
                        {teamMatches.map((m, i) => (
                            <Reveal key={m.id} from={i % 2 === 0 ? "left" : "right"}>
                                <div className="flex items-center justify-between rounded-2xl border border-black/15 bg-white p-6 shadow-md transition hover:border-blue-500">
                                    <div>
                                        <p className="font-mono text-xs font-bold uppercase text-blue-500">
                                            {m.competition} • {m.dateLabel}
                                        </p>
                                        <p className="mt-1 text-xl font-bold">
                                            Tech Boyz FC vs {m.opponent}
                                        </p>
                                        <p className="mt-1 text-xs font-semibold text-black/60">
                                            {m.venue}
                                        </p>
                                    </div>
                                    <div className="text-right">
                                        {m.status === "completed" ? (
                                            <span className="font-display rounded-xl bg-blue-500 px-4 py-2 text-xl font-bold text-white">
                        {m.homeScore} - {m.awayScore}
                      </span>
                                        ) : (
                                            <span className="rounded-xl border border-black/20 px-3 py-1.5 font-mono text-xs font-bold uppercase">
                        {m.kickoff}
                      </span>
                                        )}
                                    </div>
                                </div>
                            </Reveal>
                        ))}
                    </div>
                </div>
            </section>
        </main>
    );
}