import Link from "next/link";
import { TEAMS } from "@/data/teams";
import { STANDINGS } from "@/data/clubHub";
import { Reveal } from "@/components/Reveal";
import { TiltCard } from "@/components/TiltCard";
import { ClubCrest } from "@/components/ClubCrest";
import { HeroCarousel } from "@/components/HeroCarousel";
import { FreshOffPitchSection } from "@/components/FreshOffPitchSection";
import { NewsSection } from "@/components/NewsSection";
import { PlayersShowcase } from "@/components/PlayersShowcase";
import { FixturesSection } from "@/components/FixturesSection";
import { MediaSection } from "@/components/MediaSection";

export default function Home() {
  return (
      <main className="bg-white text-black">
        <HeroCarousel />

        <FreshOffPitchSection />

        <div className="bg-black/[0.02]">
          <NewsSection />
        </div>

        <section id="live" className="border-t border-black/10 bg-white">
          <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20">
            <Reveal from="left">
              <TiltCard className="rounded-2xl border border-black/15 bg-white p-5 shadow-xl transition hover:border-blue-500 sm:p-8 md:p-10">
                <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center lg:gap-8">
                  <div className="flex items-start gap-4 sm:gap-5">
                    <ClubCrest className="hidden h-16 w-16 shrink-0 sm:block" />
                    <div>
                      <div className="flex items-center gap-2.5">
                        <span className="inline-block h-2.5 w-2.5 animate-pulse rounded-full bg-blue-500" />
                        <span className="font-mono text-xs font-bold uppercase tracking-widest text-blue-500">
                        Live Match Center • Next Kickoff
                      </span>
                      </div>
                      <h2 className="mt-2.5 text-2xl font-bold leading-tight sm:text-3xl md:text-4xl">
                        Tech Boyz FC vs Civil &amp; Mechanical XI
                      </h2>
                      <p className="mt-2 text-sm font-semibold text-black/70">
                        SET Tournament • Main Campus Stadium • 05 Dec 2026, 15:00
                        CAT
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-3 sm:gap-4">
                    <div className="rounded-xl border border-black/15 bg-black/[0.02] px-5 py-3 text-center">
                      <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-black/60">
                        Competition
                      </p>
                      <p className="font-display text-xl font-bold text-blue-500">
                        SET Tournament
                      </p>
                    </div>
                    <Link
                        href="/teams/first-team#squad"
                        className="inline-flex min-h-11 items-center rounded-full bg-black px-5 py-3 text-xs font-bold uppercase tracking-wider text-white transition hover:bg-blue-500"
                    >
                      Matchday Squad
                    </Link>
                  </div>
                </div>
              </TiltCard>
            </Reveal>
          </div>
        </section>

        <div className="bg-black/[0.02]">
          <PlayersShowcase />
        </div>

        <FixturesSection />

        <section id="table" className="border-t border-black/10 bg-black/[0.02]">
          <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 md:py-24">
            <Reveal from="up">
              <div className="flex items-center gap-3">
                <span className="h-0.5 w-7 bg-blue-500" />
                <p className="font-mono text-xs font-bold uppercase tracking-widest text-blue-500">
                  2026/27 MU League Standings
                </p>
              </div>
              <h2 className="mt-2 text-3xl font-bold sm:text-4xl md:text-5xl">
                MU League Table
              </h2>
            </Reveal>

            <Reveal from="right" delay={0.1}>
              <div
                tabIndex={0}
                role="region"
                aria-label="MU League standings"
                className="mt-8 max-w-full overflow-x-auto overscroll-x-contain rounded-2xl border border-black/15 bg-white shadow-xl touch-pan-x sm:mt-10"
              >
                <table className="w-full min-w-[600px] border-collapse text-left">
                  <thead>
                  <tr className="border-b border-black/15 bg-black text-xs font-bold uppercase tracking-wider text-white">
                    <th className="px-3 py-3 sm:px-5 sm:py-4">Pos</th>
                    <th className="px-3 py-3 sm:px-5 sm:py-4">Club</th>
                    <th className="px-3 py-3 text-center sm:px-4 sm:py-4">P</th>
                    <th className="px-3 py-3 text-center sm:px-4 sm:py-4">W</th>
                    <th className="px-3 py-3 text-center sm:px-4 sm:py-4">D</th>
                    <th className="px-3 py-3 text-center sm:px-4 sm:py-4">L</th>
                    <th className="px-3 py-3 text-center sm:px-4 sm:py-4">GD</th>
                    <th className="px-3 py-3 text-right sm:px-5 sm:py-4">Pts</th>
                  </tr>
                  </thead>
                  <tbody>
                  {STANDINGS.map((row) => (
                      <tr
                          key={row.team}
                          className={`border-b border-black/10 text-xs font-semibold transition sm:text-sm ${
                              row.isClub
                                  ? "bg-blue-500 text-white"
                                  : "text-black hover:bg-black/[0.02]"
                          }`}
                      >
                        <td className="px-3 py-3 font-mono font-bold sm:px-5 sm:py-4">
                          {row.pos}
                        </td>
                        <td className="px-3 py-3 font-bold sm:px-5 sm:py-4">{row.team}</td>
                        <td className="px-3 py-3 text-center sm:px-4 sm:py-4">{row.played}</td>
                        <td className="px-3 py-3 text-center sm:px-4 sm:py-4">{row.won}</td>
                        <td className="px-3 py-3 text-center sm:px-4 sm:py-4">{row.drawn}</td>
                        <td className="px-3 py-3 text-center sm:px-4 sm:py-4">{row.lost}</td>
                        <td className="px-3 py-3 text-center font-mono sm:px-4 sm:py-4">
                          {row.gd}
                        </td>
                        <td className="px-3 py-3 text-right font-mono text-sm font-bold sm:px-5 sm:py-4 sm:text-base">
                          {row.points}
                        </td>
                      </tr>
                  ))}
                  </tbody>
                </table>
              </div>
            </Reveal>
          </div>
        </section>

        <section id="teams" className="border-t border-black/10 bg-white">
          <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 md:py-24">
            <Reveal from="up">
              <div className="flex items-center gap-3">
                <span className="h-0.5 w-7 bg-blue-500" />
                <p className="font-mono text-xs font-bold uppercase tracking-widest text-blue-500">
                  Three Squads. One Crest.
                </p>
              </div>
              <h2 className="mt-2 text-3xl font-bold sm:text-4xl md:text-5xl">Our Teams</h2>
            </Reveal>
            <div className="mt-10 grid gap-8 md:grid-cols-3">
              {TEAMS.map((t, i) => (
                  <Reveal key={t.slug} from={t.from} delay={i * 0.1}>
                    <Link href={`/teams/${t.slug}`} className="block h-full">
                      <TiltCard className="flex h-full flex-col justify-between rounded-2xl border border-black/15 bg-white p-5 shadow-lg transition hover:border-blue-500 hover:shadow-xl sm:p-8">
                        <div>
                          <div className="flex items-center justify-between">
                            <div className="h-1.5 w-14 rounded-full bg-blue-500" />
                            <span className="font-mono text-[11px] font-bold uppercase text-black/45">
                          {t.squad.length} Players
                        </span>
                          </div>
                          <h3 className="mt-5 text-2xl font-bold sm:mt-6 sm:text-3xl">{t.name}</h3>
                          <p className="mt-3 text-base leading-relaxed text-black/75">
                            {t.blurb}
                          </p>
                        </div>
                        <div className="mt-8 flex items-center justify-between border-t border-black/10 pt-4 text-sm font-bold">
                          <span>{t.coach.name}</span>
                          <span className="font-mono text-xs uppercase text-blue-500">
                        View squad →
                      </span>
                        </div>
                      </TiltCard>
                    </Link>
                  </Reveal>
              ))}
            </div>
          </div>
        </section>

        <div className="bg-black/[0.02]">
          <MediaSection />
        </div>

        <section id="about" className="border-t border-black/10 bg-white">
          <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 md:py-24">
            <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
              <Reveal from="left">
                <div className="flex items-center gap-3">
                  <span className="h-0.5 w-7 bg-blue-500" />
                  <p className="font-mono text-xs font-bold uppercase tracking-widest text-blue-500">
                    Identity &amp; Heritage
                  </p>
                </div>
                <h2 className="mt-2 text-3xl font-bold sm:text-4xl md:text-5xl">
                  About Tech Boyz FC
                </h2>
                <p className="mt-5 text-base leading-relaxed text-black/80">
                  Founded in 2026 by Computer Science 4th-year students at
                  Mulungushi University, Tech Boyz FC unites elite athletic
                  discipline with engineering precision across our First Team,
                  Women&apos;s Team, and Volleyball squad.
                </p>
                <p className="mt-4 text-base leading-relaxed text-black/80">
                  Backed by the ICTAZ Mulungushi University Chapter, we compete
                  in the MU League, Programme Cup, and SET Tournament while
                  opening our doors to student-athletes from every programme in
                  the ICT department.
                </p>
              </Reveal>

              <Reveal from="right" delay={0.1}>
                <div className="grid grid-cols-2 gap-3 sm:gap-6">
                  <TiltCard className="rounded-2xl border border-black/15 bg-white p-4 shadow-lg transition hover:border-blue-500 sm:p-6">
                    <p className="font-display text-3xl font-bold text-blue-500 sm:text-4xl">
                      3
                    </p>
                    <p className="mt-1 text-xs font-bold uppercase tracking-wider">
                      Competitive Squads
                    </p>
                  </TiltCard>
                  <TiltCard className="rounded-2xl border border-black/15 bg-white p-4 shadow-lg transition hover:border-blue-500 sm:p-6">
                    <p className="font-display text-3xl font-bold text-black sm:text-4xl">
                      3
                    </p>
                    <p className="mt-1 text-xs font-bold uppercase tracking-wider">
                      MU Competitions
                    </p>
                  </TiltCard>
                  <TiltCard className="rounded-2xl border border-black/15 bg-white p-4 shadow-lg transition hover:border-blue-500 sm:p-6">
                    <p className="font-display text-3xl font-bold text-black sm:text-4xl">
                      2026
                    </p>
                    <p className="mt-1 text-xs font-bold uppercase tracking-wider">
                      Year Established
                    </p>
                  </TiltCard>
                  <TiltCard className="rounded-2xl border border-blue-500 bg-blue-500 p-4 text-white shadow-lg sm:p-6">
                    <p className="font-display text-3xl font-bold sm:text-4xl">#1</p>
                    <p className="mt-1 text-xs font-bold uppercase tracking-wider">
                      MU League Leaders
                    </p>
                  </TiltCard>
                </div>
              </Reveal>
            </div>
          </div>
        </section>

        <section id="join" className="border-t border-black/10 bg-blue-500 text-white">
          <div className="mx-auto max-w-7xl px-4 py-14 text-center sm:px-6 sm:py-20 md:py-24">
            <Reveal from="down">
              <p className="font-mono text-xs font-bold uppercase tracking-widest text-white/85">
                Player Recruitment
              </p>
              <h2 className="mt-2 text-3xl font-bold sm:text-4xl md:text-5xl">
                Want to play for us?
              </h2>
              <p className="mx-auto mt-4 max-w-xl text-base text-white/95">
                Open to students from all programmes under the ICT department.
                Eligibility is verified by Student ID. Applications open soon.
              </p>
              <a
                  href="#contact"
                  className="mt-8 inline-flex min-h-12 items-center rounded-full bg-white px-7 py-3.5 text-sm font-bold uppercase tracking-wider text-black shadow-lg transition hover:bg-black hover:text-white"
              >
                Apply to play
              </a>
            </Reveal>
          </div>
        </section>

        <section id="contact" className="border-t border-black/10 bg-white">
          <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20">
            <Reveal from="up">
              <div className="grid gap-6 rounded-2xl border border-black/15 bg-white p-5 shadow-xl sm:p-8 md:grid-cols-3 md:gap-8 md:p-10">
                <div>
                  <div className="flex items-center gap-2.5">
                    <span className="h-0.5 w-6 bg-blue-500" />
                    <p className="font-mono text-xs font-bold uppercase tracking-widest text-blue-500">
                      Contact &amp; Training Ground
                    </p>
                  </div>
                  <h2 className="mt-2 text-2xl font-bold sm:text-3xl">Get In Touch</h2>
                </div>
                <div>
                  <p className="font-mono text-xs font-bold uppercase tracking-wider text-black/50">
                    Home Pitch &amp; Court
                  </p>
                  <p className="mt-1.5 text-base font-bold">
                    Main Campus Sports Complex, Kabwe, Zambia
                  </p>
                  <p className="mt-1 text-sm text-black/70">
                    Training: Tue &amp; Thu • 16:00 CAT
                  </p>
                </div>
                <div>
                  <p className="font-mono text-xs font-bold uppercase tracking-wider text-black/50">
                    Club Secretariat
                  </p>
                  <p className="mt-1.5 text-base font-bold">
                    ICT Department • School of Engineering &amp; Technology
                  </p>
                  <p className="mt-1 font-mono text-xs font-bold text-blue-500">
                    ICTAZ MULUNGUSHI UNIVERSITY CHAPTER
                  </p>
                </div>
              </div>
            </Reveal>
          </div>
        </section>
      </main>
  );
}