import Link from "next/link";
import { TEAMS } from "@/data/teams";
import { ClubCrest } from "@/components/ClubCrest";

const firstTeam = TEAMS.find((t) => t.slug === "first-team") ?? TEAMS[0];
const goalkeepers = firstTeam.squad.filter((p) => p.shortPos === "GK");
const defenders = firstTeam.squad.filter((p) =>
    ["LB", "CB", "RB"].includes(p.shortPos)
);
const midfielders = firstTeam.squad.filter((p) =>
    ["CDM", "CM", "CAM"].includes(p.shortPos)
);
const forwards = firstTeam.squad.filter((p) =>
    ["LW", "ST", "RW"].includes(p.shortPos)
);

export function Footer() {
    return (
        <footer className="border-t-4 border-blue-500 bg-black text-white">
            <div className="mx-auto max-w-7xl px-6 py-16">
                <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:grid-cols-7">
                    <div>
                        <h3 className="font-display text-base font-bold tracking-wide text-white">
                            Goalkeepers
                        </h3>
                        <ul className="mt-4 space-y-2 text-xs font-medium text-white/70">
                            {goalkeepers.map((p) => (
                                <li key={p.id}>
                                    <Link
                                        href="/teams/first-team#squad"
                                        className="transition hover:text-blue-500"
                                    >
                                        {p.name}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div>
                        <h3 className="font-display text-base font-bold tracking-wide text-white">
                            Defenders
                        </h3>
                        <ul className="mt-4 space-y-2 text-xs font-medium text-white/70">
                            {defenders.map((p) => (
                                <li key={p.id}>
                                    <Link
                                        href="/teams/first-team#squad"
                                        className="transition hover:text-blue-500"
                                    >
                                        {p.name}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div>
                        <h3 className="font-display text-base font-bold tracking-wide text-white">
                            Midfielders
                        </h3>
                        <ul className="mt-4 space-y-2 text-xs font-medium text-white/70">
                            {midfielders.map((p) => (
                                <li key={p.id}>
                                    <Link
                                        href="/teams/first-team#squad"
                                        className="transition hover:text-blue-500"
                                    >
                                        {p.name}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div>
                        <h3 className="font-display text-base font-bold tracking-wide text-white">
                            Forwards
                        </h3>
                        <ul className="mt-4 space-y-2 text-xs font-medium text-white/70">
                            {forwards.map((p) => (
                                <li key={p.id}>
                                    <Link
                                        href="/teams/first-team#squad"
                                        className="transition hover:text-blue-500"
                                    >
                                        {p.name}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div>
                        <h3 className="font-display text-base font-bold tracking-wide text-white">
                            Squads
                        </h3>
                        <ul className="mt-4 space-y-2 text-xs font-medium text-white/70">
                            <li>
                                <Link
                                    href="/teams/first-team"
                                    className="transition hover:text-blue-500"
                                >
                                    First Team
                                </Link>
                            </li>
                            <li>
                                <Link
                                    href="/teams/womens-team"
                                    className="transition hover:text-blue-500"
                                >
                                    Women&apos;s Team
                                </Link>
                            </li>
                            <li>
                                <Link
                                    href="/teams/volleyball"
                                    className="transition hover:text-blue-500"
                                >
                                    Volleyball
                                </Link>
                            </li>
                            <li>
                                <Link
                                    href="/teams/first-team#substitutions"
                                    className="transition hover:text-blue-500"
                                >
                                    Substitutions
                                </Link>
                            </li>
                            <li>
                                <Link
                                    href="/teams/first-team#reserves"
                                    className="transition hover:text-blue-500"
                                >
                                    Reserves
                                </Link>
                            </li>
                        </ul>
                    </div>

                    <div>
                        <h3 className="font-display text-base font-bold tracking-wide text-white">
                            Club
                        </h3>
                        <ul className="mt-4 space-y-2 text-xs font-medium text-white/70">
                            <li>
                                <Link href="/#about" className="transition hover:text-blue-500">
                                    About Tech Boyz FC
                                </Link>
                            </li>
                            <li>
                                <Link
                                    href="/#fixtures"
                                    className="transition hover:text-blue-500"
                                >
                                    Fixtures &amp; Results
                                </Link>
                            </li>
                            <li>
                                <Link href="/#live" className="transition hover:text-blue-500">
                                    Live Match Center
                                </Link>
                            </li>
                            <li>
                                <Link href="/#table" className="transition hover:text-blue-500">
                                    League Table
                                </Link>
                            </li>
                            <li>
                                <Link
                                    href="/#contact"
                                    className="transition hover:text-blue-500"
                                >
                                    Contact &amp; Grounds
                                </Link>
                            </li>
                        </ul>
                    </div>

                    <div>
                        <h3 className="font-display text-base font-bold tracking-wide text-white">
                            Heritage &amp; Media
                        </h3>
                        <ul className="mt-4 space-y-2 text-xs font-medium text-white/70">
                            <li>
                                <Link href="/#news" className="transition hover:text-blue-500">
                                    Club News
                                </Link>
                            </li>
                            <li>
                                <Link href="/#media" className="transition hover:text-blue-500">
                                    Tech Boyz TV
                                </Link>
                            </li>
                            <li>
                                <Link href="/#media" className="transition hover:text-blue-500">
                                    Matchday Gallery
                                </Link>
                            </li>
                            <li>
                                <Link href="/#join" className="transition hover:text-blue-500">
                                    Player Trials
                                </Link>
                            </li>
                            <li>
                                <Link href="/#about" className="transition hover:text-blue-500">
                                    ICT Department Open
                                </Link>
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="mt-14 flex flex-col justify-between gap-6 border-t border-white/15 pt-10 md:flex-row md:items-center">
                    <div className="flex items-center gap-3.5">
                        <ClubCrest className="h-11 w-11 shrink-0" />
                        <div>
                            <p className="font-display text-2xl font-bold tracking-tight text-white">
                                TECH BOYZ <span className="text-blue-500">FC</span>
                            </p>
                            <p className="font-mono text-[11px] uppercase tracking-widest text-white/60">
                                Computer Science 4th Year • Est. 2026
                            </p>
                        </div>
                    </div>

                    <div className="rounded-xl border border-blue-500 px-4 py-2.5">
                        <p className="font-mono text-[10px] font-bold uppercase tracking-widest text-blue-500">
                            Official Partner
                        </p>
                        <p className="text-xs font-bold uppercase tracking-wide text-white">
                            ICTAZ Mulungushi University Chapter
                        </p>
                    </div>
                </div>

                <div className="mt-8 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 text-xs text-white/60 sm:flex-row">
                    <p>© 2026 Tech Boyz FC. All rights reserved.</p>
                    <p className="font-mono uppercase tracking-widest text-white/80">
                        Code Hard. Play Harder.
                    </p>
                </div>
            </div>
        </footer>
    );
}